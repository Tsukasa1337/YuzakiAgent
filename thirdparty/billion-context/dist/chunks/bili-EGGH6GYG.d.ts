declare var PF_SLOT_UNKNOWN: string;
declare function pfCaptureIds(sid: any, ids: any): void;
declare function pfSuppressFullMsgIds(sid: any, wireCount: any): boolean;
declare function pfIdTailForm(sid: any, fullIds: any): any[] | undefined;
declare function runOutsideFetchChain(operation: any): any;
declare function getInlineEngine(): any;
declare function installInlineTransport(): boolean;
declare function mediaBytesOfWireBody(raw: any): number;
declare var ACTIVE_STATE: symbol;
declare var ACTIVE_STATE_SEQ: symbol;
declare function setDeclaredModelEndpoints(patterns: any): void;
declare function getDeclaredModelEndpoints(): any[];
declare function nativeInterceptInstalled(): boolean;
declare function isModelApiUrl(url: any): boolean;
declare function routedBiliModelUrl(url: any): string | undefined;
declare function bodyOverWindowDetail(bodyBytes: any, rawBody: any, declaredWindow: any): {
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
declare function withTimeout(p: any, ms: any): Promise<any>;
declare function readyOrigin(state: any): Promise<any>;
declare function noteRoutedOrigin(state: any, url: any): void;
declare function observeRoutedOrigin(state: any): Promise<any>;
declare function createLiveOriginResolver(state: any, deps?: {}): () => Promise<any>;
declare function replaceRequestTarget(e: any, target: any): void;
declare function replaceRequestPayload(e: any, body: any, extraHeaders: any): void;
declare function bindLiveStateSlot(state: any): boolean;
declare function installNativeFetchIntercept(initialState: any): boolean;
declare function liveStateSlotEffect(state: any): () => () => void;
declare function normalizeForkBoundary(raw: any): {
    type: any;
    messageID: any;
} | undefined;
declare function sideShapedBody(body: any): boolean;
declare function createForkAdopter(log: any, opts: any): {
    maybeAdopt(input: any): Promise<void>;
};
declare function zipWireEntries(messages: any, ids: any, wire?: string): {
    id: any;
    msg: any;
}[] | undefined;
declare function envelopeWireEntries(payload: any, ids: any): {
    id: any;
    msg: any;
}[] | undefined;
declare function createEnvelopeAttach(): {
    readonly lastBail: string;
    client: {
        ackCap: number;
        acks: Map<any, any>;
        sent: Set<any>;
        lastSent: Map<any, any>;
        rememberLastSent(sid: any, id: any): void;
        shape(sid: any, entries: any): {
            v: number;
            cmd: string;
            anchorId: any;
            entries: any;
        } | {
            anchorId?: never;
            v: number;
            cmd: string;
            entries: any;
        } | undefined;
        lastError: string;
        noteResponse(sid: any, status: any, headers: any): void;
    };
    attach(payload: any, sid: any, entriesOf: any): {
        x_bili_system: string;
        x_bili_env: {
            v: number;
            cmd: string;
            anchorId: any;
            entries: any;
        } | {
            anchorId?: never;
            v: number;
            cmd: string;
            entries: any;
        };
    } | undefined;
    noteResponse(sid: any, status: any, headers: any): void;
};
declare var INCREMENTAL_TURN_MARKER_HEADER: string;
declare var INCREMENTAL_TURN_ID_HEADER: string;
declare function newIncrementalTurnId(): string;
declare function rememberOriginalBody(turnId: any, body: any): void;
declare function createPrepareDirectSend(): (_url: any, input: any, init: any) => Promise<{
    outcome: string;
    body?: never;
} | {
    outcome: string;
    body: any;
}>;
declare function incrementalEnvelopeConversationId(body: any): any;
declare function sweepStale(map: any, ttlMs: any): void;
declare function noteHostMsgIdHint(conversationId: any, entries: any): void;
declare function hostMsgIdHintFor(conversationId: any): any;
declare function incrementalCacheRetouchEnabled(proxyBase: any): any;
declare function probeIncrementalTurns(proxyBase: any, fetchImpl?: typeof fetch): Promise<any>;
declare function wireMessagesLookAnthropic(messages: any): boolean;
declare function incrementalWireHash(m: any): string;
declare function pullIncrementalReceipt(proxyBase: any, conversationId: any, fetchImpl?: typeof fetch): Promise<{
    appliedSeq: number;
    boundary: any;
} | null>;
declare function planIncrementalTurn(args: any, forceResync?: boolean): {
    mode: string;
    body?: never;
} | {
    mode: string;
    body: string;
};
declare function noteIncrementalAck(conversationId: any, appliedSeq: any, messages: any, system: any): void;
declare function noteIncrementalRejection(conversationId: any): "dead" | "reset";
declare function clearIncrementalProbe(proxyBase: any): void;
export { PF_SLOT_UNKNOWN, pfCaptureIds, pfSuppressFullMsgIds, pfIdTailForm, runOutsideFetchChain, getInlineEngine, installInlineTransport, mediaBytesOfWireBody, ACTIVE_STATE, ACTIVE_STATE_SEQ, setDeclaredModelEndpoints, getDeclaredModelEndpoints, nativeInterceptInstalled, isModelApiUrl, routedBiliModelUrl, bodyOverWindowDetail, withTimeout, readyOrigin, noteRoutedOrigin, observeRoutedOrigin, createLiveOriginResolver, replaceRequestTarget, replaceRequestPayload, bindLiveStateSlot, installNativeFetchIntercept, liveStateSlotEffect, normalizeForkBoundary, sideShapedBody, createForkAdopter, zipWireEntries, envelopeWireEntries, createEnvelopeAttach, INCREMENTAL_TURN_MARKER_HEADER, INCREMENTAL_TURN_ID_HEADER, newIncrementalTurnId, rememberOriginalBody, createPrepareDirectSend, incrementalEnvelopeConversationId, sweepStale, noteHostMsgIdHint, hostMsgIdHintFor, incrementalCacheRetouchEnabled, probeIncrementalTurns, wireMessagesLookAnthropic, incrementalWireHash, pullIncrementalReceipt, planIncrementalTurn, noteIncrementalAck, noteIncrementalRejection, clearIncrementalProbe };
//# sourceMappingURL=bili-EGGH6GYG.d.ts.map