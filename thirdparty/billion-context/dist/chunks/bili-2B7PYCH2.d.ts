declare function parseToolOutcome(value: any): any;
declare function parseBlocksCreated(value: any): number | undefined;
declare function partialOutcomeNote(blocksCreated: any): string;
declare function toolOk(text: any): {
    text: any;
    outcome: string;
};
declare function toolFail(text: any): {
    text: any;
    outcome: string;
};
declare function compressResult(text: any, outcome: any, blocksCreated: any, reason: any): {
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
export { parseToolOutcome, parseBlocksCreated, partialOutcomeNote, toolOk, toolFail, compressResult };
//# sourceMappingURL=bili-2B7PYCH2.d.ts.map