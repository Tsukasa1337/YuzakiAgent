declare function asciiHeaderValue(value: any): any;
declare function proxyBaseFromUrl(baseUrl: any): string | undefined;
declare function proxyBaseFromEnv(): string | undefined;
declare function detectProxyBase(baseUrl: any): string | undefined;
declare function nonHttpProvidersFromEnv(env?: NodeJS.ProcessEnv): Set<any>;
declare function destinationRoutedThroughProxy(baseUrl: any): boolean;
declare function effectiveToolTimeoutMs(proxyBase: any, tool: any): number;
declare function fetchManifest(proxyBase: any, format?: string): Promise<any>;
declare function reportCompactionBoundary(proxyBase: any, conversationId: any): Promise<void>;
declare function postIdentityRegister(proxyBase: any, conversationId: any, agent: any, parentConversationId: any): Promise<void>;
declare function runSessionStartHook(main: any, deps?: {}): void;
declare function reportRuntimeInfo(proxyBase: any, info: any): Promise<void>;
declare function reportRuntimeInfoOnChange(proxyBase: any, info: any): Promise<void>;
declare function reportAttributionHealth(proxyBase: any, health: any): Promise<void>;
declare function forwardTool(proxyBase: any, conversationId: any, tool: any, args: any, signal: any, nativeCaller: boolean | undefined, toolCallId: any): Promise<{
    text: any;
    failed: boolean;
}>;
declare function fetchStatus(proxyBase: any, conversationId: any): Promise<undefined>;
declare function fetchStatusLatest(proxyBase: any): Promise<undefined>;
declare function fetchProxyManifestVersion(proxyBase: any, init: any): Promise<{
    version: string;
    commit: string;
} | {
    commit?: never;
    version: string;
} | undefined>;
declare function fetchProxyVersion(proxyBase: any, init: any): Promise<string | undefined>;
declare function fetchStaleNotice(proxyBase: any): Promise<string | undefined>;
declare function waitForProxyVersion(proxyBase: any): Promise<any>;
declare var V2_SYNTHETIC_TEXT: string;
declare function armedIdleNotice(version: any, base: any): string;
declare function noSessionWarning(): string;
declare function fitNoticeDescription(text: any, max: any, kind: any, webUrl: any): any;
export { asciiHeaderValue, proxyBaseFromUrl, proxyBaseFromEnv, detectProxyBase, nonHttpProvidersFromEnv, destinationRoutedThroughProxy, effectiveToolTimeoutMs, fetchManifest, reportCompactionBoundary, postIdentityRegister, runSessionStartHook, reportRuntimeInfo, reportRuntimeInfoOnChange, reportAttributionHealth, forwardTool, fetchStatus, fetchStatusLatest, fetchProxyManifestVersion, fetchProxyVersion, fetchStaleNotice, waitForProxyVersion, V2_SYNTHETIC_TEXT, armedIdleNotice, noSessionWarning, fitNoticeDescription };
//# sourceMappingURL=bili-DJX4ZYA5.d.ts.map