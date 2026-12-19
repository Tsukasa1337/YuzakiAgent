declare function planNativeZcode(env?: NodeJS.ProcessEnv): {
    mode: string;
    attachOrigin?: never;
} | {
    mode: string;
    attachOrigin: any;
};
declare function probeProxyHealth(origin: any, timeoutMs?: number): Promise<boolean>;
declare function waitForProxyHealthy(origin: any, deadlineMs?: number, intervalMs?: number): Promise<boolean>;
declare function zcodePolicyFromEnv(env: any): {
    route: any;
    directPrefixes: string[];
    assumeSigningFixed: boolean;
};
declare function routeZcodeConfig(opts: any): Promise<{
    origin: any;
    port: number;
    kind: string;
    file: string | undefined;
    upstream: string;
    wrapped: {
        id: any;
        upstream: string;
    }[];
} | undefined>;
declare function activateZcodePluginMode(applied: any, opts?: {}): Promise<void>;
declare function unrouteZcode(opts: any): void;
declare function bootstrapZcodeNative(opts?: {}): Promise<{
    mode: string;
    reason?: never;
    attached?: never;
    externallyOwned?: never;
    routed?: never;
} | {
    mode: string;
    reason: string | undefined;
    attached?: never;
    externallyOwned?: never;
    routed?: never;
} | {
    reason?: never;
    mode: string;
    attached: boolean;
    externallyOwned: boolean;
    routed: {
        origin: any;
        port: number;
        kind: string;
        file: string | undefined;
        upstream: string;
        wrapped: {
            id: any;
            upstream: string;
        }[];
    } | undefined;
}>;
declare function repairSharedStoreDrift(opts: any): Promise<"foreign-live" | "repointed-replacement" | "repointed-self" | "reverted-direct" | "self" | "unmanaged">;
declare function handoffZcodeRoutingOnExit(opts: any): Promise<"handed-off" | "not-ours" | "reverted-direct">;
declare var PLUGIN_AGENTS: string[];
declare function piPackageStrings(packages: any): string[];
declare function isBiliClaudeBaseUrl(value: any): boolean;
declare function claudeDesktopPresent(opts?: {}): boolean;
declare function repinClaudeManagedBaseUrl(origin: any, env?: NodeJS.ProcessEnv): string[];
declare function readClaudeManagedBaseUrl(env?: NodeJS.ProcessEnv): string | undefined;
declare function claudeNativeInstalled(env?: NodeJS.ProcessEnv): boolean;
declare function detectOpencodeMajor(): any;
declare function opencodeClaudeAgentBaseUrl(): string;
declare function inspectOpencodeClaudeAgent(): {
    file: string;
    baseUrl: any;
};
declare function dshStatus(): string;
declare function inspectLanePresence(agent: any): {
    installed: boolean;
    pointers: any[];
    targets: any[];
    form: string;
    copyVersion: string | undefined;
    profiles?: never;
} | {
    installed: boolean;
    pointers: string[];
    targets: any;
    form: string;
    copyVersion: string | undefined;
    profiles?: never;
} | {
    installed: boolean;
    pointers: string[];
    targets: never[];
    form: string;
} | {
    copyVersion?: never;
    installed: boolean;
    pointers: string[];
    targets: never[];
    form: string;
    profiles: {
        name: string;
        spec: string | undefined;
        pinned: boolean;
        bundleInstalled: boolean;
        copyVersion: string | undefined;
    }[];
};
declare function isPluginAgent(value: any): boolean;
declare function pluginInstall(agent: any, opts?: {}): string;
declare function pluginRemove(agent: any): string;
declare function warnActivePluginSessions(agent: any): Promise<string>;
declare function pluginStatusAll(): {
    agent: string | typeof dshStatus | undefined;
    status: any;
    channel: any;
    copyVersion: any;
}[];
declare var UPDATE_CHANNEL: {
    pi: string;
    omp: string;
    claude: string;
    codex: string;
    opencode: string;
    dsh: string;
    kimi: string;
    hermes: string;
    zcode: string;
    workbuddy: string;
};
declare function renderPluginList(rows: any): string;
declare function pluginUpdate(agents: any, opts: any): Promise<string[]>;
declare function serveStartupFailurePage(opts: any, err: any): Promise<any>;
declare var LAUNCHER_DEFAULT_HOST: string;
declare var SPAWN_BUDGET_MS: any;
declare function isLaunchClient(value: any): boolean;
declare function healthUrl(origin: any): string;
declare function wrapUpstream(origin: any, upstream: any, protocol: any): any;
declare function unwrapUpstream(url: any): any;
declare function requestInstanceShutdown(origin: any, timeoutMs?: number): Promise<boolean>;
declare function ensureProxyRunning(opts: any, deps?: {}): Promise<{
    origin: any;
    port: any;
    attached: boolean;
    watcherRegistration: any;
} | {
    origin: any;
    port: any;
    child: any;
    logPath: string;
}>;
declare function runLaunch(params: any, deps?: {}): Promise<void>;
declare function runTestPi(params: any, deps?: {}): Promise<void>;
declare function planNativeKimi(env?: NodeJS.ProcessEnv): {
    mode: string;
    attachOrigin?: never;
} | {
    mode: string;
    attachOrigin: any;
};
declare function probeProxyHealth2(origin: any, timeoutMs?: number): Promise<boolean>;
declare function waitForProxyHealthy2(origin: any, deadlineMs?: number, intervalMs?: number): Promise<boolean>;
declare function routeKimiConfig(opts: any): Promise<{
    origin: any;
    port: number;
    upstream: any;
    modelId: any;
    contextWindow: any;
    maxOutput: any;
    authSource: any;
} | undefined>;
declare function activateKimiPluginMode(applied: any, opts?: {}): Promise<void>;
declare function unrouteKimi(opts: any): void;
declare function defaultLog2(msg: any): void;
declare function bootstrapKimiNative(opts?: {}): Promise<{
    mode: string;
    attached?: never;
    routed?: never;
} | {
    mode: string;
    attached: boolean;
    routed: {
        origin: any;
        port: number;
        upstream: any;
        modelId: any;
        contextWindow: any;
        maxOutput: any;
        authSource: any;
    } | undefined;
}>;
declare function kimiConfigModelWindows(env?: NodeJS.ProcessEnv): {} | undefined;
export { planNativeKimi, probeProxyHealth2 as probeProxyHealth, waitForProxyHealthy2 as waitForProxyHealthy, routeKimiConfig, activateKimiPluginMode, unrouteKimi, defaultLog2 as defaultLog, bootstrapKimiNative, kimiConfigModelWindows, planNativeZcode, probeProxyHealth as probeProxyHealth2, waitForProxyHealthy as waitForProxyHealthy2, zcodePolicyFromEnv, routeZcodeConfig, activateZcodePluginMode, unrouteZcode, bootstrapZcodeNative, repairSharedStoreDrift, handoffZcodeRoutingOnExit, PLUGIN_AGENTS, piPackageStrings, isBiliClaudeBaseUrl, claudeDesktopPresent, repinClaudeManagedBaseUrl, readClaudeManagedBaseUrl, claudeNativeInstalled, detectOpencodeMajor, opencodeClaudeAgentBaseUrl, inspectOpencodeClaudeAgent, inspectLanePresence, isPluginAgent, pluginInstall, pluginRemove, warnActivePluginSessions, pluginStatusAll, UPDATE_CHANNEL, renderPluginList, pluginUpdate, serveStartupFailurePage, LAUNCHER_DEFAULT_HOST, SPAWN_BUDGET_MS, isLaunchClient, healthUrl, wrapUpstream, unwrapUpstream, requestInstanceShutdown, ensureProxyRunning, runLaunch, runTestPi };
//# sourceMappingURL=bili-AHHHYHWD.d.ts.map