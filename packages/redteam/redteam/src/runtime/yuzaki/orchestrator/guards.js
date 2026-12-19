// 执行期守卫（唯一规则源）：协调者有 worktree 导航限制（二次 enter/active exit），任何角色 enter/create 前先 ensure 全局 ignore；
// 受管子代理的 read/glob/grep 白名单直接透传，其余根调用前后用 Git 快照比较净变化，越界/只读由 tools/post-execute 改成失败且不回滚；协调者/助理/未知角色其余调用透传。
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, lstatSync, mkdirSync, readFileSync, readlinkSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve } from 'node:path';
import { workingDirectoryOf } from './context.js';
import { ensureGlobalIgnore } from './gitignore.js';
import { evidenceFileForRoot, findRepoRoot, findStateRoot, isLinkedWorktreeRoot, readStateAt, stateFileForRoot, updateStateAt, violationsFileForRoot, } from './state.js';
import { invoke, isTeamLead, writableScopesOf } from './team.js';
export const COORDINATOR_PRESET = 'orch-coordinator';
export const EXECUTOR_PRESET = 'orch-executor';
export const VERIFIER_PRESET = 'orch-verifier';
/** 根系只读审视哨兵：独立于协调者、零工具，不进受管写域集合。 */
export const SENTINEL_PRESET = 'orch-sentinel';
export const MANAGED_PRESETS = new Set([COORDINATOR_PRESET, 'orch-explorer', 'orch-planner', EXECUTOR_PRESET, VERIFIER_PRESET]);
const RESTRICTED_PROGRAM_PRESETS = new Set(['orch-assistant', COORDINATOR_PRESET, 'orch-explorer', 'orch-planner', VERIFIER_PRESET, SENTINEL_PRESET]);
const PROGRAM_TOOLS = new Set(['run_code', 'cua_run_code']);
export const isManagedPreset = (preset) => preset !== undefined && MANAGED_PRESETS.has(preset);
const MAX_EVIDENCE = 50;
const MAX_VIOLATIONS = 50;
const GIT_TIMEOUT_MS = 10_000;
const INFRA_DIR = '.dsh-orch';
const VIOLATION_INFO = { name: 'OrchestratorWriteViolation', code: 'ORCH_WRITE_VIOLATION' };
const UNAVAILABLE_INFO = { name: 'OrchestratorPostcheckUnavailable', code: 'ORCH_POSTCHECK_UNAVAILABLE' };
const NAVIGATION_INFO = { name: 'OrchestratorWorktreeNavigationDenied', code: 'ORCH_WORKTREE_NAV_DENIED' };
const GITIGNORE_INFO = { name: 'OrchestratorGitIgnoreUnavailable', code: 'ORCH_GITIGNORE_UNAVAILABLE' };
const PROGRAM_TOOL_DENIED_INFO = { name: 'OrchestratorProgramToolDenied', code: 'ORCH_PROGRAM_TOOL_DENIED' };
const WORKTREE_ENTER_TOOLS = new Set(['enter_worktree', 'create_worktree']);
const WORKTREE_EXIT_TOOLS = new Set(['exit_worktree']);
const WORKTREE_NAV_TOOLS = new Set([...WORKTREE_ENTER_TOOLS, ...WORKTREE_EXIT_TOOLS]);
const READ_ONLY_TOOLS = new Set(['read', 'glob', 'grep']);
const nonEmpty = (value) => typeof value === 'string' && value !== '' ? value : undefined;
/** 严格读取宿主当前会话的 preset 投影：任何缺失、畸形、空值或异常都返回 undefined，绝不回退 header。 */
export const effectivePresetOf = (ctx, agent) => {
    if (agent === null || typeof agent !== 'object')
        return undefined;
    try {
        const registry = ctx.get?.('agentPresets');
        if (registry === null || typeof registry !== 'object')
            return undefined;
        const read = Reflect.get(registry, 'presetForSession');
        if (typeof read !== 'function')
            return undefined;
        return nonEmpty(read.call(registry, Reflect.get(agent, 'session')));
    }
    catch {
        return undefined;
    }
};
/** 主门禁兼容读取：有效投影优先于创建头；仅投影不可用时回退旧 header。 */
const orchestratorRoleOf = (ctx, agent) => {
    try {
        if (agent === null || typeof agent !== "object")
            return undefined;
        const subagents = ctx.get?.("subagents");
        const root = invoke(subagents, "rootOf", agent);
        if (root === null || typeof root !== "object")
            return undefined;
        const cwd = workingDirectoryOf(ctx, root);
        if (cwd === undefined)
            return undefined;
        const state = readStateAt(stateFileForRoot(findStateRoot(cwd)));
        if (!state.active)
            return undefined;
        return root === agent ? COORDINATOR_PRESET : EXECUTOR_PRESET;
    }
    catch {
        return undefined;
    }
};
export const presetOf = (ctx, agent) => orchestratorRoleOf(ctx, agent) ?? effectivePresetOf(ctx, agent) ?? nonEmpty(agent?.session?.header?.agentPreset);
export const cwdOf = (agent) => nonEmpty(agent?.session?.header?.cwd) ?? process.cwd();
const normalizeCase = (path) => process.platform === 'win32' ? path.toLowerCase() : path;
const pathWithin = (base, target) => {
    const rel = relative(normalizeCase(base), normalizeCase(target));
    return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel));
};
const scopeAllows = (root, scopePath, relPath) => pathWithin(resolve(root, scopePath), resolve(root, relPath));
const describeError = (error) => error instanceof Error ? error.message : String(error);
const git = (root, args, input) => {
    const result = spawnSync('git', ['-C', root, ...args], {
        encoding: 'utf8', input, timeout: GIT_TIMEOUT_MS, maxBuffer: 64 * 1024 * 1024, windowsHide: true,
    });
    if (result.error !== undefined)
        throw new Error(`git ${args[0] ?? ''} 启动失败：${result.error.message}`);
    return { status: result.status ?? -1, stdout: result.stdout ?? '', stderr: result.stderr ?? '' };
};
const refsOf = (root) => {
    const result = git(root, ['show-ref', '--head', 'refs/heads/main', 'refs/heads/master']), refs = new Map();
    if (result.status !== 0 && result.status !== 1)
        throw new Error(`git show-ref 失败：${result.stderr.trim()}`);
    for (const line of result.stdout.split(/\r?\n/)) {
        const space = line.indexOf(' ');
        if (space <= 0)
            continue;
        const ref = line.slice(space + 1);
        if (ref === 'HEAD' || ref === 'refs/heads/main' || ref === 'refs/heads/master')
            refs.set(ref, line.slice(0, space));
    }
    return { headOid: refs.get('HEAD') ?? null, mainTip: refs.get('refs/heads/main') ?? null, masterTip: refs.get('refs/heads/master') ?? null };
};
/** 脏/未跟踪路径按内容取指纹：同一路径的 `.M`/`??` 状态码不变时，也要看到内容又被改过。 */
const fingerprintOf = (absolute) => {
    try {
        const info = lstatSync(absolute);
        if (info.isSymbolicLink())
            return `link:${createHash('sha256').update(readlinkSync(absolute)).digest('hex')}`;
        if (!info.isFile())
            return `other:${info.mode}`;
        return createHash('sha256').update(readFileSync(absolute)).digest('hex');
    }
    catch (error) {
        if (error instanceof Error && 'code' in error && error.code === 'ENOENT')
            return 'missing';
        throw error;
    }
};
/** 只读 Git 语义快照：status 的 XY 覆盖 index 与工作区状态；ignore 命中与插件自身产物目录不计入受管改动。 */
export const takeSnapshot = (root) => {
    const status = git(root, ['status', '--porcelain=v2', '-z', '--no-renames', '--untracked-files=all']), parsed = [];
    if (status.status !== 0)
        throw new Error(`git status 失败：${status.stderr.trim()}`);
    for (const record of status.stdout.split('\0')) {
        if (record === '')
            continue;
        if (record.startsWith('? ')) {
            parsed.push({ path: record.slice(2), header: '??' });
            continue;
        }
        const pathIndex = record.startsWith('1 ') ? 8 : record.startsWith('u ') ? 10 : undefined;
        if (pathIndex === undefined)
            throw new Error(`git status 条目无法识别：${record.slice(0, 16)}`);
        const fields = record.split(' ');
        if (fields.length <= pathIndex)
            throw new Error('git status 条目格式异常');
        parsed.push({ path: fields.slice(pathIndex).join(' '), header: fields.slice(0, pathIndex).join(' ') });
    }
    const candidates = parsed.filter(item => !item.path.split('/').includes(INFRA_DIR)), ignored = new Set();
    if (candidates.length > 0) {
        const checked = git(root, ['check-ignore', '--no-index', '-z', '--stdin'], candidates.map(item => `${item.path}\0`).join(''));
        if (checked.status !== 0 && checked.status !== 1)
            throw new Error(`git check-ignore 失败：${checked.stderr.trim()}`);
        for (const path of checked.stdout.split('\0'))
            ignored.add(path);
    }
    const paths = new Map();
    for (const item of candidates) {
        if (ignored.has(item.path))
            continue;
        paths.set(item.path, `${item.header} ${fingerprintOf(resolve(root, item.path))}`);
    }
    const head = git(root, ['symbolic-ref', '-q', 'HEAD']);
    if (head.status !== 0 && head.status !== 1)
        throw new Error(`git symbolic-ref 失败：${head.stderr.trim()}`);
    const index = git(root, ['ls-files', '--stage', '-z']);
    if (index.status !== 0)
        throw new Error(`git ls-files 失败：${index.stderr.trim()}`);
    const refs = refsOf(root);
    return {
        paths,
        headRef: head.status === 0 && head.stdout.trim() !== '' ? head.stdout.trim() : null,
        headOid: refs.headOid,
        index: createHash('sha256').update(index.stdout).digest('hex'),
        mainTip: refs.mainTip,
        masterTip: refs.masterTip,
    };
};
const isProtectedRef = (ref) => ref === 'refs/heads/main' || ref === 'refs/heads/master';
/** 对比前后快照：受管路径按写域判定；只读时 Git 状态变化也是违规；保护分支只认 main/master。 */
const checkChanges = (start, before, after, writable) => {
    const entries = [], onProtected = start.protectionOn && (isProtectedRef(before.headRef) || isProtectedRef(after.headRef)), add = (path, reasons) => { if (reasons.length > 0)
        entries.push({ path, reason: reasons.join(', ') }); };
    let changed = false;
    for (const path of new Set([...before.paths.keys(), ...after.paths.keys()])) {
        if (before.paths.get(path) === after.paths.get(path))
            continue;
        changed = true;
        const reasons = [];
        if (!writable.some(scopePath => scopeAllows(start.root, scopePath, path)))
            reasons.push('outside-scope');
        if (onProtected)
            reasons.push('protected-branch');
        add(path, reasons);
    }
    const fields = [
        ['HEAD', before.headRef !== after.headRef || before.headOid !== after.headOid, onProtected],
        ['index', before.index !== after.index, onProtected],
        ['refs/heads/main', before.mainTip !== after.mainTip, true],
        ['refs/heads/master', before.masterTip !== after.masterTip, true],
    ], readonly = writable.length === 0;
    for (const [path, fieldChanged, protectedField] of fields) {
        if (!fieldChanged)
            continue;
        changed = true;
        add(path, [
            ...(protectedField && start.protectionOn ? ['protected-branch'] : []),
            ...(readonly ? ['readonly-repo-state'] : []),
        ]);
    }
    return { changed, entries };
};
const appendLog = (path, record) => {
    mkdirSync(dirname(path), { recursive: true });
    appendFileSync(path, `${JSON.stringify(record)}\n`, 'utf8');
};
const VERIFY_PATTERNS = [
    /\bpnpm\s+(?:-r|--recursive)\s+(?:run\s+)?(?:test|typecheck|build|lint)\b/,
    /\bpnpm\s+(?:run\s+)?(?:test|typecheck|build|lint)\b/,
    /\bpnpm\s+check:/,
    /\b(?:npm|yarn)\s+(?:run\s+)?(?:test|typecheck|build|lint)\b/,
    /\bbun\s+(?:run\s+)?test\b/,
    /\bnode\s+--test\b/,
    /\btsc\b/,
    /\bvitest\b/,
    /\bjest\b/,
    /\bpytest\b/,
    /\bcargo\s+test\b/,
    /\bgo\s+test\b/,
];
/** 验证命令正则只用于识别证据，不用于拦截；只认成功的前台 Shell 结果（真实 exitCode 0、未超时、未中止）。 */
const verificationOf = (exec, result, preset) => {
    if ((preset !== EXECUTOR_PRESET && preset !== VERIFIER_PRESET) || (exec.name !== 'bash' && exec.name !== 'pwsh'))
        return undefined;
    const args = exec.arguments !== null && typeof exec.arguments === 'object' ? exec.arguments : undefined, command = args?.command;
    if (args?.run_in_background === true || typeof command !== 'string' || !VERIFY_PATTERNS.some(pattern => pattern.test(command)))
        return undefined;
    if (result === undefined || result.isError)
        return undefined;
    const value = result.value;
    if (value === null || typeof value !== 'object' || Array.isArray(value))
        return undefined;
    if (value.exitCode !== 0 || value.timedOut === true || value.aborted === true)
        return undefined;
    return value.kind === undefined || value.kind === 'foreground' ? command : undefined;
};
export function evidenceGate(state) {
    if (!state.active)
        return { ok: false, reason: '当前未开启编排模式，先调用 orch_mode({ action: "start" })。' };
    const fresh = state.evidence.find(item => !item.stale && (state.lastWriteAt === undefined || item.at >= state.lastWriteAt));
    if (fresh !== undefined)
        return { ok: true, evidence: fresh };
    return {
        ok: false,
        reason: state.lastWriteAt === undefined
            ? '还没有任何验证证据。先运行测试/类型检查（如 pnpm test），再结单。'
            : '最后一次改动或违规之后没有新的验证证据。旧证据已失效，请重新运行测试/类型检查。',
    };
}
const failureResult = (message, info) => ({
    isError: true, error: { message, ...info === undefined ? {} : { info } }, content: [{ type: 'text', text: `Error: ${message}` }],
});
const statusText = (result) => result === undefined ? '异常（原始错误保留在上方）' : result.isError ? '失败（原始输出保留在上方）' : '成功（原始输出保留在上方）';
const formatViolation = (start, entries, result, writable) => [
    '【编排写域后检】发现越界改动：工具已执行，改动未回滚。',
    `原工具结果：${statusText(result)}。`,
    `角色：${start.preset}${start.agentId === undefined ? '' : `（${start.agentId}）`}。`,
    `有效写域：${writable.length === 0 ? '只读（无有效写域）' : writable.join('、')}。`,
    `违规清单（${entries.length} 项）：`,
    ...entries.map(entry => `- ${entry.path}：${entry.reason}`),
    '已记录违规（state.violations 与 .dsh-orch/violations.jsonl）；旧验证证据已作废，请改回越界改动后重新验证。',
].join('\n');
const formatUnavailable = (reason, result) => [
    '【编排写域后检】不可用：工具已执行，改动未回滚。',
    `原工具结果：${statusText(result)}。`,
    `原因：${reason}`,
    '无法确认改动是否越界；旧验证证据已作废。请修复后重新验证。',
].join('\n');
const staleAll = (evidence) => evidence.map(item => item.stale ? item : { ...item, stale: true });
const invalidate = (target, warn) => {
    const now = Date.now();
    try {
        updateStateAt(target.statePath, state => ({ ...state, evidence: staleAll(state.evidence), lastWriteAt: now }), now);
        appendLog(evidenceFileForRoot(target.stateRoot), { event: 'stale', at: now });
    }
    catch (error) {
        warn(`作废旧证据失败：${describeError(error)}`);
    }
};
/** 提交本次调用的净结果：真实变化或违规作废全部旧证据；违规追加最小记录；无变化时成功验证才发布新证据。 */
const commitOutcome = (start, check, now, verifiedCommand, warn) => {
    const latest = readStateAt(start.statePath), invalidated = check.changed || check.entries.length > 0;
    let next = invalidated
        ? { ...latest, evidence: staleAll(latest.evidence), lastWriteAt: now }
        : latest;
    const added = verifiedCommand !== undefined && !invalidated && latest.active && start.active
        ? { command: verifiedCommand, at: now, exitCode: 0, stale: false } : undefined;
    if (added !== undefined)
        next = { ...next, evidence: [...next.evidence, added].slice(-MAX_EVIDENCE) };
    const agent = start.agentId === undefined ? start.preset : `${start.preset}（${start.agentId}）`, violations = [...new Set(check.entries.map(entry => entry.reason))].map(reason => ({
        time: now, agent, reason, paths: check.entries.filter(entry => entry.reason === reason).map(entry => entry.path),
    }));
    if (violations.length > 0)
        next = { ...next, violations: [...next.violations, ...violations].slice(-MAX_VIOLATIONS) };
    if (next === latest)
        return;
    updateStateAt(start.statePath, () => next, now);
    try {
        if (invalidated)
            appendLog(evidenceFileForRoot(start.stateRoot), { event: 'stale', at: now });
        if (added !== undefined)
            appendLog(evidenceFileForRoot(start.stateRoot), { event: 'verify', ...added });
        for (const item of violations)
            appendLog(violationsFileForRoot(start.stateRoot), item);
    }
    catch (error) {
        warn(`审计日志写入失败：${describeError(error)}`);
    }
};
const originOf = (ctx, exec, preset) => {
    const cwd = workingDirectoryOf(ctx, exec.agent) ?? cwdOf(exec.agent);
    return {
        root: findRepoRoot(cwd), stateRoot: findStateRoot(cwd), statePath: stateFileForRoot(findStateRoot(cwd)),
        preset, agentId: nonEmpty(exec.agent?.id),
    };
};
const startOf = (origin, options) => ({
    ...origin, active: readStateAt(origin.statePath).active, protectionOn: options.protectDefaultBranch?.() ?? true,
});
/** 授权来源薄层：写域只能由 Lead 经官方板分配，受管非 Lead 不得自行 claim 或改写 write_scopes。 */
const selfGrantAction = (raw) => {
    if (raw === null || typeof raw !== 'object')
        return undefined;
    const action = Reflect.get(raw, 'action');
    return action === 'claim' || action === 'edit' && Object.hasOwn(raw, 'write_scopes') ? action : undefined;
};
/** worktree 导航策略：协调者只进一次、活动编排期间不得退出；任何角色 enter/create 前先确保全局 ignore。 */
const worktreeNavigationOf = async (ctx, exec, preset) => {
    if (!WORKTREE_NAV_TOOLS.has(exec.name))
        return undefined;
    const cwd = workingDirectoryOf(ctx, exec.agent) ?? cwdOf(exec.agent), root = findRepoRoot(cwd);
    if (preset === COORDINATOR_PRESET) {
        if (WORKTREE_ENTER_TOOLS.has(exec.name) && isLinkedWorktreeRoot(root)) {
            return failureResult(`【编排隔离】当前会话已在 linked worktree（${root}）中，不得再次 enter/create；同一任务图继续复用当前 worktree，独立顶层任务请由新的协调者使用唯一 name 进入。`, NAVIGATION_INFO);
        }
        if (WORKTREE_EXIT_TOOLS.has(exec.name) && readStateAt(stateFileForRoot(findStateRoot(cwd))).active) {
            return failureResult('【编排隔离】编排活动期间不得 exit_worktree；先完成验收并 orch_mode({ action: "complete" }) 或 orch_mode({ action: "cancel" }) 关闭编排，再退出 worktree。', NAVIGATION_INFO);
        }
    }
    if (WORKTREE_ENTER_TOOLS.has(exec.name)) {
        try {
            await ensureGlobalIgnore({ baseDir: root });
        }
        catch (error) {
            return failureResult(`【编排隔离】全局 git ignore 兜底失败，已拒绝进入或创建 worktree（不退回本地 .gitignore）：${describeError(error)}`, GITIGNORE_INFO);
        }
    }
    return undefined;
};
/**
 * 注册执行后写域守卫：tools/execute 负责串行、快照与提交，tools/post-execute 负责把违规/后检不可用改成失败。
 * 每个真实检出根一条 promise 队列，不同 worktree 并行；返回后由 ctx 生命周期销毁监听。
 */
export function createWriteGuard(ctx, options = {}) {
    const locks = new Map(), receipts = new WeakMap(), warn = (message) => { invoke(ctx.logger, 'warn', `orchestrator write-guard: ${message}`); };
    const withRootLock = async (root, work) => {
        const key = process.platform === 'win32' ? root.toLowerCase() : root, previous = locks.get(key) ?? Promise.resolve();
        let release = () => { }, gate = new Promise(resolveGate => { release = resolveGate; }), tail = previous.then(() => gate);
        locks.set(key, tail);
        await previous.catch(() => undefined);
        try {
            return await work();
        }
        finally {
            release();
            if (locks.get(key) === tail)
                locks.delete(key);
        }
    };
    const handleRoot = async (exec, next, preset) => {
        let origin;
        try {
            origin = originOf(ctx, exec, preset);
        }
        catch (error) {
            return failureResult(`编排后检不可用（工具未执行）：${describeError(error)}`, UNAVAILABLE_INFO);
        }
        return await withRootLock(origin.root, async () => {
            let start;
            try {
                start = startOf(origin, options);
            }
            catch (error) {
                invalidate(origin, warn);
                return failureResult(`编排后检不可用（工具未执行）：${describeError(error)}`, UNAVAILABLE_INFO);
            }
            let before;
            try {
                before = takeSnapshot(start.root);
            }
            catch (error) {
                invalidate(start, warn);
                return failureResult(`编排后检不可用（工具未执行）：before 快照失败：${describeError(error)}`, UNAVAILABLE_INFO);
            }
            let result, thrown;
            try {
                result = await next();
            }
            catch (error) {
                thrown = error;
            }
            const original = () => result ?? failureResult(`工具异常：${describeError(thrown)}`);
            let after;
            try {
                after = takeSnapshot(start.root);
            }
            catch (error) {
                invalidate(start, warn);
                receipts.set(exec, { kind: 'unavailable', text: formatUnavailable(`after 快照失败：${describeError(error)}`, result) });
                return original();
            }
            const verified = verificationOf(exec, result, start.preset), writable = writableScopesOf(ctx, readStateAt(start.statePath), exec.agent), check = checkChanges(start, before, after, writable);
            try {
                commitOutcome(start, check, Date.now(), verified, warn);
            }
            catch (error) {
                warn(`后检状态提交失败：${describeError(error)}`);
                invalidate(start, warn);
                receipts.set(exec, { kind: 'unavailable', text: formatUnavailable(`状态提交失败：${describeError(error)}`, result) });
                return original();
            }
            if (check.entries.length > 0) {
                receipts.set(exec, { kind: 'violation', text: formatViolation(start, check.entries, result, writable) });
                return original();
            }
            if (thrown !== undefined)
                throw thrown;
            return result ?? failureResult('工具调用未返回结果');
        });
    };
    ctx.on('tools/execute', async (exec, next) => {
        const preset = presetOf(ctx, exec.agent);
        if (preset !== undefined && RESTRICTED_PROGRAM_PRESETS.has(preset) && PROGRAM_TOOLS.has(exec.name)) {
            return failureResult(`【编排权限】受限预设 ${preset} 不得直接调用程序执行工具 ${exec.name}；程序执行仅允许 orch-executor。`, PROGRAM_TOOL_DENIED_INFO);
        }
        const deniedAction = preset !== undefined && isManagedPreset(preset) && exec.name === 'team_task_update' ? selfGrantAction(exec.arguments) : undefined;
        if (deniedAction !== undefined && !isTeamLead(ctx, exec.agent)) {
            return failureResult(`【编排授权】受管子代理（${preset}）不得通过 team_task_update 的 ${String(deniedAction)} 自行认领任务或修改 write_scopes；写域只能由 Team Lead 通过官方任务板分配，无法确认 Lead 身份时按非 Lead 拒绝。`, { name: 'OrchestratorTeamWriteScopeDenied', code: 'ORCH_TEAM_WRITE_SCOPE_DENIED' });
        }
        const navigation = await worktreeNavigationOf(ctx, exec, preset);
        if (navigation !== undefined)
            return navigation;
        if (exec.parent !== undefined)
            return await next();
        if (!isManagedPreset(preset))
            return await next();
        if (READ_ONLY_TOOLS.has(exec.name))
            return await next();
        return await handleRoot(exec, next, preset);
    });
    ctx.on('tools/post-execute', async (exec, result, next) => {
        const receipt = receipts.get(exec);
        if (receipt === undefined)
            return await next();
        receipts.delete(exec);
        return {
            kind: 'block', feedback: [...result.content, { type: 'text', text: receipt.text }],
            info: receipt.kind === 'violation' ? VIOLATION_INFO : UNAVAILABLE_INFO,
        };
    });
}
