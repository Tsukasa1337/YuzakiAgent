declare var EnvelopeClientState: {
    new (ackCap?: number): {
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
};
export { EnvelopeClientState };
//# sourceMappingURL=bili-YGR223S6.d.ts.map