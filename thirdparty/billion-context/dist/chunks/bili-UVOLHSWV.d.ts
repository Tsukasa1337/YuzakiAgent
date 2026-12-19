declare var DecompressedTooLargeError: {
    new (limit: any): {
        limit: any;
        name: string;
        message: string;
        stack?: string;
        cause?: unknown;
    };
    captureStackTrace(targetObject: object, constructorOpt?: Function): void;
    prepareStackTrace(err: Error, stackTraces: NodeJS.CallSite[]): any;
    stackTraceLimit: number;
};
declare var IngestBodyTooLargeError: {
    new (limit: any, bytes: any): {
        cause?: unknown;
        limit: any;
        bytes: any;
        name: string;
        message: string;
        stack?: string;
    };
    captureStackTrace(targetObject: object, constructorOpt?: Function): void;
    prepareStackTrace(err: Error, stackTraces: NodeJS.CallSite[]): any;
    stackTraceLimit: number;
};
declare function decodeRequestBody(contentEncoding: any, input: any, maxOutputBytes: any, options: any): Promise<{
    body: any;
    decoded: boolean;
}>;
export { DecompressedTooLargeError, IngestBodyTooLargeError, decodeRequestBody };
//# sourceMappingURL=bili-UVOLHSWV.d.ts.map