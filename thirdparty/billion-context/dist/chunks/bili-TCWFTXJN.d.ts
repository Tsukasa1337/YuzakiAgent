declare var UPGRADE_REPLACEMENT_ENV: string;
declare var TWIN_ADOPT_EXIT_CODE: number;
declare function eaddrinuseExitCode(reason: any): number;
declare function nextListenPort(port: any, nextAttempt: any, maxAttempts: any): any;
declare function decideEaddrinuse(ctx: any): {
    kind: string;
    reason: string;
    port?: never;
    nextPort?: never;
} | {
    reason?: never;
    kind: string;
    port: any;
    nextPort?: never;
} | {
    reason?: never;
    port?: never;
    kind: string;
    nextPort: any;
};
declare function postBindCanLadder(hasLaunchToken: any, strictPort: any, upgradeReplacement: any): any;
declare function isPortBusyError(code: any, port: any, platform?: NodeJS.Platform): boolean;
declare var BILI_HOP_HEADER: string;
declare function parseLauncherModelWindows(raw: any): {};
declare var LAUNCHER_MODEL_WINDOWS: {};
declare function parseLauncherModelMaxOutputs(raw: any): {};
declare var LAUNCHER_MODEL_MAX_OUTPUTS: {};
declare function launcherMaxOutput(model: any): any;
declare function launcherContextWindow(model: any): any;
declare function noteWindowSource(key: any): boolean;
declare var UNRESOLVED_MODEL_SESSION_THRESHOLD: number;
declare function noteUnresolvedModelSession(model: any, sessionId: any): boolean;
declare function anthropicBetaContextWindow(headers: any): number | undefined;
declare function anthropicBetaMessageThreads(headers: any): any;
declare function expandedContextSuffixWindow(model: any): number | undefined;
declare function capRegistryWindowByStandard(model: any, registryWindow: any, hasTierEvidence: any): any;
declare var KIRO_DEFAULT_MODEL_HOSTS: string[];
declare function builtinCompatRoles(headers: any, upstreamUrl: any): {};
declare function preferKiroConversationIdentity(identity: any, body: any, headers: any): any;
declare function builtinRoleRestorePoints(body: any, protocol: any, builtin: any, effective: any): any[];
declare function withRestoredRoles(parsed: any, points: any): any;
export { UPGRADE_REPLACEMENT_ENV, TWIN_ADOPT_EXIT_CODE, eaddrinuseExitCode, nextListenPort, decideEaddrinuse, postBindCanLadder, isPortBusyError, BILI_HOP_HEADER, parseLauncherModelWindows, LAUNCHER_MODEL_WINDOWS, parseLauncherModelMaxOutputs, LAUNCHER_MODEL_MAX_OUTPUTS, launcherMaxOutput, launcherContextWindow, noteWindowSource, UNRESOLVED_MODEL_SESSION_THRESHOLD, noteUnresolvedModelSession, anthropicBetaContextWindow, anthropicBetaMessageThreads, expandedContextSuffixWindow, capRegistryWindowByStandard, KIRO_DEFAULT_MODEL_HOSTS, builtinCompatRoles, preferKiroConversationIdentity, builtinRoleRestorePoints, withRestoredRoles };
//# sourceMappingURL=bili-TCWFTXJN.d.ts.map