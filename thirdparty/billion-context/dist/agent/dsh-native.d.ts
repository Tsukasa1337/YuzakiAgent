import { mediaBytesOfWireBody, sideShapedBody } from "../chunks/bili-EGGH6GYG.js";
import "../chunks/bili-YGR223S6.js";
import "../chunks/bili-KI25VIMS.js";
import "../chunks/bili-TCWFTXJN.js";
import "../chunks/bili-Z22UTLRN.js";
import "../chunks/bili-2B7PYCH2.js";
import "../chunks/bili-NVEUXNSF.js";
declare var DSH_BUILD_CHECK: {
    label: string;
    pkgId: string;
    knobEnv: string;
    defaultMaxTested: string;
};
declare var name: string;
declare var inject: string[];
declare function shouldBootstrapNativeDsh(env: any): boolean;
declare function planNativeDsh(env: any): {
    mode: string;
    attachOrigin?: never;
} | {
    mode: string;
    attachOrigin: any;
};
declare function bodyOverWindowDetail2(body: any, init: any, declaredWindow: any): {
    coreBytes: number;
    mediaBytes: number;
    floorTokens: number;
    estTokens: number;
    provablyOver: boolean;
    window: number;
    declaredWindow: any;
    promptTokens?: number;
    protocol?: string;
} | undefined;
declare function persistClientEvent(msg: any): void;
declare function _setSpawnForTest(fn: any): void;
declare function verifyAttachAndRecover(attachOrigin: any): Promise<any>;
declare function _setPinnedRotationWaitForTest(ms: any): void;
declare function rotatePinnedStaleProxy(origin: any): Promise<boolean>;
declare function hostMsgIdsOf(messages: any): string[] | undefined;
declare function pfSlotIdsOf(messages: any): string[] | undefined;
declare function resolveEnvelopeMsgIds(parsed: any, hostMessages: any): any;
declare var ENVELOPE_MSG_IDS_FIELD: string;
declare var _envelopeMsgIdsForTest: typeof resolveEnvelopeMsgIds;
declare var _hostMsgIdsOfForTest: typeof hostMsgIdsOf;
declare var _pfSlotIdsOfForTest: typeof pfSlotIdsOf;
declare function forkChildVerdict(ctx: any): {
    ok: boolean;
    reason: string;
    detail: string;
    sid?: never;
    parent?: never;
} | {
    detail?: never;
    ok: boolean;
    reason: string;
    sid?: never;
    parent?: never;
} | {
    detail?: never;
    ok: boolean;
    reason: string;
    sid: any;
    parent?: never;
} | {
    detail?: never;
    reason?: never;
    ok: boolean;
    sid: any;
    parent: string;
};
declare function _resetBodyParseStatsForTest(): void;
declare function _bodyParseStatsForTest(): number;
declare function _parsedBodyOnceForTest(init: any): Promise<any>;
declare function pickCodeartsResignCred(opts: any): Promise<any>;
declare function apply(ctx: any): Promise<void>;
declare function installDshIntercepts(state2: any): void;
declare function _resetRegisterForTest(base: any, toolsReady?: boolean): void;
declare function maybeRetryForTest(ctx: any): void;
declare function _maybeForkAdoptBeforeSendForTest(ctx: any, init: any): Promise<void>;
declare function _resetForkGateDiagnosticsForTest(): void;
declare function _resetTitlesForTest(): void;
declare function _settleNativeForTest(): Promise<any>;
declare function _stateHeadersForTest(): any;
declare function _stateTakeoverGateForTest(): any;
declare function _stateBeforeSendForTest(): any;
declare function _stateOnResponseForTest(): any;
declare function _stateToolsReadyForTest(): any;
declare function _stateRespawnForTest(): any;
declare function _stateOnGiveUpForTest(): any;
declare function _nativeStateForTest(): {
    origin: undefined;
    ready: Promise<undefined>;
};
declare function _registerStateForTest(): {
    base: undefined;
    toolsReady: boolean;
    dead: boolean;
    retryAt: number;
    failStreak: number;
    lastRegistrationError: undefined;
};
declare function _regBackoffForTest(failStreak: any): number;
declare function _noteRoutedForTest(url: any): void;
declare function _resetRoutedForTest(): void;
declare function _resetWebProfileWarningForTest(): void;
declare function _resetNonWebTraceForTest(): void;
declare function _resetDshNewerBuildNoteForTest(): void;
declare function _resetCompactionCoverageNoteForTest(): void;
declare function _setThrewRetryForTest(cfg: any): void;
declare function _attributionHealthForTest(): {
    state: string;
    refusals: number;
    since: number;
    error?: any;
    endpoint?: any;
    threwStreak: number;
    gaveUp: boolean;
    hostDying: boolean;
};
declare function _resetAttributionHealthForTest(): void;
declare function _setModelInfoForTest(entry: any): void;
export { DSH_BUILD_CHECK, ENVELOPE_MSG_IDS_FIELD, _attributionHealthForTest, _bodyParseStatsForTest, _envelopeMsgIdsForTest, _hostMsgIdsOfForTest, _maybeForkAdoptBeforeSendForTest, _nativeStateForTest, _noteRoutedForTest, _parsedBodyOnceForTest, _pfSlotIdsOfForTest, _regBackoffForTest, _registerStateForTest, _resetAttributionHealthForTest, _resetBodyParseStatsForTest, _resetCompactionCoverageNoteForTest, _resetDshNewerBuildNoteForTest, _resetForkGateDiagnosticsForTest, _resetNonWebTraceForTest, _resetRegisterForTest, _resetRoutedForTest, _resetTitlesForTest, _resetWebProfileWarningForTest, _setModelInfoForTest, _setPinnedRotationWaitForTest, _setSpawnForTest, _setThrewRetryForTest, _settleNativeForTest, _stateBeforeSendForTest, _stateHeadersForTest, _stateOnGiveUpForTest, _stateOnResponseForTest, _stateRespawnForTest, _stateTakeoverGateForTest, _stateToolsReadyForTest, apply, bodyOverWindowDetail2 as bodyOverWindowDetail, forkChildVerdict, inject, installDshIntercepts, maybeRetryForTest, mediaBytesOfWireBody, name, persistClientEvent, pickCodeartsResignCred, planNativeDsh, rotatePinnedStaleProxy, shouldBootstrapNativeDsh, sideShapedBody, verifyAttachAndRecover };
//# sourceMappingURL=dsh-native.d.ts.map