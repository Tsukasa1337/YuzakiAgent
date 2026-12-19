/** 惰性取宿主 `agents` 服务：未挂载或宿主版本不带该服务时按 undefined 降级，不抛。 */
export const agentsOf = (ctx) => {
    try {
        return ctx.get('agents');
    }
    catch {
        return undefined;
    }
};
/** 会话当前有效工作目录（宿主 `workingDirectory` 投影）；服务或会话缺失时返回 undefined。 */
export const workingDirectoryOf = (ctx, agent) => {
    const session = agent?.session;
    if (session === undefined)
        return undefined;
    try {
        const directory = ctx.get?.('workingDirectory')?.get?.(session);
        if (directory === undefined || directory === '')
            return undefined;
        return directory;
    }
    catch {
        return undefined;
    }
};
/** 品牌化字符串 id 在运行时就是普通字符串；模型或本插件自造的 id 在这里收口成宿主类型（有效性仍由宿主校验）。 */
export const brandId = (value) => value;
