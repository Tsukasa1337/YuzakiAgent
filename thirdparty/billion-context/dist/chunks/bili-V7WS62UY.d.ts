import "./bili-NVEUXNSF.js";
declare var MysqlBackend: {
    new (dsnOrOpts: any, driver: any): {
        pool: any;
        init(): Promise<void>;
        migrateV8Identities(): Promise<void>;
        close(): Promise<void>;
        tx(fn: any): Promise<any>;
        putContent(c: any, content: any, precomputedHash: any): Promise<any>;
        releaseContent(c: any, hash: any): Promise<void>;
        getContent(c: any, hash: any): Promise<string | null>;
        ingestSession(input: any, delta: any, opts: any): Promise<any>;
        ingestSessionOn(input: any, delta: any, opts: any, connection: any): Promise<any>;
        hasLaneExtOn(c: any, sessionId: any): Promise<boolean>;
        remapPlanToAbsoluteOn(c: any, input: any): Promise<{
            messages: any;
            watermark: any;
        }>;
        probeIngestBoundaryOn(c: any, sessionId: any, seq: any): Promise<{
            msgId: string;
            contentHash: string;
            maxSeq: number;
        } | null>;
        sessionCounters(sessionId: any): Promise<{
            requests: any;
            nextBlockId: number;
        } | null>;
        sessionUpdatedAt(sessionId: any): Promise<number | null>;
        ingestWatermark(sessionId: any): Promise<{
            seq: number;
            tailSeqs: any[];
        } | null>;
        tailSeqs(sessionId: any): Promise<any>;
        probeIngestBoundary(sessionId: any, seq: any): Promise<{
            msgId: string;
            contentHash: string;
            maxSeq: number;
        } | null>;
        clearIngestWatermark(sessionId: any): Promise<void>;
        ingestTouchedThisProcess: Set<any>;
        primeIngestTrust(sessionId: any): Promise<void>;
        reapBlocks(sessionId: any, reapedIds: any, orphanContents: any): Promise<void>;
        applyOrphanBlocksOn(c: any, sessionId: any, incomingJson: any): Promise<void>;
        getOrphanViews(sessionId: any): Promise<{} | null>;
        getOrphanViewsOn(conn: any, sessionId: any): Promise<{} | null>;
        applyStateFieldsOn(c: any, sessionId: any, fields: any): Promise<void>;
        getStateFieldsOn(c: any, sessionId: any): Promise<{} | null>;
        getStateFields(sessionId: any): Promise<{} | null>;
        deleteSession(sessionId: any): Promise<void>;
        listSessionIds(): Promise<any>;
        lookupConversation(namespace: any, conversationId: any): Promise<string | null>;
        listConversationBindings(namespace: any): Promise<any>;
        liveRowCount(sessionId: any): Promise<number>;
        lastLiveSeq(sessionId: any): Promise<number | null>;
        seqByRaw(sessionId: any): Promise<Map<any, any>>;
        cloneSessionRows(parentId: any, childId: any, throughSeq: any, initial: any): Promise<boolean>;
        getSessionRow(sessionId: any): Promise<{
            sessionId: string;
            parentSessionId: string | null;
            forkPointSeq: number | null;
            forkEgressWatermark: number | null;
            protocol: string | null;
            label: string | null;
            title: string | null;
            hostTitle: string | null;
            namespace: any;
            origin: string | null;
            status: string;
            createdAt: number;
            updatedAt: number;
            nextBlockId: number;
            nextRunId: number;
            metaJson: string;
            statsJson: string;
            metadataJson: string;
            kstateJson: string;
            tailJson: string;
            ccrJson: string | null;
            lastIngestedSeq: number | null;
            orphansJson: string | null;
        } | null>;
        readSnapshot(read: any): Promise<any>;
        getSessionRowOn(conn: any, sessionId: any): Promise<{
            sessionId: string;
            parentSessionId: string | null;
            forkPointSeq: number | null;
            forkEgressWatermark: number | null;
            protocol: string | null;
            label: string | null;
            title: string | null;
            hostTitle: string | null;
            namespace: any;
            origin: string | null;
            status: string;
            createdAt: number;
            updatedAt: number;
            nextBlockId: number;
            nextRunId: number;
            metaJson: string;
            statsJson: string;
            metadataJson: string;
            kstateJson: string;
            tailJson: string;
            ccrJson: string | null;
            lastIngestedSeq: number | null;
            orphansJson: string | null;
        } | null>;
        getMessages(sessionId: any, opts: any): Promise<{
            seq: number;
            msgId: string;
            ref: string | null;
            refNum: number | null;
            role: string;
            kind: string;
            contentHash: string;
            retiredAt: number | null;
            ts: number | null;
            content: any;
        }[]>;
        getMessagesOn(conn: any, sessionId: any, opts: any): Promise<{
            seq: number;
            msgId: string;
            ref: string | null;
            refNum: number | null;
            role: string;
            kind: string;
            contentHash: string;
            retiredAt: number | null;
            ts: number | null;
            content: any;
        }[]>;
        hydrateMediaAsync(content: any, conn: any): Promise<any>;
        getBlocks(sessionId: any, opts: any): Promise<{
            blockId: string;
            ord: number;
            startSeq: number;
            endSeq: number;
            startRef: number | null;
            endRef: number | null;
            tier: number;
            summaryHash: string;
            oneHash: string | null;
            summary: any;
            one: string | null;
            supersedesBlockId: string | null;
            active: boolean;
            createdAt: number;
            coveredHash: string;
            payloadJson: string;
        }[]>;
        getBlocksOn(conn: any, sessionId: any, opts: any): Promise<{
            blockId: string;
            ord: number;
            startSeq: number;
            endSeq: number;
            startRef: number | null;
            endRef: number | null;
            tier: number;
            summaryHash: string;
            oneHash: string | null;
            summary: any;
            one: string | null;
            supersedesBlockId: string | null;
            active: boolean;
            createdAt: number;
            coveredHash: string;
            payloadJson: string;
        }[]>;
        getDeadRefs(sessionId: any): Promise<any>;
        getDeadRefsOn(conn: any, sessionId: any): Promise<any>;
        getRefs(sessionId: any): Promise<any>;
        getRefsOn(conn: any, sessionId: any): Promise<any>;
        getCcr(sessionId: any): Promise<any>;
        getCcrEntries(sessionId: any): Promise<{
            ord: number;
            key: string;
            content: string;
            contentHash: string;
            origContent: string | null;
            origHash: string | null;
        }[]>;
        getCcrEntriesOn(conn: any, sessionId: any): Promise<{
            ord: number;
            key: string;
            content: string;
            contentHash: string;
            origContent: string | null;
            origHash: string | null;
        }[]>;
        archiveSession(sessionId: any, opts: any): Promise<{
            ok: boolean;
            reason: string;
            exportPath?: never;
            contentRowsDeleted?: never;
        } | {
            reason?: never;
            ok: boolean;
            exportPath: string;
            contentRowsDeleted?: never;
        } | {
            reason?: never;
            ok: boolean;
            exportPath: string;
            contentRowsDeleted: number;
        }>;
        restoreArchived(sessionId: any, opts: any): Promise<{
            ok: boolean;
            reason: string;
        } | {
            reason?: never;
            ok: boolean;
        }>;
        gc(opts: any): Promise<{
            archived: number;
            contentRowsDeleted: number;
        }>;
        collectZeroRefContent(batchSize: any): Promise<number>;
        collectZeroRefIn(c: any, hashes: any): Promise<number>;
        contentRefCountOfBody(needle: any): Promise<number>;
        mediaRefCount(bytes: any): Promise<number>;
        insertCheckpoint(cp: any): Promise<void>;
        listCheckpoints(sessionId: any): Promise<any>;
        getCheckpoint(cpId: any): Promise<{
            cp_id: string;
            session_id: string;
            seq_at: number;
            block_set_hash: string;
            kind: string;
            created_at: number;
            pinned: number;
            label: string | null;
        } | undefined>;
        checkpointState(cpId: any): Promise<{
            stateJson: string;
            byteLen: number;
        }>;
        deleteCheckpoint(cpId: any): Promise<any>;
        setSessionExt(sessionId: any, key: any, value: any): Promise<void>;
        getSessionExt(sessionId: any, key: any): Promise<any>;
        listSessionExt(sessionId: any): Promise<any>;
        deleteSessionExt(sessionId: any, key: any): Promise<any>;
        setKv(namespace: any, key: any, value: any): Promise<void>;
        getKv(namespace: any, key: any): Promise<any>;
        listKv(namespace: any, keyPrefix: any): Promise<any>;
        deleteKv(namespace: any, key: any): Promise<any>;
        sessionSummaries(): Promise<any>;
        webSummaryRows(): Promise<any>;
        verifyProjections(sessionId: any): Promise<{
            ok: boolean;
            error: string;
        } | {
            ok: boolean;
            checks: number;
        }>;
        counts(): Promise<{}>;
        contentDedupReport(): Promise<{
            rows: number;
            bytesTotal: number;
            refcounted: number;
        }>;
    };
    ARCHIVE_LOG_NAME: string;
};
export { MysqlBackend };
//# sourceMappingURL=bili-V7WS62UY.d.ts.map