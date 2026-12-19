declare function canonicalToolArgs(argsText: any): any;
declare function deriveCanonicalMessageId(role: any, contentType: any, text: any, options?: {}): string;
declare var ClusterCounter: {
    new (): {
        counts: Map<any, any>;
        next(baseId: any): any;
    };
};
declare function extractSystem(system: any): any;
declare function buildSystem(text: any, original: any): any;
declare function anthropicToCore(body: any): {
    msgs: ({
        id: any;
        role: any;
        contentType: string;
        text: any;
        rawAnthropicBlock?: never;
    } | {
        id: any;
        role: string;
        contentType: string;
        toolCallId: any;
        text: any;
        toolName?: any;
        toolIsError?: boolean;
        rawAnthropicBlock?: any;
    } | {
        id: any;
        role: string;
        contentType: string;
        text: any;
        anthropicThinking: boolean;
        thinkingSignature?: any;
        rawAnthropicBlock?: never;
    } | {
        imageMediaType: any;
        imageBase64: any;
        id: any;
        role: any;
        contentType: string;
        text: string;
        imagePart: boolean;
        rawAnthropicBlock: any;
    } | {
        imageMediaType?: never;
        imageBase64?: never;
        id: any;
        role: any;
        contentType: string;
        text: string;
        imagePart: boolean;
        rawAnthropicBlock: any;
    } | {
        id: any;
        role: any;
        contentType: string;
        text: string;
        rawAnthropicBlock: any;
    } | {
        id: any;
        role: string;
        contentType: string;
        text: any;
        rawAnthropicMessage: any;
    })[];
    cacheControls: Map<any, any>;
};
declare function insertBeforeTrailingSystemRun(messages: any, additions: any): any;
declare function healAnthropicSystemPositions(messages: any): any[];
declare function coreToAnthropic(messages: any, cacheControls: any): any[];
declare function conversationSignalAnthropic(body: any, headerValue: any): any;
declare function openaiToCore(body: any): {
    msgs: ({
        id: any;
        role: string;
        contentType: string;
        text: string;
        originalRole: any;
        rawOpenaiMessage: any;
        rawOpenaiContentParts?: never;
        reasoningContent?: never;
    } | {
        originalRole?: never;
        rawOpenaiMessage?: never;
        id: any;
        role: string;
        contentType: string;
        text: any;
        rawOpenaiContentParts?: never;
        reasoningContent?: never;
    } | {
        originalRole?: never;
        rawOpenaiMessage?: never;
        id: any;
        role: string;
        contentType: string;
        text: string;
        imagePart: boolean;
        rawOpenaiContent: any;
        imageMediaType?: string;
        imageBase64?: string;
        rawOpenaiContentParts?: never;
        reasoningContent?: never;
    } | {
        originalRole?: never;
        rawOpenaiMessage?: never;
        id: any;
        role: string;
        contentType: string;
        text: string;
        rawOpenaiContentParts: any[];
        reasoningContent?: never;
    } | {
        originalRole?: never;
        rawOpenaiMessage?: never;
        rawOpenaiContentParts?: never;
        id: any;
        role: string;
        contentType: string;
        text: string;
        reasoningContent: string;
    } | {
        originalRole?: never;
        rawOpenaiMessage?: never;
        rawOpenaiContentParts?: never;
        reasoningContent?: never;
        id: any;
        role: string;
        contentType: string;
        text: string;
        reasoningPresent?: boolean;
    } | {
        originalRole?: never;
        rawOpenaiMessage?: never;
        rawOpenaiContentParts?: never;
        reasoningContent?: never;
        id: any;
        role: string;
        contentType: string;
        toolName: any;
        toolCallId: any;
        text: any;
        reasoningPresent?: boolean;
    } | {
        originalRole?: never;
        rawOpenaiMessage?: never;
        rawOpenaiContentParts?: never;
        reasoningContent?: never;
        id: any;
        role: string;
        contentType: string;
        toolCallId: any;
        text: string;
        toolName?: any;
    })[];
    systemText: string;
};
declare function coreToOpenai(messages: any): any[];
declare function injectOpenaiSystem(messages: any, parts: any): any;
declare function conversationSignalOpenai(body: any, headerValue: any): any;
declare function responsesToCore(body: any): {
    msgs: {
        id: any;
        role: string;
        contentType: string;
        text: any;
    }[];
    systemParts: any[];
    preamble: any[];
    customToolCallIds: Set<any>;
    layout: any[];
    droppedReasoning: number;
    stringInput: {
        original: any;
        coreId: any;
    };
} | {
    stringInput?: never;
    msgs: ({
        id: any;
        role: string;
        contentType: string;
        text: any;
        originalRole: any;
        rawResponsesItem: any;
    } | {
        originalRole?: never;
        rawResponsesItem?: never;
        id: any;
        role: string;
        contentType: string;
        text: any;
    } | {
        originalRole?: never;
        id: any;
        role: string;
        contentType: string;
        text: string;
        imagePart: boolean;
        rawResponsesItem: any;
        rawResponseImagePart: any;
        imageMediaType?: string;
        imageBase64?: string;
    } | {
        originalRole?: never;
        id: any;
        role: any;
        contentType: string;
        text: any;
        rawResponsesItem: any;
        imageMediaType?: string;
        imageBase64?: string;
    } | {
        originalRole?: never;
        id: any;
        role: string;
        contentType: string;
        toolCallId: any;
        text: any;
        toolName?: any;
        rawResponsesItem: any;
    })[];
    systemParts: any[];
    preamble: any[];
    customToolCallIds: Set<any>;
    layout: {
        original: any;
        coreId?: any;
        coreIds?: any[];
    }[];
    droppedReasoning: number;
    headRole?: any;
};
declare function coreToResponses(messages: any, customToolCallIds?: Set<any>): any[];
declare function injectResponsesDeveloperMessage(input: any, content: any, role?: string): any[];
declare function conversationIdentityResponses(body: any, headerValue: any): {
    value: any;
    source: string;
    clientProvided: boolean;
};
declare function conversationSignalResponses(body: any, headerValue: any): any;
declare function googleSystemText(body: any): string;
declare function googleToCore(body: any): {
    msgs: ({
        id: any;
        role: string;
        contentType: string;
        toolName: any;
        toolCallId: any;
        text: any;
        rawGoogleParts: any[];
        imagePart?: never;
        imageMediaType?: never;
        imageBase64?: never;
    } | {
        toolName?: never;
        toolCallId?: never;
        id: any;
        role: string;
        contentType: string;
        text: any;
        rawGoogleParts: any[];
        imagePart?: never;
        imageMediaType?: never;
        imageBase64?: never;
    } | {
        toolName?: never;
        toolCallId?: never;
        id: any;
        role: string;
        contentType: string;
        text: string;
        imagePart: boolean;
        imageMediaType: any;
        imageBase64: any;
        rawGoogleParts: any[];
    })[];
    systemText: string;
};
declare function normalizeGoogleUserPartOrder(parts: any, opts: any): any;
declare function coreToGoogle(messages: any, opts: any): any[];
declare function conversationSignalGoogle(body: any, headerValue: any): any;
declare function detectWireFormat(payload: any): "anthropic" | "google" | "openai" | "responses" | undefined;
declare function externalSummaryEnabled(config: any): boolean;
declare function conversationPromptSections(sections: any, external: any): any;
declare function messageTimestampSections(sections: any, kind?: string): any;
declare function externalSummaryMaxToolDurationMs(config: any): number | undefined;
declare var AUTO_FOLD_BACKOFF_MS: number;
declare function armAutoFoldBackoff(session: any): void;
declare function autoFoldFloor(session: any): number | undefined;
declare function externalQueueDroppedAll(dispatch: any): boolean;
declare function autoFoldEngaged(config: any, session: any): boolean;
declare function growthFoldingArmed(config: any, overflowTarget: any, measuredFloor: any): boolean;
declare function withExternalSummaryTools(tools: any, enabled: any): any;
declare function buildAcpTagsOnlyPrompt(family: any, prompts: any, sections: any): string;
declare var BILI_ACP_TOOLS_ANTHROPIC: {
    name: string;
    description: string;
    input_schema: any;
}[];
declare var BILI_ACP_TOOLS_OPENAI: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: any;
    };
}[];
declare var BILI_ACP_TOOLS_RESPONSES: {
    type: string;
    name: string;
    description: string;
    parameters: any;
}[];
declare var BILI_ACP_TOOLS_GOOGLE: {
    name: string;
    description: string;
    parameters: any;
}[];
declare var BILI_ACP_TOOLS_ANTHROPIC_NO_RANGE: {
    name: string;
    description: string;
    input_schema: any;
}[];
declare var BILI_ACP_TOOLS_OPENAI_NO_RANGE: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: any;
    };
}[];
declare var BILI_ACP_TOOLS_RESPONSES_NO_RANGE: {
    type: string;
    name: string;
    description: string;
    parameters: any;
}[];
declare var BILI_ACP_TOOLS_GOOGLE_NO_RANGE: {
    name: string;
    description: string;
    parameters: any;
}[];
declare var BILI_ACP_READONLY_TOOLS_RESPONSES_NO_RANGE: {
    type: string;
    name: string;
    description: string;
    parameters: any;
}[];
declare var BILI_ACP_READONLY_TOOLS_RESPONSES: {
    type: string;
    name: string;
    description: string;
    parameters: any;
}[];
declare var CODE_MODE_OMNIBUS_TOOL_NAMES: Set<string>;
declare function withAcpNotes(tools: any, mode: any, skip: any): any;
declare function withAcpNotesOpenAI(tools: any, mode: any, skip: any): any;
declare function packOwnsDescription(toolPrompts: any): Set<any>;
declare function withProjectAttribution(prompt: any): string;
declare function mcpBiliToolName(name: any): string;
declare function withMcpDialectNote(prompt: any, on: any, blockOpsOn?: boolean): any;
declare function ptcNoteMode(names: any): "exempt" | "none";
declare function absorbToolsFor(name: any): {
    anthropic: {
        name: any;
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
    openai: {
        type: string;
        function: {
            name: any;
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
    responses: {
        type: string;
        name: any;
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
    google: {
        name: any;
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
declare function blockOpsTools(): {
    anthropic: ({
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
    })[];
    openai: ({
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
    })[];
    responses: ({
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
    })[];
    google: ({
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
    })[];
};
declare var RULE_TOOL: {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            rule: {
                type: string;
                description: string;
            };
            delete: {
                type: string;
                description: string;
            };
            clear: {
                type: string;
                description: string;
            };
        };
    };
};
declare var RULE_TOOL_OPENAI: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                rule: {
                    type: string;
                    description: string;
                };
                delete: {
                    type: string;
                    description: string;
                };
                clear: {
                    type: string;
                    description: string;
                };
            };
        };
    };
};
declare var RULE_TOOL_RESPONSES: {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            rule: {
                type: string;
                description: string;
            };
            delete: {
                type: string;
                description: string;
            };
            clear: {
                type: string;
                description: string;
            };
        };
    };
};
declare var RULE_TOOL_GOOGLE: {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            rule: {
                type: string;
                description: string;
            };
            delete: {
                type: string;
                description: string;
            };
            clear: {
                type: string;
                description: string;
            };
        };
    };
};
declare var READ_ORIGINAL_IMAGE_TOOL_NAME: string;
declare var READ_ORIGINAL_IMAGE_TOOL: {
    name: string;
    description: string;
    input_schema: {
        type: string;
        properties: {
            ref: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare var READ_ORIGINAL_IMAGE_TOOL_OPENAI: {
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
            };
            required: string[];
        };
    };
};
declare var READ_ORIGINAL_IMAGE_TOOL_RESPONSES: {
    type: string;
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            ref: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare var READ_ORIGINAL_IMAGE_TOOL_GOOGLE: {
    name: string;
    description: string;
    parameters: {
        type: string;
        properties: {
            ref: {
                type: string;
                description: string;
            };
        };
        required: string[];
    };
};
declare function retrieveToolsFor(name: any): {
    anthropic: {
        name: any;
        description: string;
        input_schema: {
            type: string;
            properties: {
                ref: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
        };
    };
    openai: {
        type: string;
        function: {
            name: any;
            description: string;
            parameters: {
                type: string;
                properties: {
                    ref: {
                        type: string;
                        description: string;
                    };
                };
                required: string[];
            };
        };
    };
    responses: {
        type: string;
        name: any;
        description: string;
        parameters: {
            type: string;
            properties: {
                ref: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
        };
    };
    google: {
        name: any;
        description: string;
        parameters: {
            type: string;
            properties: {
                ref: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
        };
    };
};
declare function extractResponsesTextTriggers(text: any): {
    clean: any;
    calls: {
        name: string;
        callId: string;
        arguments: any;
    }[];
};
declare function withFirstSightDrain(text: any, reason: any, external: any): any;
declare function withMarkerIntegrityNote(text: any, visibilityMarkers?: boolean): string;
declare function withSummaryBudgetNote(text: any, external: any): string;
declare function extractChainCarriers(parsed: any, wire: any): {
    candidates: never[];
    malformed: number;
    stripped: any;
};
declare function stampOutbound(parsed: any, wire: any, processor: any, nowMs: number | undefined, model: any): any;
declare function evaluateChain(parsed: any, wire: any, opts?: {}): {
    candidates: never[];
    malformed: number;
    verdict: string;
    selected?: never;
    selectedMatched?: never;
} | {
    candidates: never[];
    malformed: number;
    selected: any;
    selectedMatched: boolean;
    verdict: string;
};
declare var ACP_NAME_ALT: string;
declare function mayStartMarkerLine(s: any): any;
declare function stripAcpTags(text: any, dropToolCallEmission: boolean | undefined, requestText: any): any;
declare function containsMarkerLineText(s: any): any;
declare function containsRenderTagText(s: any): boolean;
declare function containsEchoResidue(s: any): boolean;
declare function mayStartRenderTag(s: any): boolean;
declare function mayStartDegenerateRenderTag(s: any): boolean;
declare function containsToolCallXmlFragment(s: any): boolean;
declare var ABSORB_INSTRUCTION_MARKER: string;
declare function containsToolCallEmissionText(s: any): boolean;
declare function mayStartToolCallEmission(s: any): boolean;
declare function containsBiliInternalText(s: any): any;
declare function mayStartBiliInternal(s: any): any;
declare function isOrphanMarkupText(s: any): any;
declare function createBiliArtifactFilter(onDrop: any): {
    push: (input: any) => string;
    flush(): string;
    dropped: () => boolean;
    pending: () => boolean;
    stats: () => {
        inputChars: number;
        outputChars: number;
        dropped: boolean;
        dropCount: number;
    };
};
declare function createTagEchoFilter(onDrop: any, onResidueWarn: any, absorbInstructed: any, requestText: any, onDropVerdict: any): {
    push(delta: any): string;
    flush(): string;
    dropped(): boolean;
    pending(): boolean;
    stats(): {
        inputChars: number;
        outputChars: number;
        dropped: boolean;
        dropCount: number;
    };
};
declare function stripOpenaiChatText(obj: any, drop: boolean | undefined, requestText: any): any;
declare function stripAnthropicText(obj: any, drop: boolean | undefined, requestText: any): any;
declare function stripResponsesText(obj: any, drop: boolean | undefined, requestText: any): any;
declare function createMarkerLineFilter(onDrop: any): {
    push(delta: any): string;
    flush(): string;
    dropped: () => boolean;
    pending: () => boolean;
    stats: () => {
        inputChars: number;
        outputChars: number;
        dropped: boolean;
        dropCount: number;
    };
};
declare function composeStreamFilters(a: any, b: any): {
    push: (delta: any) => any;
    flush: () => any;
    dropped: () => any;
    pending: () => any;
    stats: () => {
        inputChars: any;
        outputChars: any;
        dropped: any;
        dropCount: any;
    };
};
declare function createIdentityStreamFilter(): {
    push: (delta: any) => any;
    flush: () => string;
    dropped: () => boolean;
    pending: () => boolean;
    stats: () => {
        inputChars: number;
        outputChars: number;
        dropped: boolean;
        dropCount: number;
    };
};
declare var PANEL_BOX_FOOTER: string;
declare function wrapCacheReport(report: any): string;
declare function wrapRuleReport(report: any): string;
declare var APIG_RESIGN_HEADER: string;
declare var APIG_RESIGN_CREDENTIAL_HEADER: string;
declare var APIG_RESIGN_SCHEME: string;
declare var KNOWN_SIGNATURE_SCHEMES: {
    "sdk-hmac-sha256": {
        label: string;
        source: string;
        builtIn: boolean;
    };
    "aws4-hmac-sha256": {
        label: string;
        source: string;
    };
    "hmac-sha256": {
        label: string;
        source: string;
    };
    "x-ofm-signature": {
        label: string;
        source: string;
    };
};
declare function resignEnabled(route: any, scheme?: string): any;
declare function resignPassthroughEnabled(route: any, scheme?: string): any;
declare function signedRefusal(scheme: any, protocol: any): {
    status: number;
    contentType: string;
    body: string;
};
declare function inboundSignedScheme(headers: any): string | undefined;
declare function decodeApigCredential(encoded: any): {
    ak: string;
    sk: string;
    token: string;
} | undefined;
declare function encodeApigCredential(cred: any): string;
declare function resignApig(target: any, cred: any, method: any, urlStr: any, body: any, route: any, now: any): void;
declare function flushResignPending(): Promise<void>;
declare function recordSignedRefusal(scheme: any, url: any): void;
declare function clearSignedRefusal(scheme: any): void;
declare function readPendingRefusals(): {};
declare function hydrateResignPending(): Promise<void>;
declare function unresolvedRefusals(env?: NodeJS.ProcessEnv): {};
declare function responsesToCoreWithToolImages(body: any): {
    msgs: {
        id: any;
        role: string;
        contentType: string;
        text: any;
    }[];
    systemParts: any[];
    preamble: any[];
    customToolCallIds: Set<any>;
    layout: any[];
    droppedReasoning: number;
    stringInput: {
        original: any;
        coreId: any;
    };
} | {
    stringInput?: never;
    msgs: ({
        id: any;
        role: string;
        contentType: string;
        text: any;
        originalRole: any;
        rawResponsesItem: any;
    } | {
        originalRole?: never;
        rawResponsesItem?: never;
        id: any;
        role: string;
        contentType: string;
        text: any;
    } | {
        originalRole?: never;
        id: any;
        role: string;
        contentType: string;
        text: string;
        imagePart: boolean;
        rawResponsesItem: any;
        rawResponseImagePart: any;
        imageMediaType?: string;
        imageBase64?: string;
    } | {
        originalRole?: never;
        id: any;
        role: any;
        contentType: string;
        text: any;
        rawResponsesItem: any;
        imageMediaType?: string;
        imageBase64?: string;
    } | {
        originalRole?: never;
        id: any;
        role: string;
        contentType: string;
        toolCallId: any;
        text: any;
        toolName?: any;
        rawResponsesItem: any;
    })[];
    systemParts: any[];
    preamble: any[];
    customToolCallIds: Set<any>;
    layout: {
        original: any;
        coreId?: any;
        coreIds?: any[];
    }[];
    droppedReasoning: number;
    headRole?: any;
};
declare function mergeAdjacentConfigurationUpdates(items: any): any[];
declare function patchResponsesInputWithToolImages(projection: any, messages: any): string | any[];
declare function yieldToEventLoop(): Promise<any>;
declare function requestModelFromBody(body: any, cacheHost: any): any;
declare function throttle429ModelScope(status: any, requestModel: any, responseBody: any): any;
declare function releaseUpstreamThrottleProbe(probeToken: any): void;
declare function upstreamThrottleGate(url: any, headers: any, now: number | undefined, requestModel: any): {
    reject?: never;
    probeToken?: never;
} | {
    reject: {
        status: number;
        code: string;
        message: string;
        retryAfterSec: null;
        streak: any;
        maxConsecutive: number;
        nextAttemptAt: any;
        host: any;
        model?: any;
    } | {
        status: number;
        code: string;
        message: string;
        retryAfterSec: number;
        streak: any;
        maxConsecutive: number;
        nextAttemptAt: any;
        host: any;
        model?: any;
    };
    probeToken?: never;
} | {
    reject?: never;
    probeToken: symbol;
};
declare function upstreamThrottlePeekReject(url: any, headers: any, now: number | undefined, requestModel: any): {
    status: number;
    code: string;
    message: string;
    retryAfterSec: null;
    streak: any;
    maxConsecutive: number;
    nextAttemptAt: any;
    host: any;
    model?: any;
} | {
    status: number;
    code: string;
    message: string;
    retryAfterSec: number;
    streak: any;
    maxConsecutive: number;
    nextAttemptAt: any;
    host: any;
    model?: any;
} | undefined;
declare function noteUpstreamThrottle429(url: any, headers: any, retryAfterHeader: any, now: number | undefined, modelScope: any, probeToken: any): void;
declare function noteUpstreamThrottleResolved(url: any, headers: any, status: any, now: number | undefined, requestModel: any, probeToken: any): void;
declare function resolveImageBilling(mode: any, _upstreamUrl: any): "bytes" | "pixels";
declare function imageTokensInParsedBody(protocol: any, body: any, billing: string | undefined, configuredCap: any): number;
declare function imageTokensInRawBody(protocol: any, raw: any, billing: string | undefined, configuredCap: any): number;
declare function upstreamHost(url: any): any;
declare function countImagesInParsedBody(protocol: any, body: any): number;
declare function countImagesInRawBody(protocol: any, raw: any): number;
declare function bodyMightCarryImages(bodyText: any, protocol: any): boolean;
declare function buildIncomingImageIndex(parsed: any, protocol: any, state3: any, sessionId: any): Map<any, any>;
declare function refreshIncomingImageIndex(parsed: any, protocol: any, state3: any, sessionId: any, existing: any): any;
declare function pruneRetrieveImgExports(sessionId: any, ttlMs?: number): number;
declare function restoreExportDirName(sessionId: any): any;
declare function restoreExportDir(sessionId: any): string;
declare function storeEffectiveSearchPlanAware(session: any, on: any): void;
declare var SummaryCredentialStore: {
    new (path9?: string): {
        path: string;
        read(): any;
        resolve(reference: any, env?: NodeJS.ProcessEnv): any;
        configured(reference: any, env?: NodeJS.ProcessEnv): boolean;
        status(reference: any, env?: NodeJS.ProcessEnv): "configured" | "invalid_reference" | "invalid_value" | "missing" | "store_unreadable";
        set(name: any, key: any): void;
    };
};
declare function auditStartupSummaryCredentials(env?: NodeJS.ProcessEnv): any[];
declare function storeUnpromptedGate(session: any, stamp: any): void;
declare var DUMP_PLAINTEXT_BANNER: string;
declare function gcDumpDirIfConfigured(dir: any): void;
declare function gcDumpDirsAtBoot(): void;
declare function normalizeSseLineEndings(buf: any): any;
declare function finalizeSseLineEndings(buf: any): any;
declare function createSseFramer(): {
    push: (chunk: any) => Generator<string, void, unknown>;
    finish: () => Generator<string, void, unknown>;
};
declare function sseEventData(frame: any): string | null;
declare function replaceSseEventData(frame: any, data: any): string;
declare function isV1InternalRequest(urlPath: any, parsed: any): boolean;
declare function unwrapV1Internal(parsed: any): {
    inner: any;
    meta: {};
    model: any;
};
declare function wrapV1Internal(inner: any, meta: any): any;
declare function extractConversationId(inner: any): string | null | undefined;
declare function isV1BackgroundSideRequest(meta: any, inner: any): any;
declare function wrapV1ResponseJson(json: any): any;
declare function wrapV1SseFrame(frame: any): any;
declare function v1UnwrapStream(stream: any): any;
declare function blockOpsEnabled(config: any): boolean;
declare function effectiveBlockOpsConfig(session: any, fallback: any): any;
declare function storeEffectiveBlockOps(session: any, config: any): void;
declare function rulesEnabled(config: any): boolean;
declare function storeEffectiveRules(session: any, config: any): void;
declare function effectiveRulesEnabled(session: any, fallback: any): boolean;
declare function absorbEnabled(config: any): boolean;
declare function absorbToolName(config: any): any;
declare function effectiveAbsorbConfig(session: any, fallback: any): any;
declare function storeEffectiveAbsorb(session: any, config: any): void;
declare function isProxyToolFor(name: any, session: any, config: any): boolean;
declare function applyAbsorbView(messages: any, state3: any, config: any, tokenCount: any): any;
declare function noteSuccessfulForward(inp: any): void;
declare function keepaliveStatusFor(sessionId: any): {
    tierLabel: any;
    cadenceMs: any;
    pingCount: any;
    failStreak: any;
    armedAt: any;
    lastRealActivityAt: any;
    lastPingAt: any;
    lastHitAt: any;
} | undefined;
declare function recordUpstreamAlert(url: any, error: any, viaProxy: any, skipped: any): void;
declare function clearUpstreamAlertsForHost(url: any): void;
declare function getUpstreamAlerts(now?: number): any[];
declare function upstreamCircuitBlockReason(url: any, now?: number): string | undefined;
declare function upstreamCircuitLastFailureKind(url: any): any;
declare function upstreamCircuitSkippedProxy(url: any): {
    proxy: any;
    source: any;
} | undefined;
declare function noteCircuitFailFastLog(url: any, now?: number): boolean;
declare function upstreamCircuitRetryAfterSeconds(url: any, now?: number): number | undefined;
declare function recordUpstreamCircuitFailure(url: any, error: any, viaProxy: any, detail: any, skipped: any): void;
declare function recordUpstreamCircuitSuccess(url: any): void;
declare function getUpstreamHealthReport(now?: number): {
    upstreams: {
        host: any;
        port: number | null;
        kind: any;
        code?: any;
        hint?: any;
        count: any;
        firstSeen: number;
        lastSeen: number;
        circuit: {
            state: string;
            nextProbeInMs: number;
        } | null;
    }[];
};
declare function nudgeSuppressed(session: any): boolean;
declare function pluginLaneDegraded(session: any): boolean;
declare function pluginLaneRestore(session: any, headerPresent: any, log2: any): boolean;
declare function declaresMcpBiliToolsOnWire(parsed: any): boolean;
declare function countBiliToolUses(messages: any): number;
declare function evaluateSelfHealRound(session: any, inputs: any, log2: any): void;
declare function declaredToolEntries(parsed: any, protocol: any): any[];
declare function biliToolsDeclaredOnWire(parsed: any, protocol: any, named: any): boolean;
declare function outputBudgetField(parsed: any): string | null;
declare function readOutputBudget(parsed: any, field: any): number | undefined;
declare function writeOutputBudget(parsed: any, field: any, value: any): void;
declare function modelVisibleTools(tools: any): any;
declare function countLoadedToolTokens(body: any): number;
declare function countSystemAndToolsTokens(systemText: any, tools: any): any;
declare function projectThinkingMass(msgs: any, input: any): number;
declare function estimateWireOverhead(protocol: any, body: any): any;
declare function dshLedgerFloorTokens(metadata: any): number;
declare function emergencyNudgeForConfig(nudge: any, loopConfig: any): boolean;
declare function emergencyNudgeArmed(session: any, nudge: any, minCompressRange: any, tokenCount: any, growthStep: any, maxContextLimitPct: any): boolean;
declare function clampOutgoingOutput(rebuilt: any, field: any, ctx: any, sessionId: any, log2: any, onClamped: any): void;
declare function pckKeyAbated(egressUrl: any, fallbackOrigin: any, modelId: any): boolean;
declare function recordPckAblation(facts: any): void;
declare function pckAblations(): any[];
declare function bodyDumpEnabled2(): boolean;
declare function logDumpFailure(where: any, err: any): void;
declare function logUnrecognizedPath(log2: any, url: any): void;
declare function getUnrecognizedPathStats(): {
    total: number;
    paths: {};
};
declare function isModelDiscoveryPath(path9: any): any;
declare function isV1InternalControlPlanePath(path9: any): boolean;
declare function formatProtectedMass(mass: any): string | null;
declare function uncoveredAudit(input: any): {
    runs: {
        startRef: any;
        endRef: any;
        count: number;
        tokens: any;
    }[];
    mass: {
        hardTokens: any;
        hardCount: any;
        zoneTokens: any;
        zoneCount: any;
        topCarriers: any[];
    };
};
declare function stripRawStage(parsed: any, wire: any): {
    panels: number;
    statusBodies: number;
    statusBodyLines: number;
    markerLines: number;
    nudges: number;
    carriers: number;
    strippedMs: number;
};
declare function markerArtifactCount(c: any): any;
declare function logRawStripCounts(counts: any, log2: any, sessionId: any): void;
declare function joinResponsesSystemSections(sections: any): any;
declare function repairResponsesAssistantOrdering(folded: any, original: any): {
    messages: any[];
    slots: any[];
};
declare function separatorManifestAnchored(manifest: any, wire: any, body: any): boolean;
declare function collectSeparatorManifest(finalWire: any, slots: any, body: any): {
    text: string;
    claims: {
        id: any;
        index: number;
        carrier: any;
    }[];
    length: number;
    body: string;
} | undefined;
declare function reanchorSeparatorManifest(manifest: any, finalWire: any, finalBody: any, origin: any): {
    text: any;
    claims: {
        id: any;
        index: number;
        carrier: any;
    }[];
    length: number;
    body: string;
} | undefined;
declare function activeBlockCoveredIds(state3: any): Set<any> | undefined;
declare function maybeRunInvariantJudge(input: any): Set<any> | undefined;
declare function applyImageRescalePass(messages: any, ctx: any): Promise<any>;
declare function applyImageRescaleItems(items: any, ctx: any): Promise<any>;
declare function resetThreadTailTracking(session: any): void;
declare function rewriteInboundThreadContinue(parsed: any, session: any, log2: any, sessionId: any): void;
declare function isExternalSummaryBlock(block: any): any;
declare function applyConfiguredCompression(input: any, ctx: any, callId: any, signal: any): Promise<{
    text: any;
    outcome: any;
    blocksCreated: any;
    reason: any;
} | {
    reason?: never;
    text: any;
    outcome: any;
    blocksCreated: any;
}>;
declare function warnCacheCollapse(session: any, input: any, cached: any): void;
declare function dumpRejectedBody(status: any, sessionId: any, body: any): string | null;
declare function isStrictReasoningEcho(session: any, upstreamOrigin: any, model: any): boolean;
declare function modelIdOf(body: any): string | undefined;
declare function normalizeStrictEchoReasoning(messages: any, enabled: any, log2: any, sessionId: any): any;
declare function normalizeStrictEchoResponsesInput(input: any, enabled: any, log2: any, sessionId: any): any;
declare function appendTrailingUserText(protocol: any, body: any, text: any, model: any): string | null;
declare function makeContinuationRefetch(opts: any): () => Promise<any>;
declare function degenerateTurnWarning(o: any): string | null;
declare function endsWithDraftClose(text: any): boolean;
declare function endsWithAnnouncement(text: any): boolean;
declare function requestExpectsProseSummary(requestText: any): boolean;
declare var MAX_LOOP_ROUNDS: number;
declare function buildVisibilityMarker(toolName: any, result: any): string;
declare function executeProxyToolAsync(toolName: any, args: any, ctx: any, callId: any, rawArguments: any, signal: any): Promise<{
    text: any;
    outcome: string;
} | {
    text: any;
    outcome: any;
    blocksCreated: any;
    reason: any;
} | {
    reason?: never;
    text: any;
    outcome: any;
    blocksCreated: any;
}>;
declare function runCompressLoop(upstream: any, ctx: any, requestBody: any, requestOptions: any, adapter: any, systemPrompt: any, signal: any): AsyncGenerator<any, void, unknown>;
declare function hoistTrappedToolItems(items: any): any;
declare function normalizeResponsesMessageItems(input: any): number;
declare function sanitizeResponsesInputIds(input: any): void;
declare function dropWhitespaceResponsesMessages(input: any): number;
declare function createResponsesAdapter(textProtocol: any, projection: any, absorbName: any, notes: any): {
    buildRequest(coreMessages: any, systemPrompt: any, requestBody: any): any;
    parseStream(upstream: any, round: any): AsyncGenerator<{
        kind: string;
        level: string;
        message: string;
    } | {
        kind: string;
        delta: any;
        raw?: Buffer<ArrayBuffer>;
        chunk?: never;
        firstRoundOnly?: never;
    } | {
        kind: string;
        chunk: Buffer<ArrayBuffer>;
        firstRoundOnly: boolean;
    } | {
        kind: string;
        name: any;
        callId: any;
        arguments: any;
        passthrough?: never;
        inputTokens?: never;
        outputTokens?: never;
        cachedTokens?: never;
        thinking?: never;
        finishReason?: never;
        truncated?: never;
    } | {
        kind: string;
        name: any;
        callId: any;
        arguments: any;
        passthrough: boolean;
        inputTokens?: never;
        outputTokens?: never;
        cachedTokens?: never;
        thinking?: never;
        finishReason?: never;
        truncated?: never;
    } | {
        name?: never;
        callId?: never;
        arguments?: never;
        passthrough?: never;
        kind: string;
        inputTokens: any;
        outputTokens: any;
        cachedTokens: any;
        thinking?: never;
        finishReason?: never;
        truncated?: never;
    } | {
        name?: never;
        callId?: never;
        arguments?: never;
        passthrough?: never;
        inputTokens?: never;
        outputTokens?: never;
        cachedTokens?: never;
        kind: string;
        finishReason: string;
        thinking: boolean;
        truncated?: never;
    } | {
        name?: never;
        callId?: never;
        arguments?: never;
        passthrough?: never;
        inputTokens?: never;
        outputTokens?: never;
        cachedTokens?: never;
        thinking?: never;
        kind: string;
        finishReason: string;
        truncated?: never;
    } | {
        name?: never;
        callId?: never;
        arguments?: never;
        passthrough?: never;
        inputTokens?: never;
        outputTokens?: never;
        cachedTokens?: never;
        thinking?: never;
        kind: string;
        finishReason: string;
        truncated: boolean;
    }, void, unknown>;
    emitText(delta: any): Buffer<ArrayBuffer>;
    emitToolCall(call: any): Buffer<ArrayBuffer>;
    emitMarker(toolName: any, result: any): Buffer<ArrayBuffer>;
    emitCompletion(opts: any): any;
    emitError(message: any): Buffer<ArrayBuffer>;
    extractTextTriggers(text: any): {
        clean: any;
        calls: {
            name: string;
            callId: string;
            arguments: any;
        }[];
    };
};
declare function incomingCoreMessages(protocol: any, parsed: any): {
    id: any;
    role: string;
    contentType: string;
    text: any;
}[] | ({
    id: any;
    role: string;
    contentType: string;
    text: any;
    originalRole: any;
    rawResponsesItem: any;
} | {
    originalRole?: never;
    rawResponsesItem?: never;
    id: any;
    role: string;
    contentType: string;
    text: any;
} | {
    originalRole?: never;
    id: any;
    role: string;
    contentType: string;
    text: string;
    imagePart: boolean;
    rawResponsesItem: any;
    rawResponseImagePart: any;
    imageMediaType?: string;
    imageBase64?: string;
} | {
    originalRole?: never;
    id: any;
    role: any;
    contentType: string;
    text: any;
    rawResponsesItem: any;
    imageMediaType?: string;
    imageBase64?: string;
} | {
    originalRole?: never;
    id: any;
    role: string;
    contentType: string;
    toolCallId: any;
    text: any;
    toolName?: any;
    rawResponsesItem: any;
})[] | ({
    id: any;
    role: any;
    contentType: string;
    text: any;
    rawAnthropicBlock?: never;
} | {
    id: any;
    role: string;
    contentType: string;
    toolCallId: any;
    text: any;
    toolName?: any;
    toolIsError?: boolean;
    rawAnthropicBlock?: any;
} | {
    id: any;
    role: string;
    contentType: string;
    text: any;
    anthropicThinking: boolean;
    thinkingSignature?: any;
    rawAnthropicBlock?: never;
} | {
    imageMediaType: any;
    imageBase64: any;
    id: any;
    role: any;
    contentType: string;
    text: string;
    imagePart: boolean;
    rawAnthropicBlock: any;
} | {
    imageMediaType?: never;
    imageBase64?: never;
    id: any;
    role: any;
    contentType: string;
    text: string;
    imagePart: boolean;
    rawAnthropicBlock: any;
} | {
    id: any;
    role: any;
    contentType: string;
    text: string;
    rawAnthropicBlock: any;
} | {
    id: any;
    role: string;
    contentType: string;
    text: any;
    rawAnthropicMessage: any;
})[] | null;
declare function seedTimestampsFromParent(session: any, parent: any): number;
declare function maybeAdoptForkBlocks(args: any): Promise<void>;
declare function maybeAdoptResume(args: any): {
    adoptedActive: number;
    seededRefs: number;
};
declare function maybeAdoptDerivedFork(args: any): void;
declare function reconcileDerivedLineage(sessions: any, opts: any): Promise<number>;
declare function getAdvisoryState(): {};
declare function advisoryDeferring(): boolean;
declare function advisoryBlocksVersion(version: any): boolean;
declare function cannotResolveTarget(err: any): boolean;
declare function describeAdvisory(active: any, lastError: any): string;
declare function advisoryAwaitingFirstCheck(): boolean;
declare function startAdvisoryWatcher(opts: any): void;
declare function evaluateAdvisories(opts: any): Promise<{
    error: string;
    active?: never;
} | {
    error?: never;
    active?: never;
} | {
    error?: never;
    active: any;
}>;
declare function resolverWedgeRecord(host: any, resolvedOk: any, nowMs: any): void;
declare function getResolverWedgeState(nowMs: any): {
    tripped: boolean;
    sinceMs: number;
    elapsedMs: number;
    hosts: any[];
} | null;
declare function getUpdateVisibility(runningVersion: any): {
    runningVersion: any;
    diskVersion?: any;
    pendingRestart: any;
    span: any;
    critical: any;
    visible: any;
};
declare function describeUpdateReady(v: any): string;
declare function updateBannerPayload(v: any): {
    kind: string;
    version: any;
    summary: any;
    summaryZh?: any;
} | null;
declare function startReleaseNotesWatcher(opts: any): void;
declare var PCK_NOTICE_ID: string;
declare var WM_FASTPATH_INTRO_ID: string;
declare var IOT_INCOMPAT_NOTICE_ID: string;
declare var SQLITE_DEFAULT_NOTICE_ID: string;
declare function hydrateNoticeReceipts(): Promise<void>;
declare function dismissedUpgradeNotices(env?: NodeJS.ProcessEnv): Set<any>;
declare function dismissUpgradeNotice(id: any, env?: NodeJS.ProcessEnv): boolean;
declare function pckNoticeActive(routing: any, env?: NodeJS.ProcessEnv): boolean;
declare function recordNudgeObservation(sessionId: any, turn: any, tokenCount: any, limit: any, willInject: any, decidePending: boolean | undefined, surfaceOff: any): string | null;
declare function contextAnalysisView(sessionId: any, now?: number): {
    firstSeen: any;
    lastSeen: any;
    requests: any;
    init: any;
    injectTotal: any;
    injects: any;
    idleGates: any;
    harvests: any;
    compressCommits: any;
    compressedTotal: any;
    lastReadiness: any;
    verdict: any[];
    text: string;
} | null;
declare function excludeDeadRefRanges(ranges: any, deadRefs: any): any;
declare function attachSubagentSessions(messages: any, session: any): any;
declare function executeAnthropicProxyTool(toolName: any, args: any, ctx: any): {
    text: any;
    outcome: string;
} | {
    text: any;
    outcome: any;
    blocksCreated: any;
    reason: any;
} | {
    reason?: never;
    text: any;
    outcome: any;
    blocksCreated: any;
};
declare function breakerRescueGrant(session: any, modelWantsIt: any): any;
declare function withBreakerRescueSuffix(session: any, wireText: any): any;
declare function compressBreakerArmed(session: any): boolean;
declare function runJsonRewriteAsync(steps: any, execute: any): Promise<any>;
declare function rewriteJsonResponseAsync(body: any, ctx: any, signal: any): Promise<any>;
declare function filterDeadRanges(session: any, ranges: any): any;
declare function extractBillingAttributionBlock(system: any): {
    type: string;
    text: string;
} | undefined;
declare function estimateCoreMessages(messages: any): number;
declare function formatForwardFieldSizes(parsed: any): string | undefined;
declare function estimateRawBodyTokens(parsed: any): number;
declare function estimateRawBodyBreakdown(parsed: any): {
    total: number;
    messages: number | undefined;
    tools: number | undefined;
    system: number | undefined;
    other: number | undefined;
};
declare function estimateCoreMessagesUpper(messages: any): number;
declare function estimateCoreMessagesUpperBytes(messages: any): number;
declare function describeCoreTextDuplication(messages: any): string;
declare function extractSummaryFromSse(protocol: any, text: any): string;
declare function preflightCompress(deps: any, messages: any): Promise<{
    compressedRanges: number;
    savedTokens: number;
    payloadEstimate: any;
    rangesRemaining: number;
    fitsWindow: boolean;
    hadFoldableCandidates: boolean;
} | {
    compressedRanges: number;
    savedTokens: number;
    payloadEstimate: any;
    rangesRemaining: number;
    hadFoldableCandidates: boolean;
    fitsWindow: boolean;
    failure: {
        kind: string;
        deterministic: boolean;
        detail: string;
    };
}>;
declare var ROLLOUT_FEATURES: {
    pluginIncrementalTurns: {
        percent: number;
    };
    pluginFullResendWatermark: {
        percent: number;
    };
    wsDeltaContinuation: {
        percent: number;
    };
    anthropicThreadsReforge: {
        percent: number;
    };
    snapshotRender: {
        percent: number;
    };
    pluginLaneServerHistory: {
        percent: number;
    };
    pluginMsgIdIncremental: {
        percent: number;
    };
    pluginEnvelope: {
        percent: number;
    };
    pluginDeltaResend: {
        percent: number;
    };
    egressPlane: {
        percent: number;
    };
    identityChannelHarvest: {
        percent: number;
    };
    passDshExtensions: {
        percent: number;
    };
};
declare var BP_MAX: number;
declare function featureOverrideAbsent(feature: any, file: any): boolean;
declare function rolloutDecisions(id: any): {
    feature: any;
    enabled: any;
    source: any;
    bucket: number;
    percentBp: number;
    salt: any;
    base: any;
}[];
declare function hydrateRolloutIdentity(): Promise<void>;
declare function rolloutInstallId(): any;
declare function featureEnabled(feature: any): any;
declare function warnRolloutConfigProblems(): void;
declare var DSH_COMPACTION_SHAPE_MSGS: number;
declare function isDshCompactionCall(protocol: any, parsed: any): boolean;
declare var DSH_COMPACTION_MARKER_SNIFF: string;
declare var dshPassthroughGuardStats: {
    refusals: number;
};
declare function detectPassthroughDshCompactionCall(protocol: any, bodyBuffer: any, contentEncoding: any, decode: any): Promise<boolean>;
declare var DSH_LOCAL_COMPACTION_MIN_MISSING: number;
declare function carriesDshLocalCompactionSummary(msgs: any, knownIds: any): boolean;
declare var BILI_FINAL_FIELD: string;
declare function dshCompactionRefusal(protocol: any): {
    status: number;
    body: {
        [BILI_FINAL_FIELD]: boolean;
        type: string;
        error: {
            type: string;
            message: string;
            code?: never;
            retryable?: never;
        };
    };
} | {
    status: number;
    body: {
        [BILI_FINAL_FIELD]: boolean;
        type?: never;
        error: {
            [BILI_FINAL_FIELD]: boolean;
            type: string;
            code: string;
            message: string;
            retryable: boolean;
        };
    };
};
declare var DSH_REFUSAL_STORM_LOG_EVERY: number;
export { canonicalToolArgs, deriveCanonicalMessageId, ClusterCounter, extractSystem, buildSystem, anthropicToCore, insertBeforeTrailingSystemRun, healAnthropicSystemPositions, coreToAnthropic, conversationSignalAnthropic, openaiToCore, coreToOpenai, injectOpenaiSystem, conversationSignalOpenai, responsesToCore, coreToResponses, injectResponsesDeveloperMessage, conversationIdentityResponses, conversationSignalResponses, googleSystemText, googleToCore, normalizeGoogleUserPartOrder, coreToGoogle, conversationSignalGoogle, detectWireFormat, responsesToCoreWithToolImages, mergeAdjacentConfigurationUpdates, patchResponsesInputWithToolImages, repairResponsesAssistantOrdering, separatorManifestAnchored, collectSeparatorManifest, reanchorSeparatorManifest, recordNudgeObservation, contextAnalysisView, yieldToEventLoop, noteSuccessfulForward, keepaliveStatusFor, recordUpstreamAlert, clearUpstreamAlertsForHost, getUpstreamAlerts, upstreamCircuitBlockReason, upstreamCircuitLastFailureKind, upstreamCircuitSkippedProxy, noteCircuitFailFastLog, upstreamCircuitRetryAfterSeconds, recordUpstreamCircuitFailure, recordUpstreamCircuitSuccess, getUpstreamHealthReport, requestModelFromBody, throttle429ModelScope, releaseUpstreamThrottleProbe, upstreamThrottleGate, upstreamThrottlePeekReject, noteUpstreamThrottle429, noteUpstreamThrottleResolved, normalizeSseLineEndings, finalizeSseLineEndings, createSseFramer, sseEventData, replaceSseEventData, externalSummaryEnabled, conversationPromptSections, messageTimestampSections, externalSummaryMaxToolDurationMs, AUTO_FOLD_BACKOFF_MS, armAutoFoldBackoff, autoFoldFloor, externalQueueDroppedAll, autoFoldEngaged, growthFoldingArmed, withExternalSummaryTools, buildAcpTagsOnlyPrompt, BILI_ACP_TOOLS_ANTHROPIC, BILI_ACP_TOOLS_OPENAI, BILI_ACP_TOOLS_RESPONSES, BILI_ACP_TOOLS_GOOGLE, BILI_ACP_TOOLS_ANTHROPIC_NO_RANGE, BILI_ACP_TOOLS_OPENAI_NO_RANGE, BILI_ACP_TOOLS_RESPONSES_NO_RANGE, BILI_ACP_TOOLS_GOOGLE_NO_RANGE, BILI_ACP_READONLY_TOOLS_RESPONSES_NO_RANGE, BILI_ACP_READONLY_TOOLS_RESPONSES, CODE_MODE_OMNIBUS_TOOL_NAMES, withAcpNotes, withAcpNotesOpenAI, packOwnsDescription, withProjectAttribution, mcpBiliToolName, withMcpDialectNote, ptcNoteMode, absorbToolsFor, blockOpsTools, RULE_TOOL, RULE_TOOL_OPENAI, RULE_TOOL_RESPONSES, RULE_TOOL_GOOGLE, READ_ORIGINAL_IMAGE_TOOL_NAME, READ_ORIGINAL_IMAGE_TOOL, READ_ORIGINAL_IMAGE_TOOL_OPENAI, READ_ORIGINAL_IMAGE_TOOL_RESPONSES, READ_ORIGINAL_IMAGE_TOOL_GOOGLE, retrieveToolsFor, extractResponsesTextTriggers, withFirstSightDrain, withMarkerIntegrityNote, withSummaryBudgetNote, resolveImageBilling, imageTokensInParsedBody, imageTokensInRawBody, upstreamHost, countImagesInParsedBody, countImagesInRawBody, blockOpsEnabled, effectiveBlockOpsConfig, storeEffectiveBlockOps, rulesEnabled, storeEffectiveRules, effectiveRulesEnabled, absorbEnabled, absorbToolName, effectiveAbsorbConfig, storeEffectiveAbsorb, isProxyToolFor, applyAbsorbView, bodyMightCarryImages, buildIncomingImageIndex, refreshIncomingImageIndex, pruneRetrieveImgExports, restoreExportDirName, restoreExportDir, storeEffectiveSearchPlanAware, extractChainCarriers, stampOutbound, evaluateChain, ACP_NAME_ALT, mayStartMarkerLine, stripAcpTags, containsMarkerLineText, containsRenderTagText, containsEchoResidue, mayStartRenderTag, mayStartDegenerateRenderTag, containsToolCallXmlFragment, ABSORB_INSTRUCTION_MARKER, containsToolCallEmissionText, mayStartToolCallEmission, containsBiliInternalText, mayStartBiliInternal, isOrphanMarkupText, createBiliArtifactFilter, createTagEchoFilter, stripOpenaiChatText, stripAnthropicText, stripResponsesText, createMarkerLineFilter, composeStreamFilters, createIdentityStreamFilter, attachSubagentSessions, SummaryCredentialStore, auditStartupSummaryCredentials, isExternalSummaryBlock, applyConfiguredCompression, storeUnpromptedGate, formatProtectedMass, uncoveredAudit, executeAnthropicProxyTool, breakerRescueGrant, withBreakerRescueSuffix, compressBreakerArmed, runJsonRewriteAsync, rewriteJsonResponseAsync, DUMP_PLAINTEXT_BANNER, gcDumpDirIfConfigured, gcDumpDirsAtBoot, dumpRejectedBody, filterDeadRanges, isV1InternalRequest, unwrapV1Internal, wrapV1Internal, extractConversationId, isV1BackgroundSideRequest, wrapV1ResponseJson, wrapV1SseFrame, v1UnwrapStream, extractBillingAttributionBlock, estimateCoreMessages, formatForwardFieldSizes, estimateRawBodyTokens, estimateRawBodyBreakdown, estimateCoreMessagesUpper, estimateCoreMessagesUpperBytes, describeCoreTextDuplication, extractSummaryFromSse, preflightCompress, nudgeSuppressed, pluginLaneDegraded, pluginLaneRestore, declaresMcpBiliToolsOnWire, countBiliToolUses, evaluateSelfHealRound, declaredToolEntries, biliToolsDeclaredOnWire, outputBudgetField, readOutputBudget, writeOutputBudget, modelVisibleTools, countLoadedToolTokens, countSystemAndToolsTokens, projectThinkingMass, estimateWireOverhead, dshLedgerFloorTokens, emergencyNudgeForConfig, emergencyNudgeArmed, clampOutgoingOutput, pckKeyAbated, recordPckAblation, pckAblations, bodyDumpEnabled2 as bodyDumpEnabled, logDumpFailure, logUnrecognizedPath, getUnrecognizedPathStats, isModelDiscoveryPath, isV1InternalControlPlanePath, PANEL_BOX_FOOTER, wrapCacheReport, wrapRuleReport, stripRawStage, markerArtifactCount, logRawStripCounts, joinResponsesSystemSections, activeBlockCoveredIds, maybeRunInvariantJudge, applyImageRescalePass, applyImageRescaleItems, resetThreadTailTracking, rewriteInboundThreadContinue, warnCacheCollapse, isStrictReasoningEcho, modelIdOf, normalizeStrictEchoReasoning, normalizeStrictEchoResponsesInput, appendTrailingUserText, makeContinuationRefetch, degenerateTurnWarning, endsWithDraftClose, endsWithAnnouncement, requestExpectsProseSummary, MAX_LOOP_ROUNDS, buildVisibilityMarker, executeProxyToolAsync, runCompressLoop, hoistTrappedToolItems, normalizeResponsesMessageItems, sanitizeResponsesInputIds, dropWhitespaceResponsesMessages, createResponsesAdapter, incomingCoreMessages, seedTimestampsFromParent, maybeAdoptForkBlocks, maybeAdoptResume, maybeAdoptDerivedFork, reconcileDerivedLineage, getAdvisoryState, advisoryDeferring, advisoryBlocksVersion, cannotResolveTarget, describeAdvisory, advisoryAwaitingFirstCheck, startAdvisoryWatcher, evaluateAdvisories, resolverWedgeRecord, getResolverWedgeState, getUpdateVisibility, describeUpdateReady, updateBannerPayload, startReleaseNotesWatcher, PCK_NOTICE_ID, WM_FASTPATH_INTRO_ID, IOT_INCOMPAT_NOTICE_ID, SQLITE_DEFAULT_NOTICE_ID, hydrateNoticeReceipts, dismissedUpgradeNotices, dismissUpgradeNotice, pckNoticeActive, excludeDeadRefRanges, ROLLOUT_FEATURES, BP_MAX, featureOverrideAbsent, rolloutDecisions, hydrateRolloutIdentity, rolloutInstallId, featureEnabled, warnRolloutConfigProblems, DSH_COMPACTION_SHAPE_MSGS, isDshCompactionCall, DSH_COMPACTION_MARKER_SNIFF, dshPassthroughGuardStats, detectPassthroughDshCompactionCall, DSH_LOCAL_COMPACTION_MIN_MISSING, carriesDshLocalCompactionSummary, dshCompactionRefusal, DSH_REFUSAL_STORM_LOG_EVERY, APIG_RESIGN_HEADER, APIG_RESIGN_CREDENTIAL_HEADER, APIG_RESIGN_SCHEME, KNOWN_SIGNATURE_SCHEMES, resignEnabled, resignPassthroughEnabled, signedRefusal, inboundSignedScheme, decodeApigCredential, encodeApigCredential, resignApig, flushResignPending, recordSignedRefusal, clearSignedRefusal, readPendingRefusals, hydrateResignPending, unresolvedRefusals };
//# sourceMappingURL=bili-74GWUQYD.d.ts.map