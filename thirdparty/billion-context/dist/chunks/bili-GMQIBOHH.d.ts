import { log } from "./bili-3AY2EVT3.js";
declare var require_undici: () => any;
declare var BLOCKED_REF: string;
declare function indexToRef(index: any): string;
declare function refToIndex(ref: any): number | null;
declare function refForRaw(map: any, rawId: any): any;
declare function orderedRefPair(startRef: any, endRef: any): any[];
declare function restampRefsToLedger(state: any, seqByRawId: any): {
    kept: number;
    restamped: number;
    rehomed: number;
    blocked: number;
    superseded: Map<any, any>;
};
declare function highestUsedIndex(map: any): number;
declare function defaultCountTokens(text2: any): any;
declare function countMessageTokens(message: any, countTokens?: typeof defaultCountTokens): any;
declare var defaultPrompts: Readonly<{
    compressPhilosophy: string;
    howToCompressRules: string;
    tier2DistillRules: string;
    tier3CondenseRules: string;
}>;
declare function resolvePrompts(overrides: any, options?: {}): {
    compressPhilosophy: string;
    howToCompressRules: string;
    tier2DistillRules: string;
    tier3CondenseRules: string;
};
declare function formatRanges(compressible: any, protectedRanges: any): string;
declare var ONE_CALL_HINT: string;
declare function renderNudgeText(decision: any, prompts: Readonly<{
    compressPhilosophy: string;
    howToCompressRules: string;
    tier2DistillRules: string;
    tier3CondenseRules: string;
}> | undefined, sections: {} | undefined, protocol: any): {
    voice: string;
    text: any;
};
declare var VIABLE_RANGE_MIN_TOKENS: number;
declare function viableRanges(ranges: any): any;
declare function clampPrefix(text2: any, maxUnits: any): any;
declare function createInitialState(): {
    blocks: never[];
    messageRefs: {
        byRaw: {};
        byRef: {};
    };
    tokenSnapshot: {};
    nudge: {
        lastPerMessageNudgeTokens: number;
        lastNudgeShownTokens: number;
        baselineTokens: number;
        anchors: {};
        lastShownByTier: {};
    };
    stats: {
        tokensCompressed: number;
        compressionCount: number;
        absorbedTokens: number;
        storedCount: number;
        retrievalCount: number;
    };
    absorbed: never[];
    rules: never[];
    nextRuleId: number;
    nextBlockId: number;
    nextRunId: number;
};
declare function coveredMessageIds(state: any): Set<any>;
declare function summaryMessageId(blockId: any): string;
declare function isSummaryMessageId(id: any): any;
declare function isRenderedSummaryMessage(message: any): any;
declare function prune(messages: any, state: any, options?: {}): any;
declare function toolPathOf(msg: any): any;
declare function matchToolMessagePattern(msg: any, pattern: any): any;
declare function isPlainTextSystemMessage(raw: any): any;
declare function applyAcpToolOverrides(tools: any, overrides: any): any;
declare var COMPRESS_TOOL_NAME: string;
declare var DECOMPRESS_TOOL_NAME: string;
declare var SEARCH_CONTEXT_TOOL_NAME: string;
declare var ACP_RETIRE_TOOL_NAME: string;
declare var ACP_RESTORE_TOOL_NAME: string;
declare var ACP_REWRITE_TOOL_NAME: string;
declare var ABSORB_TOOL_NAME: string;
declare var ACP_TEXT_OPEN: string;
declare var ACP_TEXT_CLOSE: string;
declare var ACP_STATUS_OPEN: string;
declare var ACP_STATUS_CLOSE: string;
declare var ACP_SEARCH_OPEN: string;
declare var ACP_SEARCH_CLOSE: string;
declare var ACP_DECOMPRESS_OPEN: string;
declare var ACP_DECOMPRESS_CLOSE: string;
declare var FUNCTION_ACP_TAGS_TIMESTAMPED: string;
declare var WHEN_NOT_TO_COMPRESS: string;
declare function buildCompressSystemPrompt(prompts: Readonly<{
    compressPhilosophy: string;
    howToCompressRules: string;
    tier2DistillRules: string;
    tier3CondenseRules: string;
}> | undefined, sections: any): string;
declare function buildCompressHybridSystemPrompt(prompts: Readonly<{
    compressPhilosophy: string;
    howToCompressRules: string;
    tier2DistillRules: string;
    tier3CondenseRules: string;
}> | undefined, sections: any): string;
declare function buildBlockOpsSystemPrompt(lane: any): "BLOCK-LIFECYCLE MANAGEMENT (acp_retire / acp_restore / acp_rewrite)\n\n- acp_retire / acp_restore — Move compressed blocks out of (back into) the resident view without losing them: acp_retire({ blockId }) or acp_retire({ ids: [\"b3\",\"b7\"] }) stops injecting those blocks' summaries every turn (decompress/search_context still work; acp_status lists them under RETIRED BLOCKS); acp_restore({ blockId }) puts them back. Use for old material that no longer needs to be resident.\n- acp_rewrite — Replace a block's stored summary with shorter text you write: acp_rewrite({ blockId: \"b5\", summary: \"...\" }) or batch via items:[{blockId,summary}]. No re-compression; the previous summary stays available one step deep for rollback and the originals are untouched." | "You also have these block-management function tools:\n- acp_retire / acp_restore — move blocks out of (back into) the resident view without losing them. Arguments: {\"blockId\":\"b5\"} or {\"ids\":[\"b3\",\"b7\"]}.\n- acp_rewrite — replace a block's stored summary with shorter supplied text (no re-compression; originals untouched). Arguments: {\"blockId\":\"b5\",\"summary\":\"...\"} or {\"items\":[{\"blockId\":\"b5\",\"summary\":\"...\"}]}.";
declare var DECOMPRESS_TOOL_OPENAI: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                blockId: {
                    type: string;
                    description: string;
                };
                toFile: {
                    type: string;
                    description: string;
                };
                full: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
        };
    };
};
declare var SEARCH_CONTEXT_TOOL_OPENAI: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                query: {
                    type: string;
                    description: string;
                };
                limit: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
        };
    };
};
declare var ACP_RETIRE_TOOL_OPENAI: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                blockId: {
                    type: string;
                    description: string;
                };
                ids: {
                    type: string;
                    items: {
                        type: string;
                    };
                    description: string;
                };
            };
        };
    };
};
declare var ACP_RESTORE_TOOL_OPENAI: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                blockId: {
                    type: string;
                    description: string;
                };
                ids: {
                    type: string;
                    items: {
                        type: string;
                    };
                    description: string;
                };
            };
        };
    };
};
declare var ACP_REWRITE_TOOL_OPENAI: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                blockId: {
                    type: string;
                    description: string;
                };
                summary: {
                    type: string;
                    description: string;
                };
                items: {
                    type: string;
                    description: string;
                    items: {
                        type: string;
                        properties: {
                            blockId: {
                                type: string;
                                description: string;
                            };
                            summary: {
                                type: string;
                                description: string;
                            };
                        };
                        required: string[];
                    };
                };
            };
        };
    };
};
declare var ACP_TOOLS_OPENAI: ({
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                content: {
                    type: string;
                    description: string;
                };
            };
        };
    };
} | {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                blockId: {
                    type: string;
                    description: string;
                };
                toFile: {
                    type: string;
                    description: string;
                };
                full: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
        };
    };
} | {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                query: {
                    type: string;
                    description: string;
                };
                limit: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
        };
    };
} | {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                scope: {
                    type: string;
                    description: string;
                };
                view: {
                    type: string;
                    description: string;
                };
                tool: {
                    type: string;
                    description: string;
                };
                sort: {
                    type: string;
                    description: string;
                };
                limit: {
                    type: string;
                    description: string;
                };
                archiveDetail: {
                    type: string;
                    description: string;
                };
                protectedMass: {
                    type: string;
                    description: string;
                };
            };
        };
    };
} | {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                detail: {
                    type: string;
                    enum: string[];
                    description: string;
                };
            };
        };
    };
})[];
declare var DECOMPRESS_TOOL: {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            toFile: {
                type: string;
                description: string;
            };
            full: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare var SEARCH_CONTEXT_TOOL: {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            query: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare var ACP_RETIRE_TOOL: {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            ids: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
        };
    };
};
declare var ACP_RESTORE_TOOL: {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            ids: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
        };
    };
};
declare var ACP_REWRITE_TOOL: {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            summary: {
                type: string;
                description: string;
            };
            items: {
                type: string;
                description: string;
                items: {
                    type: string;
                    properties: {
                        blockId: {
                            type: string;
                            description: string;
                        };
                        summary: {
                            type: string;
                            description: string;
                        };
                    };
                    required: string[];
                };
            };
        };
    };
};
declare var ACP_TOOLS_ANTHROPIC: ({
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            content: {
                type: string;
                description: string;
            };
        };
    };
} | {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            toFile: {
                type: string;
                description: string;
            };
            full: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            query: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            scope: {
                type: string;
                description: string;
            };
            view: {
                type: string;
                description: string;
            };
            tool: {
                type: string;
                description: string;
            };
            sort: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            archiveDetail: {
                type: string;
                description: string;
            };
            protectedMass: {
                type: string;
                description: string;
            };
        };
    };
} | {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            detail: {
                type: string;
                enum: string[];
                description: string;
            };
        };
    };
})[];
declare var DECOMPRESS_TOOL_RESPONSES: {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            toFile: {
                type: string;
                description: string;
            };
            full: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare var SEARCH_CONTEXT_TOOL_RESPONSES: {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            query: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare var ACP_RETIRE_TOOL_RESPONSES: {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            ids: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
        };
    };
};
declare var ACP_RESTORE_TOOL_RESPONSES: {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            ids: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
        };
    };
};
declare var ACP_REWRITE_TOOL_RESPONSES: {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            summary: {
                type: string;
                description: string;
            };
            items: {
                type: string;
                description: string;
                items: {
                    type: string;
                    properties: {
                        blockId: {
                            type: string;
                            description: string;
                        };
                        summary: {
                            type: string;
                            description: string;
                        };
                    };
                    required: string[];
                };
            };
        };
    };
};
declare var ACP_TOOLS_RESPONSES: ({
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            content: {
                type: string;
                description: string;
            };
        };
    };
} | {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            toFile: {
                type: string;
                description: string;
            };
            full: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
} | {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            query: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
} | {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            scope: {
                type: string;
                description: string;
            };
            view: {
                type: string;
                description: string;
            };
            tool: {
                type: string;
                description: string;
            };
            sort: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            archiveDetail: {
                type: string;
                description: string;
            };
            protectedMass: {
                type: string;
                description: string;
            };
        };
    };
} | {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            detail: {
                type: string;
                enum: string[];
                description: string;
            };
        };
    };
})[];
declare var ACP_READONLY_TOOLS_RESPONSES: ({
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            toFile: {
                type: string;
                description: string;
            };
            full: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
} | {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            query: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
} | {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            scope: {
                type: string;
                description: string;
            };
            view: {
                type: string;
                description: string;
            };
            tool: {
                type: string;
                description: string;
            };
            sort: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            archiveDetail: {
                type: string;
                description: string;
            };
            protectedMass: {
                type: string;
                description: string;
            };
        };
    };
} | {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            detail: {
                type: string;
                enum: string[];
                description: string;
            };
        };
    };
})[];
declare var ACP_TOOL_NAMES: Set<string>;
declare var BLOCK_OP_TOOL_NAMES: Set<string>;
declare var ACP_MUTATING_TOOLS: Set<string>;
declare var ABSORB_TOOL: {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            ref: {
                type: string;
                description: string;
            };
            summary: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare var ABSORB_TOOL_OPENAI: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                ref: {
                    type: string;
                    description: string;
                };
                summary: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
        };
    };
};
declare var DECOMPRESS_TOOL_GOOGLE: {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            toFile: {
                type: string;
                description: string;
            };
            full: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare var SEARCH_CONTEXT_TOOL_GOOGLE: {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            query: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare var ACP_RETIRE_TOOL_GOOGLE: {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            ids: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
        };
    };
};
declare var ACP_RESTORE_TOOL_GOOGLE: {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            ids: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
        };
    };
};
declare var ACP_REWRITE_TOOL_GOOGLE: {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            summary: {
                type: string;
                description: string;
            };
            items: {
                type: string;
                description: string;
                items: {
                    type: string;
                    properties: {
                        blockId: {
                            type: string;
                            description: string;
                        };
                        summary: {
                            type: string;
                            description: string;
                        };
                    };
                    required: string[];
                };
            };
        };
    };
};
declare var ACP_TOOLS_GOOGLE: ({
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            content: {
                type: string;
                description: string;
            };
        };
    };
} | {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            blockId: {
                type: string;
                description: string;
            };
            toFile: {
                type: string;
                description: string;
            };
            full: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            query: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            scope: {
                type: string;
                description: string;
            };
            view: {
                type: string;
                description: string;
            };
            tool: {
                type: string;
                description: string;
            };
            sort: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            archiveDetail: {
                type: string;
                description: string;
            };
            protectedMass: {
                type: string;
                description: string;
            };
        };
    };
} | {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            detail: {
                type: string;
                enum: string[];
                description: string;
            };
        };
    };
})[];
declare var ABSORB_TOOL_GOOGLE: {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            ref: {
                type: string;
                description: string;
            };
            summary: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare var RETRIEVE_TOOL_NAME: string;
declare function createContentStore(): {
    version: number;
    byHash: {};
    byRef: {};
};
declare function retrieveByRef(store: any, ref: any): {
    ok: boolean;
    reason: string;
    text?: never;
    entry?: never;
} | {
    reason?: never;
    ok: boolean;
    text: any;
    entry: any;
};
declare function restampContentStore(store: any, byRaw: any): any;
declare function contentStoreStats(store: any): {
    entries: number;
    uniqueContents: number;
    totalChars: number;
};
declare var DEFAULT_CCR_CONFIG: {
    enabled: boolean;
    toolName: string;
    minToolTokens: number;
    excludeTools: never[];
    maxHeadChars: number;
    retrieveInlineTokens: number;
};
declare var STORED_PLACEHOLDER_MARKER: string;
declare function buildStoredPlaceholder(input: any): string;
declare function parseStoredPlaceholder(text2: any): {
    ref: string;
    kind: string;
    tokens: number;
    retrieveToolName: string;
} | null;
declare function retrievedMessageId(ref: any): string;
declare function applyRetrieve(input: any): {
    ok: boolean;
    reason: string;
    toolResultText: string;
    export?: never;
    text?: never;
    entry?: never;
} | {
    reason?: never;
    ok: boolean;
    text: any;
    toolResultText: string;
    entry: any;
    export: {
        path: string;
        text: any;
    };
} | {
    reason?: never;
    export?: never;
    ok: boolean;
    text: any;
    toolResultText: string;
    entry: any;
};
declare function storeCoveredOriginals(store: any, messages: any, state: any, blockIds: any, countTokens: any, maxHeadChars?: number): any;
declare function noteRetrieval(state: any): any;
declare function parseBoundary(ref: any): {
    kind: string;
    numericId: number;
    raw: any;
} | null;
declare function parseCompressArgs(input: any, opts: any): {
    ranges: any;
    diagnostics: any;
};
declare function hideConsumedCompressCalls(state: any, messages: any, isCompressTool?: (name: any) => boolean): {
    messages: any[];
    hidden: number;
    hiddenOrphanRefs: any[];
    newlySweptCallIds: any[];
};
declare var DEFAULT_ABSORB_CONFIG: {
    enabled: boolean;
    toolName: string;
    minToolTokens: number;
    contextThresholdPct: number;
    excludeTools: never[];
};
declare function buildAbsorbSystemPrompt(toolName?: string): string;
declare function hideAbsorbedMessages(messages: any, state: any): any;
declare function appendAbsorbPrompts(messages: any, state: any, config: any, tokenCount: any, countTokens: any): {
    messages: any;
    promptedCount: number;
};
declare function parseAbsorbInput(input: any, callId: any, onWarn: any): {
    ref: string;
    summary: string;
    absorbCallId?: any;
} | null;
declare function applyAbsorb(input: any): {
    state: any;
    ok: boolean;
    resultText: string;
};
declare function formatTagTime(ms: any): string;
declare function parseBlockIdArg(arg: any): string | null;
declare function deactivateBlock(state: any, blockIds: any, options?: {}): any;
declare function collectBlockContent(state: any, block: any, messages: any, options?: {}): {
    text: any;
    count: any;
};
declare function markBlockRestoredInline(state: any, blockId: any): {
    state: any;
    result: null;
} | {
    state: any;
    result: {
        restored: boolean;
        blockId: any;
        restoredStartRef?: any;
        restoredEndRef?: any;
    };
};
declare function createCore(ports?: {}): {
    processTurn: (input: any) => {
        messages: any;
        state: any;
        nudge: any;
        terminalEscape: any;
        truncationSkipped: any;
        contentStore: any;
    };
    retrieve: (store: any, ref: any, opts: any) => {
        ok: boolean;
        reason: string;
        toolResultText: string;
        export?: never;
        text?: never;
        entry?: never;
    } | {
        reason?: never;
        ok: boolean;
        text: any;
        toolResultText: string;
        entry: any;
        export: {
            path: string;
            text: any;
        };
    } | {
        reason?: never;
        export?: never;
        ok: boolean;
        text: any;
        toolResultText: string;
        entry: any;
    };
    applyCompression: (input: any) => {
        state: any;
        result: {
            blocksCreated: number;
            tokensCompressed: number;
            errors: string[];
            warnings: never[];
        };
    } | {
        state: {
            blocks: any;
            messageRefs: {
                byRaw: any;
                byRef: any;
            };
            tokenSnapshot: any;
            tsStamps: any;
            nudge: any;
            stats: any;
            absorbed: any;
            rules: any;
            nextRuleId: any;
            terminalStreak: any;
            nextBlockId: any;
            nextRunId: any;
            hiddenOrphanRefs: any[] | undefined;
            sweptOrphanCallIds: any[] | undefined;
            pendingOrphanSweepMinRef: any;
            deadRefs: any[] | undefined;
            lastPassIds: any[] | undefined;
            refLedgerAligned: any;
            timestampsHighWaterRefSeq?: any;
            suppressMintingOnce?: any;
        };
        result: {
            blocksCreated: number;
            tokensCompressed: number;
            errors: string[];
            warnings: any[];
            notes?: any[];
            noop?: boolean;
        };
    };
    defaultNodes: () => {
        name: string;
        run(io: any, ctx: any): any;
    }[];
    decompress: (blockId: any, state: any) => any;
    search: (query: any, state: any) => any;
    status: (state: any, tokenCount: any, config: any) => {
        contextUsage: number;
        tokenCount: any;
        modelContextLimit: any;
        activeBlocks: any;
        totalBlocks: any;
        tokensCompressed: any;
        breakdown: {
            active: any;
            total: any;
            storedMessages: any;
            retrievals: any;
        };
    };
};
declare function isValidPackName(name: any): boolean;
declare function sanitizePackSurface(raw: any): {};
declare var LEAN_HOW_TO_COMPRESS: string;
declare var LEAN_HOW_TO_COMPRESS_TIMESTAMPED: string;
declare var builtinSource: {
    id: string;
    resolve(name: any): any;
    list(): ({
        name: string;
        version: string;
        description: string;
        source: string;
        surface: {};
    } | {
        name: string;
        version: string;
        description: string;
        source: string;
        surface: {
            toolPrompts: {
                compress: {
                    description: string;
                    paramDescriptions: {
                        content: string;
                    };
                };
                decompress: {
                    description: string;
                };
                search_context: {
                    description: string;
                };
                acp_status: {
                    description: string;
                };
            };
            promptSections: {
                acpTags: string;
                summariesInContext: string;
                tools: null;
                philosophy: null;
                whenToCompress: null;
                whenNotToCompress: string;
                howToCompress: string;
                multiTierIntro: null;
                tier2: null;
                tier3: null;
                decompressPhilosophy: null;
                contextBreakdown: null;
                throttleRetry: null;
            };
            adapters: {
                pi: {
                    promptSections: {
                        acpTags: string;
                        summariesInContext: string;
                        tools: null;
                        philosophy: null;
                        whenToCompress: null;
                        whenNotToCompress: string;
                        howToCompress: string;
                        multiTierIntro: null;
                        tier2: null;
                        tier3: null;
                        decompressPhilosophy: null;
                        contextBreakdown: null;
                        throttleRetry: null;
                    };
                    toolExtras: {
                        compress: {
                            promptSnippet: string;
                            promptGuidelines: never[];
                        };
                        decompress: {
                            promptSnippet: string;
                            promptGuidelines: never[];
                        };
                        search_context: {
                            promptSnippet: string;
                            promptGuidelines: never[];
                        };
                        acp_status: {
                            promptSnippet: string;
                            promptGuidelines: never[];
                        };
                    };
                };
            };
        };
    })[];
};
declare function createDirPackSource(id: any, dir: any): {
    id: any;
    resolve: (name: any) => {
        name: any;
        version: any;
        description: any;
        surface: {};
        source: string;
    } | null;
    list(): {
        name: any;
        version: any;
        description: any;
        surface: {};
        source: string;
    }[];
};
declare function createPackResolver(sources: any): {
    sources: any;
    resolve(name: any): any;
    listPacks(): any[];
};
declare function retireBlocks(state: any, rawIds: any): {
    applied: never[];
    noop: never[];
    failed: never[];
};
declare function restoreBlocks(state: any, rawIds: any): {
    applied: never[];
    noop: never[];
    failed: never[];
};
declare function rewriteBlockSummary(state: any, raw: any, newSummary: any): {
    ok: boolean;
    id: any;
    reason: string;
    blockId?: never;
    prevChars?: never;
    newChars?: never;
} | {
    id?: never;
    reason?: never;
    ok: boolean;
    blockId: any;
    prevChars: any;
    newChars: number;
};
declare function buildStatusReport(state: any, messages: any, countTokens: any, options?: {}): string;
declare var FOLD_CLAIM_WARM_HIT_PCT: number;
declare var FOLD_CLAIM_COLD_ROUNDS: number;
declare function decomposeSample(prev: any, cur: any, pendingFolds: any): {
    missed: number;
    newContent: number;
    compRepay: number;
    ttlRepay: number;
    foldIndex: number | null;
};
declare function computeFoldEconomics(f: any, price: any): {
    seq: any;
    at: any;
    S: any;
    sigma: any;
    Vprime: any;
    hPct: any;
    T: any;
    requestsAfter: any;
    savedSoFar: number;
    turnsToNextFold: any;
    netTokenDelta: number;
    oneTimeCostUnits: number;
    perTurnSavingUnits: number;
    breakevenTurns: number | null;
    paidBack: boolean | null;
    cadenceOk: boolean | null;
};
declare function summarizeFoldEconomics(foldEcon: any): {
    folds: any;
    grossSaved: any;
    repayCost: any;
    summaryCost: any;
    netTokens: number;
    paidBackCount: number;
    notPaidBackCount: number;
    unobservedCount: number;
};
declare function formatCacheReport(report: any, sessionLabel: any, opts: any): string;
declare function renderMessage2(m: any): string;
declare function renderHandoff(input: any): string;
declare function matchSession(sessions: any, selector: any, labelOf: any): any;
declare var RULE_TOOL_NAME: string;
declare function listRules(state: any): any;
declare function resolveRuleLimits(config: any): {
    maxRules: any;
    maxRuleChars: any;
};
declare function addRule(state: any, text2: any, limits?: {}): {
    ok: boolean;
    error: string;
    rule?: never;
} | {
    error?: never;
    ok: boolean;
    rule: {
        id: string;
        text: any;
    };
};
declare function removeRule(state: any, id: any): {
    ok: boolean;
    error: string;
    rule?: never;
} | {
    error?: never;
    ok: boolean;
    rule: any;
};
declare function clearRules(state: any): {
    ok: boolean;
    count: any;
};
declare function formatRulesList(rules: any): any;
declare function blockDocs(state: any): any;
declare function searchBlocks(docs: any, query: any, options?: {}): any;
declare function renderSteeringBlock(level: any, sentinel?: string): string | null;
declare function clampEffortToFloor(current: any, floor?: string): string | null;
declare function resolveOutputSteeringConfig(v: any): {
    config: {
        enabled: boolean;
        verbosityLevel: number;
        effortRouting: boolean;
    };
    warnings: string[];
};
declare function decideOutputSteering(messages: any, config?: {
    enabled: boolean;
    verbosityLevel: number;
    effortRouting: boolean;
}): {
    turnKind: string;
    verbosityLevel: number;
    lowerEffort: boolean;
};
declare function withFetchTransport(transport: any, run: any): any;
declare function currentFetchTransport(): any;
declare var UPSTREAM_FIRST_BYTE_TIMEOUT_CODE: string;
declare function classifyUpstreamFailure(error: any, ctx?: {}): "client-abort" | "connect-refused" | "connect-timeout" | "dns" | "proxy-reset" | "tls" | "unknown" | "upstream-headers-timeout" | "upstream-reset" | "upstream-timeout" | "upstream-unreachable";
declare var TLS_TRUST_CODES: Set<string>;
declare function isTlsTrustCode(code: any): boolean;
declare function tlsTrustRemediation(): string;
declare function withUpstreamFailure(err: any, detail: any): any;
declare function markExpectedFailFast(err: any): any;
declare function isExpectedFailFast(err: any): boolean;
declare function buildProxyFailureResponse(msg: any, err: any): {
    status: number;
    headers: {
        "content-type": string;
    };
    body: string;
};
declare function isFailFastUpstreamKind(kind: any): boolean;
declare function redactProxyUrl(value: any): string | undefined;
declare function redactedSkippedProxy(skipped: any): string;
declare function skippedProxySuffix(skipped: any): string;
declare function hintWithSkippedProxy(kind: any, skipped: any): any;
declare function splitMediaContent(content: any): {
    content: any;
    hash: string;
    media: {
        hash: string;
        bytes: string;
    }[];
};
declare function identityOfStoredContent(content: any): string;
declare var DecodedRequestBusyError: {
    new (): {
        name: string;
        message: string;
        stack?: string;
        cause?: unknown;
    };
    captureStackTrace(targetObject: object, constructorOpt?: Function): void;
    prepareStackTrace(err: Error, stackTraces: NodeJS.CallSite[]): any;
    stackTraceLimit: number;
};
declare var DecodedRequestAdmission: {
    new (): {
        admitted: boolean;
        observe(bytes: any): void;
        release(): void;
    };
};
declare var OutboundBodyTooLargeError: {
    new (bytes: any): {
        bytes: any;
        name: string;
        message: string;
        stack?: string;
        cause?: unknown;
    };
    captureStackTrace(targetObject: object, constructorOpt?: Function): void;
    prepareStackTrace(err: Error, stackTraces: NodeJS.CallSite[]): any;
    stackTraceLimit: number;
};
declare function checkOutboundBody(body: any): void;
declare function upstreamTimeoutMs2(): number;
declare function fetchWithTimeout(url: any, opts: any, timeoutMs: any, externalSignal: any, forceDirect: any): Promise<{
    response: any;
    clearTimer: () => void;
    stopIdleTimer: () => void;
}>;
declare var UpstreamHttpError: {
    new (status: any, body: any, attempts: any): {
        status: any;
        body: any;
        attempts: any;
        name: string;
        message: string;
        stack?: string;
        cause?: unknown;
    };
    captureStackTrace(targetObject: object, constructorOpt?: Function): void;
    prepareStackTrace(err: Error, stackTraces: NodeJS.CallSite[]): any;
    stackTraceLimit: number;
};
declare function isTransientUpstreamError(status: any, body: any): boolean;
declare function replayMaxAttempts2(): number;
declare function maxShrinkPerCompress2(): number | undefined;
declare function replayBackoffMs(attempt: any): number;
declare function sleep(ms: any, signal: any): Promise<any>;
declare function fetchWithRetry(url: any, opts: any, timeoutMs: any, externalSignal: any, onRetry: any): Promise<{
    response: any;
    clearTimer: () => void;
    stopIdleTimer: () => void;
}>;
declare function fetchWithTransportRetry(url: any, opts: any, timeoutMs: any, externalSignal: any, onRetry: any): Promise<{
    response: any;
    clearTimer: () => void;
    stopIdleTimer: () => void;
}>;
declare function validateHttpProxy(proxy: any, biliPort: any): void;
declare function resolveProxyDecision(routes: any, globalProxy: any, upstreamUrl: any, fallback?: {}): {
    source: string;
    skippedProxy: {
        proxy: string;
        source: any;
    };
    proxy?: never;
} | {
    skippedProxy?: never;
    proxy: string;
    source: any;
} | {
    proxy?: never;
    source: string;
    autoConfigUrl?: any;
};
declare function resolveProxy(routes: any, globalProxy: any, upstreamUrl: any, fallback?: {}): string | undefined;
declare function proxyDispatcher(proxyUrl: any, timeoutMs: any): any;
declare function resetProxyCache(): void;
declare function connectThroughProxy(host: any, port: any, proxyUrl: any): Promise<any>;
declare function describeUpstreamFailure(error: any, url: any, proxyUrl: any, skipped: any): {
    message: string;
    detail: {
        kind: string;
        code?: string;
        host?: any;
        hint: any;
    };
};
declare function formatUpstreamError(error: any, url: any, proxyUrl: any, skipped: any): string;
declare function recordUpstreamConnection(url: any, proxyUrl: any, error: any, skipped: any): void;
declare function getUpstreamConnectionStatus(): {};
declare var BILI_PLUGIN_BYPASS_HEADER: string;
declare var BILI_PASSTHROUGH_HEADER: string;
declare var BILI_HOST_RECOVERY_OWNER_HEADER: string;
declare var BILI_HOST_RECOVERY_OWNER_OMP: string;
declare var MIN_ASSUMED_WINDOW_TOKENS: number;
declare var CALIBRATED_TEXT_TOKEN_RATIO: number;
declare function hashId(s: any): string;
declare function strippedResponseIdWarning(prevId: any): string | null;
declare function isLoopbackAddress(addr: any): any;
declare function normalizeUpstreamOrigin(u: any): any;
declare function applyEstimateCalibration(raw: any, k: any, kOrigin: any, origin: any): any;
declare var CALIBRATION_PROVENANCE_TEXT_ONLY: string;
declare function currentCalibrationFactor(stats: any, lastModel: any): any;
declare function lastIterationContext(usage: any): number | undefined;
declare function usageTotals(protocol: any, usage: any): {
    total: any;
    cached: number | undefined;
    creation: number | undefined;
    context: number | undefined;
} | {
    creation?: never;
    context?: never;
    total: any;
    cached: number | undefined;
};
declare function declaredInclusiveFromUsage(usage: any): boolean | undefined;
declare function promptInputTotal(protocol: any, input: any, cached: any, creation: any, declaredInclusive: any): any;
declare function usageOutputTotal(protocol: any, usage: any): number | undefined;
declare function inspectContextOverflow(status: any, bodyText: any): {
    isOverflow: boolean;
    message: any;
} | {
    isOverflow: true;
    window?: number | undefined;
    requestedTotal?: number;
    requestedMessages?: number;
    requestedCompletion?: number;
    message: any;
};
declare function isMarkerlessOverflowReject(status: any, bodyText: any): boolean;
declare function resolveOutputHeadroomCap(value: any): number;
declare function reserveOutputHeadroom(window: any, maxOutput: any, capPct?: number): any;
declare function systemToUser(messages: any, should: any): any;
declare function trailingSystemRunStart(messages: any): any;
declare function hardenOpenaiAssistantContent(messages: any): any;
declare function appendSystemText(added: any, original: any): any;
declare function shouldReserveOutputHeadroom(protocol: any, origin: any, modelId: any): boolean;
declare function provenCompletionReserve(stats: any, origin: any, model: any): number;
declare function systemCarrierTexts(parsed: any): string[];
declare var DEFAULT_MITM_DOMAINS: string[];
declare function matchesAnyMitmDomain(host: any, domains: any): any;
declare function resolveCompatRoles(routes: any, upstreamUrl: any, globalRoles: any): any;
declare function applyCompatRolesJson(parsed: any, protocol: any, roles: any): number;
declare function detectRoleRejection(status: any, bodyText: any): {
    role: string;
} | null;
declare function detectSystemPlacementError(status: any, bodyText: any): boolean;
declare function hasOffHeadSystem(body: any, protocol: any): boolean;
declare function applyCompatRoles(body: any, protocol: any, roles: any): {
    body: any;
    rewritten: number;
};
declare function matchModelEndpoint(patterns: any, url: any): any;
declare function loadDeclaredModelEndpoints(): Promise<{
    match: string;
    wire: string;
}[]>;
declare function resolveCompatDropFields(routes: any, upstreamUrl: any, globalPaths: any): any[];
declare function dropCompatFieldsJson(parsed: any, paths: any): number;
declare function applyCompatDropFields(body: any, paths: any): {
    body: any;
    dropped: number;
};
declare function isPrivateUpstreamHost(raw: any): boolean;
declare function plainHttpTrusted(url: any, allowPrivate: any): any;
declare var SUMMARY_CONCURRENCY_DEFAULT: number;
declare function validSummaryCredentialName(value: any): boolean;
declare var AUTO_FOLD_TARGET_MIN: number;
declare var AUTO_FOLD_MIN_BENEFIT_TOKENS: number;
declare function parseExternalSummaryChain(value: any): {
    enabled: boolean;
    targets: never[];
    budget: {
        totalTimeoutMs: number;
        targetTimeoutMs: number;
        maxSummaryBytes: number;
    };
} | {
    concurrency?: never;
    enabled: true;
    targets: any;
    budget: {
        totalTimeoutMs: number;
        targetTimeoutMs: number;
        maxSummaryBytes: number;
    };
} | {
    concurrency: number;
    enabled: true;
    targets: any;
    budget: {
        totalTimeoutMs: number;
        targetTimeoutMs: number;
        maxSummaryBytes: number;
    };
};
declare function expandExternalSummaryChain(chain: any, recipes: any): {
    enabled: boolean;
    targets: any;
    budget: any;
    concurrency?: any;
};
declare function parseExternalSummarySettings(value: any, options?: {}): {
    concurrency?: never;
    enabled: boolean;
    targets: any;
    budget: {
        totalTimeoutMs: number;
        targetTimeoutMs: number;
        maxSummaryBytes: number;
    };
} | {
    concurrency: number;
    enabled: boolean;
    targets: any;
    budget: {
        totalTimeoutMs: number;
        targetTimeoutMs: number;
        maxSummaryBytes: number;
    };
};
declare function expandExternalSummaryChainTolerant(chain: any, recipes: any): {
    enabled: boolean;
    targets: any;
    budget: any;
    concurrency?: any;
};
declare function loadRegistry(): Promise<any>;
declare function contextFromRegistry(model: any, host: any): Promise<number | undefined>;
declare function peekRegistryContext(model: any, host: any): number | undefined;
declare function peekRegistryOutputLimit(model: any, host: any): number | undefined;
declare function peekRegistryPriceProfile(model: any, host: any): {
    w: number;
    r: number;
    q: number;
} | undefined;
declare function bundledSnapshotOutputLimit(model: any, host: any): number | undefined;
declare function parseBillingSettings(value: any): {
    prices: {};
} | undefined;
declare function billingOverrides(): {};
declare function resolveBillingPrice(model: any, host: any): {
    input: any;
    output: any;
    cacheRead: any;
    cacheWrite: any;
    source: any;
} | undefined;
declare function stampBillingPrice(session: any, model: any, host: any): void;
declare function validCostUsd(v: any): {
    input: number;
    cacheRead: number;
    cacheWrite: number;
    output: number;
} | undefined;
declare function billInputUsage(session: any, s: any): void;
declare function billOutputUsage(session: any, out: any): void;
declare function savedUsdFromFolds(folds: any, profile: any): number | undefined;
declare function resetEgressModuleCache(): void;
declare function applyEgressTransforms(body: any, base: any, entries: any, log2?: typeof log): Promise<any>;
declare function safeReadJson(path5: any): any;
declare function lookupContextLimit(model: any): number | undefined;
declare function tierGatedStandardWindow(model: any): number | undefined;
declare var FALLBACK_EFFECTIVE_WINDOW_FLOOR: number;
declare function findRouteKey(routes: any, upstreamUrl: any): string | undefined;
declare function findRoute(routes: any, upstreamUrl: any): any;
declare function resolveModelEntry(routes: any, upstreamUrl: any, model: any): {
    entry?: never;
    declaredName?: never;
    viaNormalization?: never;
} | {
    entry: any;
    declaredName?: never;
    viaNormalization?: never;
} | {
    entry: any;
    declaredName: string;
    viaNormalization: boolean;
};
declare function resolveModelEntryOnRoute(route: any, model: any): {
    entry?: never;
    declaredName?: never;
    viaNormalization?: never;
} | {
    entry: any;
    declaredName?: never;
    viaNormalization?: never;
} | {
    entry: any;
    declaredName: string;
    viaNormalization: boolean;
};
declare function resolveConfiguredContextLimit(routes: any, upstreamUrl: any, model: any): any;
declare function resolveConfiguredOutputLimit(routes: any, upstreamUrl: any, model: any): any;
declare function resolveCompressProtocol(routes: any, upstreamUrl: any): any;
declare function resolveDeclaredProtocol(routes: any, url: any): any;
declare function isUrlLikeKey(key: any): boolean;
declare function parseNamedProviderRecipe(value: any): {
    baseUrl: any;
    api: any;
    apiKeyEnv?: any;
    credentialRef?: any;
    models: {};
};
declare function collectNamedProviders(providers: any): {};
declare function loadNamedProviders(env?: NodeJS.ProcessEnv): {};
declare function loadRoutes(env?: NodeJS.ProcessEnv): {};
declare function passthroughState(env: any): {
    enabled: boolean;
    source: string | null;
};
declare function isMcpBiliHardProtected(toolName: any): any;
declare function isMcpBiliCompress(toolName: any): any;
declare function loadOptions(env?: NodeJS.ProcessEnv): {
    port: number;
    host: any;
    upstream: any;
    auxProxyFallback: {
        httpProxy?: any;
        httpsProxy?: any;
        allProxy?: any;
        noProxy?: any;
        biliPort: number;
        globalSource: string;
        defaultDirect: boolean;
        explicitDirect: boolean;
    };
    routes: {};
    modelEndpoints: {
        match: string;
        wire: string;
    }[];
    namedProviders: {};
    proxy: any;
    proxyMode: any;
    proxySource: string;
    proxyFallback: {
        httpProxy?: any;
        httpsProxy?: any;
        allProxy?: any;
        noProxy?: any;
        biliPort: number;
        globalSource: string;
        explicitDirect: boolean;
        defaultDirect: boolean;
    };
    modelContextLimit: number;
    kernelConfig: {
        promotionThreshold: number;
        protectedTools: never[];
        protectedLatestTools: never[];
        preserveRecentMessages: number;
        preserveRecentTokens: number;
        modelContextLimit: any;
        tiers: any;
        nudge: any;
        truncate: any;
        compress: any;
        absorb: any;
        ccr: any;
        isToolProtected: typeof isMcpBiliHardProtected;
        isCompressTool: typeof isMcpBiliCompress;
    };
    compress: any;
    promptCache: {
        routing: any;
    };
    compat: {
        roles: {};
        dropFields: string[];
    };
    streamErrorShape: string;
    degenerateTurn: string;
    imageBilling: any;
    imageTokenCap: number | undefined;
    sessionHeader: any;
    log: boolean;
    debug: boolean;
    dumpSse: any;
    passthrough: boolean;
    passthroughSource: string | null;
    autoUpdate: boolean;
    autoRestartOnUpdate: boolean;
    updateTag: any;
    advisoryCheck: boolean;
    releaseNotesCheck: boolean;
    advisoryUrl: any;
    releaseNotesUrl: any;
    remoteAnnouncementsUrl: any;
    logFile: any;
    mitm: {
        enabled: boolean;
        domains: any[];
    };
    maskHosts: boolean;
    subagentSplit: boolean;
    personaSplit: boolean;
    forkAdoption: boolean;
    affinitySimhash: boolean;
    resumeInheritance: boolean;
    chainContentDetection: boolean;
    chainEgressStamp: boolean;
    stableSystemAnchor: boolean;
    egressTransforms: any[];
};
declare function resolveMitmDomains(env: any): any[];
declare function resolveRecordedMitmDomains(passed: any, env?: NodeJS.ProcessEnv): any[];
declare function resolveRecordedPassthrough(flag: any, env?: NodeJS.ProcessEnv): any;
declare function resolveNonHttpProviders(env?: NodeJS.ProcessEnv): any[];
declare function parseBiliConfig(raw: any): any;
declare function loadConfigFile(): any;
declare function configFileEpoch(): string;
declare var RESIGN_BUILTIN_SCHEME: string;
declare function resolveResignSettings(env?: NodeJS.ProcessEnv, provider?: {}, scheme?: string): {
    enabled: any;
    passthrough: any;
    credentialRef: any;
};
declare function resolveClaudeNativePort(env?: NodeJS.ProcessEnv): number | undefined;
declare function resolveMessageTimestamps(fileCompress: any, env?: NodeJS.ProcessEnv): boolean;
declare function resolveZcodeNativePort(env?: NodeJS.ProcessEnv): number | undefined;
declare function zcodeDirectPrefixes(env?: NodeJS.ProcessEnv): string[];
declare function resolveNativeAttachExternal(env?: NodeJS.ProcessEnv): boolean;
declare function resolveNativeAttachLanePriority(): string[];
declare function adminRelayEnabled(): boolean;
declare function resolveNativeAttachPolicy(env?: NodeJS.ProcessEnv): "global-fallback" | "own-lane";
declare function resolveNativeAttachUrl(env?: NodeJS.ProcessEnv): any;
declare function ensureConfigTemplate(): boolean;
declare function parseRouteEntry(v: any): {} | undefined;
declare function parseCacheKeepaliveSettings(v: any): {
    enabled: any;
    ttlFactor: number;
    assumeTtl: any;
    armWithoutBreakpoints: any;
} | undefined;
declare function effectivePromptCacheRouting(promptCache: any): any;
declare function parseUpstreamProxyMode(value: any): any;
declare function parseCompressSettings(v: any): {
    externalSummary: {
        enabled: boolean;
        targets: never[];
        budget: {
            totalTimeoutMs: number;
            targetTimeoutMs: number;
            maxSummaryBytes: number;
        };
    } | {
        concurrency?: never;
        enabled: true;
        targets: any;
        budget: {
            totalTimeoutMs: number;
            targetTimeoutMs: number;
            maxSummaryBytes: number;
        };
    } | {
        concurrency: number;
        enabled: true;
        targets: any;
        budget: {
            totalTimeoutMs: number;
            targetTimeoutMs: number;
            maxSummaryBytes: number;
        };
    };
    cacheLedgerLinesMax: number;
    nudgeDecisionMaxTokens: number;
    outputHeadroomMaxPct: string | number;
    tiers: any;
    tierNudgeTokens: {};
    nudgeModelDecided: any;
    minPressureBenefitTokens: number;
    requireUsageSampleForPressure: any;
    maxEstimateHoldRounds: number;
    protectedUserPatterns: any[];
    neverPreserveRecentTools: any[];
    preserveRecentTools: any[];
    visibilityMarkers: any;
    messageTimestamps: any;
    streamSummary: any;
    rules: any;
    acknowledgePromptsRisk: any;
    absorb: {};
    degenerateRetry: {} | undefined;
    blockOps: {};
    ccr: {};
    search: {};
    prompts: {};
    promptPack: any;
    reasoningGuard: {};
    outputSteering: any;
    priceProfile: {};
} | undefined;
declare function rejectLegacyRoute(key: any, value: any): void;
declare function parseDurationField(text2: any): number | undefined;
declare function windowOf(ids: any, maxPos: any): {
    tailIds: any;
    headIds: any;
    count: any;
    maxPos: any;
};
declare function matchWindow(input: any): {
    mode: any;
    window: {
        tailIds: any;
        headIds: any;
        count: any;
        maxPos: any;
    };
    newIdPos: {
        id: any;
        pos: number;
    }[];
    goneIds: never[];
    issuedLedgerId: any;
    issuedAt: any;
    witness: any;
} | {
    mode: string;
    window: {
        tailIds: any;
        headIds: any;
        count: any;
        maxPos: any;
    };
    newIdPos: {
        id: any;
        pos: any;
    }[];
    goneIds: any;
    issuedAt: any;
    witness: string;
} | {
    witness?: never;
    mode: string;
    window: any;
    newIdPos: never[];
    goneIds: never[];
    issuedAt: any;
} | {
    witness?: never;
    mode: string;
    window: {
        tailIds: any;
        headIds: any;
        count: any;
        maxPos: any;
    };
    newIdPos: {
        id: any;
        pos: any;
    }[];
    goneIds: any;
    issuedAt: any;
};
declare function matchAppendWindow(stored: any, incoming: any): {
    mode: string;
    window: {
        tailIds: any[];
        headIds: any;
        count: any;
        maxPos: any;
    };
    newIdPos: {
        id: any;
        pos: any;
    }[];
    goneIds: never[];
    issuedAt: number;
};
declare var STORAGE_SCHEMA_VERSION: number;
declare var WAL_JOURNAL_SIZE_LIMIT: number;
declare function storagePragmas(walJournalSizeLimitBytes: any): string[];
declare function migrateSchema(db: any, opts?: {}): {
    from: any;
    to: any;
};
declare function preflightEmergencyDigestEnabled(): boolean;
declare function throttle429Enabled(): boolean;
declare function throttle429MaxConsecutive(): number;
declare function throttle429BaseDelayMs(): number;
declare function throttle429MaxDelayMs(): number;
declare function throttle429Scope(): "credential" | "model";
declare function requestWatchdogBudgetMs(): number;
declare function keepAliveTimeoutMs(): number;
declare function clientErrorBackstopMs(): number;
declare function exposureLogIntervalMs(): number;
declare function streamKeepAliveMs(): number;
declare function preflightHoldGraceMs(): number;
declare function postResponseLingerMs(): number;
declare function allowPrivateHttpProviders(): boolean;
declare function mitmHandshakeTimeoutMs(): number;
declare function limitsReceiveBytes(): number;
declare function limitsDecodedBytes(): number;
declare function limitsIngestBytes(): number;
declare function limitsMaxMessages(): number;
declare function persistEnabled(): boolean;
declare function autoModeForgeEnabled(): boolean;
declare function guardrailBashTimeout(): number | undefined;
declare function guardrailMaxOutputBytes(): number | undefined;
declare function guardrailRepetition(): any;
declare function guardrailTextRunThreshold(): number;
declare function persistZstdEnabled(): boolean;
declare function persistDebounceMs(): number;
declare function persistMaxDelayMs(): number;
declare function persistTailTokens(): number;
declare function persistEpermAlertThreshold(): number;
declare function persistEpermAlertRepeatMs(): number;
declare function maxSessions(): number;
declare function sessionWarmMax(): number;
declare function sessionWarmMaxBytes(): number;
declare function sessionResidentMaxBytes(): number;
declare function sessionResidentHardMaxBytes(): number;
declare function contentStorePinned(env?: NodeJS.ProcessEnv): boolean;
declare function gcSettings(): {
    enabled: boolean;
    maxAgeMs: number;
    maxTokens: number;
    intervalMs: number;
};
declare function updateRegistryBase(): string | undefined;
declare function updateCheckIntervalMs(): number;
declare function updatePolicyUrl(): string | undefined;
declare function updateStaggerMinDelayMs(): number | undefined;
declare function updateStaggerMaxDelayMs(): number | undefined;
declare function publicSnapshotCapBytes(): number;
declare function ccrRetrievalTtlMs(): number;
declare function codexCompactMode(): "intercept" | "pass";
declare function dshAuthoredCompactionEnabled(): boolean;
declare function dshContextTabEnabled(): boolean;
declare function dshContextTabLabel(): string | undefined;
declare function pluginBypassOverride(): "auto" | "off" | "on";
declare function decompressTmpCap(): number;
declare function cacheLedgerLinesMax(): number;
declare function foldMaxOrder(): number;
declare function foldFastResendDelta(): number;
declare function imageRescaleEnabled(): boolean;
declare function imageRescaleMaxDim(): number;
declare function bodyDumpEnabled(): boolean;
declare function dumpReqAllowed(): boolean;
declare function rawDumpDir(): string;
declare function dump4xxEnabled(): boolean;
declare function debugEnabled(): boolean;
declare function dump4xxMaxBytes(): number;
declare function logRetentionPolicy(): {
    targetMs: number;
    budgetBytes: number;
};
declare function dumpGcMaxTotalBytes(): number | null;
declare function dumpGcMaxAgeMs(): number | null;
declare function renderNone(): boolean;
declare function invariantJudgeEnabled(): boolean;
declare function noInjectTool(): boolean;
declare function noCompressPrompt(): boolean;
declare function countTokensPassthrough(): boolean;
declare function forceTextProtocol(): boolean;
declare function keepResponseId(): boolean;
declare function noCacheControl(): boolean;
declare function fakeCompletionRetries(): number;
declare function fakeBufCapBytes(): number;
declare function fileStorageUnified(): string | undefined;
declare function egressPlaneGateOn(): boolean;
declare function fileStorageJsonWriter(): string | undefined;
declare function fileStorageAutoDownload(): boolean | undefined;
declare function fileStorageArchiveAfterDays(): number | undefined;
declare function fileStorageBackend(): string | undefined;
declare function fileStorageMysqlDsn(): string | undefined;
declare function fileStorageWalJournalSizeLimit(): number | undefined;
declare function resolveArchiveAfterDays(env: NodeJS.ProcessEnv | undefined, fileDays: any): number;
declare function resolveStorageMode(env: NodeJS.ProcessEnv | undefined, fileUnified: any): "full" | "legacy" | "shadow";
declare function unifiedSelectionIsSqlite(env: NodeJS.ProcessEnv | undefined, fileUnified: any): boolean;
declare function resolveJsonWriterChoice(env: NodeJS.ProcessEnv | undefined, fileValue: any): "off" | "on" | "unset";
declare function effectiveJsonWriterOff(env: NodeJS.ProcessEnv | undefined, fileValue: any, fileUnified: any): boolean;
declare function jsonWriterOffRequested(env: NodeJS.ProcessEnv | undefined, fileValue: any): boolean;
declare function resolveSnapshotShadow(env: NodeJS.ProcessEnv | undefined, fileShadow: any): boolean;
declare function resolveSqliteAutoDownload(env: NodeJS.ProcessEnv | undefined, fileValue: any): boolean;
declare function resolveStorageWalJournalSizeLimit(env: NodeJS.ProcessEnv | undefined, fileValue: any): number;
declare function isProxyInstanceFile(v: any): boolean;
declare function readProxyInstanceFile(file: any): {
    origin: any;
    instanceId: any;
    pid: any;
    startedAt: any;
    host: any;
    port: any;
    passthrough: boolean;
    mitmDomains: any;
    modelWindows: {};
    modelMaxOutputs: {} | undefined;
    launchToken: any;
    lane: any;
    codeFingerprint: any;
} | {
    instanceId?: never;
    pid?: never;
    startedAt?: never;
    host?: never;
    port?: never;
    passthrough?: never;
    mitmDomains?: never;
    modelWindows?: never;
    modelMaxOutputs?: never;
    launchToken?: never;
    lane?: never;
    codeFingerprint?: never;
    origin: string;
} | undefined;
declare function writeZonePort(lane: any, port: any, file?: string): void;
declare function writeSpawnPortLog(preferredPort: any, line: any): void;
declare function lanePreferredPort(lane: any, env?: NodeJS.ProcessEnv, file?: string): number;
declare function findSameLanePredecessor(entries: any, port: any, lane: any, ownFingerprint: any): any;
declare function entryShape(e: any): {
    host: any;
    passthrough: boolean;
    mitmDomains: any;
    modelWindows: any;
    modelMaxOutputs: any;
    sessionsDir: any;
};
declare function sameInstanceShape(a: any, b: any): boolean;
declare function classifySameLanePeer(entries: any, port: any, lane: any, ownFingerprint: any, sameShape: any): {
    kind: string;
    entry: any;
} | undefined;
declare function findVerifiedSameLaneTwin(entries: any, port: any, lane: any, ownFingerprint: any, sameShape: any, healthOf: any): Promise<any>;
declare function findPresentUnverifiedSameLaneTwin(entries: any, port: any, lane: any, ownFingerprint: any, sameShape: any, healthOf: any, socketAlive: any): Promise<any>;
declare function entryScriptFingerprint(scriptPath: any): any;
declare var SPAWN_FINGERPRINT_ENV: string;
declare function resolveOwnFingerprint(spawnedValue: any, scriptPath: any): any;
declare function atomicWriteJson(obj: any, filePath: any): void;
declare function atomicWriteInstanceFile(info: any, file: any): void;
declare function clearProxyInstanceFile(instanceId: any, file: any): void;
declare function readStartingMarker(file: any): {
    token: any;
    pid: any;
    host: any;
    port: any;
    startedAt: any;
    lane?: any;
} | undefined;
declare function claimStartingMarker(marker: any, file: any): boolean;
declare function clearStartingMarker(token: any, file: any): void;
declare function removeStartingMarker(file: any): void;
declare function isPidAlive(pid: any): boolean;
declare function probePid(pid: any): {
    alive: boolean;
    errCode?: never;
} | {
    alive: boolean;
    errCode: any;
};
declare function listInstances(): {
    instanceId: any;
    pid: any;
    port: any;
    origin: any;
    startedAt: any;
    host?: any;
    passthrough?: any;
    mitmDomains?: any;
    modelWindows?: {};
    modelMaxOutputs?: {};
    lane?: any;
    codeFingerprint?: any;
    portReleasedAt?: any;
    sessionsDir?: any;
}[];
declare function procMainScript(pid: any): string | undefined;
declare function sessionsDirsDiffer(a: any, b: any): boolean;
declare function registerInstanceAndWarn(entry: any, warn: any, info: any): any[];
declare function warnOnNewPeers(own: any, previouslyWarned: any, warn: any, info: any): any[];
declare function discoverLiveInstances(): {
    origin: any;
    instanceId: any;
    pid: any;
    startedAt: any;
    host: any;
    port: any;
    passthrough: boolean;
    mitmDomains: any;
    modelWindows: {};
    modelMaxOutputs: {} | undefined;
    lane: any;
    codeFingerprint: any;
    sessionsDir: any;
}[];
declare function unregisterInstance(instanceId: any): void;
declare function markPortReleased(instanceId: any): void;
export { BLOCKED_REF, indexToRef, refToIndex, refForRaw, orderedRefPair, restampRefsToLedger, highestUsedIndex, defaultCountTokens, countMessageTokens, defaultPrompts, resolvePrompts, formatRanges, ONE_CALL_HINT, renderNudgeText, VIABLE_RANGE_MIN_TOKENS, viableRanges, clampPrefix, createInitialState, coveredMessageIds, summaryMessageId, isSummaryMessageId, isRenderedSummaryMessage, prune, toolPathOf, matchToolMessagePattern, isPlainTextSystemMessage, applyAcpToolOverrides, COMPRESS_TOOL_NAME, DECOMPRESS_TOOL_NAME, SEARCH_CONTEXT_TOOL_NAME, ACP_RETIRE_TOOL_NAME, ACP_RESTORE_TOOL_NAME, ACP_REWRITE_TOOL_NAME, ABSORB_TOOL_NAME, ACP_TEXT_OPEN, ACP_TEXT_CLOSE, ACP_STATUS_OPEN, ACP_STATUS_CLOSE, ACP_SEARCH_OPEN, ACP_SEARCH_CLOSE, ACP_DECOMPRESS_OPEN, ACP_DECOMPRESS_CLOSE, FUNCTION_ACP_TAGS_TIMESTAMPED, WHEN_NOT_TO_COMPRESS, buildCompressSystemPrompt, buildCompressHybridSystemPrompt, buildBlockOpsSystemPrompt, DECOMPRESS_TOOL_OPENAI, SEARCH_CONTEXT_TOOL_OPENAI, ACP_RETIRE_TOOL_OPENAI, ACP_RESTORE_TOOL_OPENAI, ACP_REWRITE_TOOL_OPENAI, ACP_TOOLS_OPENAI, DECOMPRESS_TOOL, SEARCH_CONTEXT_TOOL, ACP_RETIRE_TOOL, ACP_RESTORE_TOOL, ACP_REWRITE_TOOL, ACP_TOOLS_ANTHROPIC, DECOMPRESS_TOOL_RESPONSES, SEARCH_CONTEXT_TOOL_RESPONSES, ACP_RETIRE_TOOL_RESPONSES, ACP_RESTORE_TOOL_RESPONSES, ACP_REWRITE_TOOL_RESPONSES, ACP_TOOLS_RESPONSES, ACP_READONLY_TOOLS_RESPONSES, ACP_TOOL_NAMES, BLOCK_OP_TOOL_NAMES, ACP_MUTATING_TOOLS, ABSORB_TOOL, ABSORB_TOOL_OPENAI, DECOMPRESS_TOOL_GOOGLE, SEARCH_CONTEXT_TOOL_GOOGLE, ACP_RETIRE_TOOL_GOOGLE, ACP_RESTORE_TOOL_GOOGLE, ACP_REWRITE_TOOL_GOOGLE, ACP_TOOLS_GOOGLE, ABSORB_TOOL_GOOGLE, RETRIEVE_TOOL_NAME, createContentStore, retrieveByRef, restampContentStore, contentStoreStats, DEFAULT_CCR_CONFIG, STORED_PLACEHOLDER_MARKER, buildStoredPlaceholder, parseStoredPlaceholder, retrievedMessageId, applyRetrieve, storeCoveredOriginals, noteRetrieval, parseBoundary, parseCompressArgs, hideConsumedCompressCalls, DEFAULT_ABSORB_CONFIG, buildAbsorbSystemPrompt, hideAbsorbedMessages, appendAbsorbPrompts, parseAbsorbInput, applyAbsorb, formatTagTime, parseBlockIdArg, deactivateBlock, collectBlockContent, markBlockRestoredInline, createCore, isValidPackName, sanitizePackSurface, LEAN_HOW_TO_COMPRESS, LEAN_HOW_TO_COMPRESS_TIMESTAMPED, builtinSource, createDirPackSource, createPackResolver, retireBlocks, restoreBlocks, rewriteBlockSummary, buildStatusReport, FOLD_CLAIM_WARM_HIT_PCT, FOLD_CLAIM_COLD_ROUNDS, decomposeSample, computeFoldEconomics, summarizeFoldEconomics, formatCacheReport, renderMessage2, renderHandoff, matchSession, RULE_TOOL_NAME, listRules, resolveRuleLimits, addRule, removeRule, clearRules, formatRulesList, blockDocs, searchBlocks, renderSteeringBlock, clampEffortToFloor, resolveOutputSteeringConfig, decideOutputSteering, require_undici, withFetchTransport, currentFetchTransport, UPSTREAM_FIRST_BYTE_TIMEOUT_CODE, classifyUpstreamFailure, TLS_TRUST_CODES, isTlsTrustCode, tlsTrustRemediation, withUpstreamFailure, markExpectedFailFast, isExpectedFailFast, buildProxyFailureResponse, isFailFastUpstreamKind, redactProxyUrl, redactedSkippedProxy, skippedProxySuffix, hintWithSkippedProxy, parseDurationField, windowOf, matchWindow, matchAppendWindow, splitMediaContent, identityOfStoredContent, STORAGE_SCHEMA_VERSION, WAL_JOURNAL_SIZE_LIMIT, storagePragmas, migrateSchema, preflightEmergencyDigestEnabled, throttle429Enabled, throttle429MaxConsecutive, throttle429BaseDelayMs, throttle429MaxDelayMs, throttle429Scope, requestWatchdogBudgetMs, keepAliveTimeoutMs, clientErrorBackstopMs, exposureLogIntervalMs, streamKeepAliveMs, preflightHoldGraceMs, postResponseLingerMs, allowPrivateHttpProviders, mitmHandshakeTimeoutMs, limitsReceiveBytes, limitsDecodedBytes, limitsIngestBytes, limitsMaxMessages, persistEnabled, autoModeForgeEnabled, guardrailBashTimeout, guardrailMaxOutputBytes, guardrailRepetition, guardrailTextRunThreshold, persistZstdEnabled, persistDebounceMs, persistMaxDelayMs, persistTailTokens, persistEpermAlertThreshold, persistEpermAlertRepeatMs, maxSessions, sessionWarmMax, sessionWarmMaxBytes, sessionResidentMaxBytes, sessionResidentHardMaxBytes, contentStorePinned, gcSettings, updateRegistryBase, updateCheckIntervalMs, updatePolicyUrl, updateStaggerMinDelayMs, updateStaggerMaxDelayMs, publicSnapshotCapBytes, ccrRetrievalTtlMs, codexCompactMode, dshAuthoredCompactionEnabled, dshContextTabEnabled, dshContextTabLabel, pluginBypassOverride, decompressTmpCap, cacheLedgerLinesMax, foldMaxOrder, foldFastResendDelta, imageRescaleEnabled, imageRescaleMaxDim, bodyDumpEnabled, dumpReqAllowed, rawDumpDir, dump4xxEnabled, debugEnabled, dump4xxMaxBytes, logRetentionPolicy, dumpGcMaxTotalBytes, dumpGcMaxAgeMs, renderNone, invariantJudgeEnabled, noInjectTool, noCompressPrompt, countTokensPassthrough, forceTextProtocol, keepResponseId, noCacheControl, fakeCompletionRetries, fakeBufCapBytes, fileStorageUnified, egressPlaneGateOn, fileStorageJsonWriter, fileStorageAutoDownload, fileStorageArchiveAfterDays, fileStorageBackend, fileStorageMysqlDsn, fileStorageWalJournalSizeLimit, resolveArchiveAfterDays, resolveStorageMode, unifiedSelectionIsSqlite, resolveJsonWriterChoice, effectiveJsonWriterOff, jsonWriterOffRequested, resolveSnapshotShadow, resolveSqliteAutoDownload, resolveStorageWalJournalSizeLimit, DecodedRequestBusyError, DecodedRequestAdmission, OutboundBodyTooLargeError, checkOutboundBody, upstreamTimeoutMs2 as upstreamTimeoutMs, fetchWithTimeout, UpstreamHttpError, isTransientUpstreamError, replayMaxAttempts2 as replayMaxAttempts, maxShrinkPerCompress2 as maxShrinkPerCompress, replayBackoffMs, sleep, fetchWithRetry, fetchWithTransportRetry, validateHttpProxy, resolveProxyDecision, resolveProxy, proxyDispatcher, resetProxyCache, connectThroughProxy, describeUpstreamFailure, formatUpstreamError, recordUpstreamConnection, getUpstreamConnectionStatus, BILI_PLUGIN_BYPASS_HEADER, BILI_PASSTHROUGH_HEADER, BILI_HOST_RECOVERY_OWNER_HEADER, BILI_HOST_RECOVERY_OWNER_OMP, MIN_ASSUMED_WINDOW_TOKENS, CALIBRATED_TEXT_TOKEN_RATIO, hashId, strippedResponseIdWarning, isLoopbackAddress, normalizeUpstreamOrigin, applyEstimateCalibration, CALIBRATION_PROVENANCE_TEXT_ONLY, currentCalibrationFactor, lastIterationContext, usageTotals, declaredInclusiveFromUsage, promptInputTotal, usageOutputTotal, inspectContextOverflow, isMarkerlessOverflowReject, resolveOutputHeadroomCap, reserveOutputHeadroom, systemToUser, trailingSystemRunStart, hardenOpenaiAssistantContent, appendSystemText, shouldReserveOutputHeadroom, provenCompletionReserve, systemCarrierTexts, DEFAULT_MITM_DOMAINS, matchesAnyMitmDomain, resolveCompatRoles, applyCompatRolesJson, detectRoleRejection, detectSystemPlacementError, hasOffHeadSystem, applyCompatRoles, matchModelEndpoint, loadDeclaredModelEndpoints, resolveCompatDropFields, dropCompatFieldsJson, applyCompatDropFields, isPrivateUpstreamHost, plainHttpTrusted, SUMMARY_CONCURRENCY_DEFAULT, validSummaryCredentialName, AUTO_FOLD_TARGET_MIN, AUTO_FOLD_MIN_BENEFIT_TOKENS, parseExternalSummaryChain, expandExternalSummaryChain, parseExternalSummarySettings, expandExternalSummaryChainTolerant, loadRegistry, contextFromRegistry, peekRegistryContext, peekRegistryOutputLimit, peekRegistryPriceProfile, bundledSnapshotOutputLimit, parseBillingSettings, billingOverrides, resolveBillingPrice, stampBillingPrice, validCostUsd, billInputUsage, billOutputUsage, savedUsdFromFolds, resetEgressModuleCache, applyEgressTransforms, safeReadJson, lookupContextLimit, tierGatedStandardWindow, FALLBACK_EFFECTIVE_WINDOW_FLOOR, findRouteKey, findRoute, resolveModelEntry, resolveModelEntryOnRoute, resolveConfiguredContextLimit, resolveConfiguredOutputLimit, resolveCompressProtocol, resolveDeclaredProtocol, isUrlLikeKey, parseNamedProviderRecipe, collectNamedProviders, loadNamedProviders, loadRoutes, passthroughState, isMcpBiliCompress, loadOptions, resolveMitmDomains, resolveRecordedMitmDomains, resolveRecordedPassthrough, resolveNonHttpProviders, parseBiliConfig, loadConfigFile, configFileEpoch, RESIGN_BUILTIN_SCHEME, resolveResignSettings, resolveClaudeNativePort, resolveMessageTimestamps, resolveZcodeNativePort, zcodeDirectPrefixes, resolveNativeAttachExternal, resolveNativeAttachLanePriority, adminRelayEnabled, resolveNativeAttachPolicy, resolveNativeAttachUrl, ensureConfigTemplate, parseRouteEntry, parseCacheKeepaliveSettings, effectivePromptCacheRouting, parseUpstreamProxyMode, parseCompressSettings, rejectLegacyRoute, isProxyInstanceFile, readProxyInstanceFile, writeZonePort, writeSpawnPortLog, lanePreferredPort, findSameLanePredecessor, entryShape, sameInstanceShape, classifySameLanePeer, findVerifiedSameLaneTwin, findPresentUnverifiedSameLaneTwin, entryScriptFingerprint, SPAWN_FINGERPRINT_ENV, resolveOwnFingerprint, atomicWriteJson, atomicWriteInstanceFile, clearProxyInstanceFile, readStartingMarker, claimStartingMarker, clearStartingMarker, removeStartingMarker, isPidAlive, probePid, listInstances, procMainScript, sessionsDirsDiffer, registerInstanceAndWarn, warnOnNewPeers, discoverLiveInstances, unregisterInstance, markPortReleased };
/*! Bundled license information:

undici/lib/web/fetch/body.js:
  (*! formdata-polyfill. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> *)

undici/lib/web/websocket/frame.js:
  (*! ws. MIT License. Einar Otto Stangvik <einaros@gmail.com> *)
*/
//# sourceMappingURL=bili-GMQIBOHH.d.ts.map