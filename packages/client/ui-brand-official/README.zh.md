---
description: "官方 profile 的 YuzakiAgent 侧栏品牌。"
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-brand-official

[English](README.md) | 中文

## 概述

此兼容包为 `official` 客户端构建注册侧栏品牌填充。侧栏本身现在在所有 profile 中显示固定的 YuzakiAgent，并不渲染这些 Slot。本包不提供首页背景或鲸鱼动画。

## 目录

- [使用本包](#use-this-package)
- [理解实现](#understand-the-implementation)
- [进一步探索](#further-exploration)
- [模型体验](#model-experience)
- [已知限制与延期工作](#known-limitations-and-deferred-work)
- [开发备注](#dev-note)

-----

<a id="use-this-package"></a>
## 使用本包

随产品提供的 Web 与 Desktop 组合已挂载本插件。侧栏品牌不需要额外安装或启用。

### 选择 profile

`DSH_CLIENT_BUILD_PROFILE=official` 会保留此兼容包。侧栏现在在所有 profile 中自行显示固定的 `YuzakiAgent`，不再渲染品牌 Slot 或回退鱼形图标。空白会话首屏没有鱼形标志、图形或背景动画。两种 profile 下本包都不贡献可见图层。

### 侧栏品牌

侧栏以纯文本显示 `YuzakiAgent`，不为独立的品牌图标 Slot 提供图形。本包不接受配置，也没有插件页面开关。

### 替换品牌

侧栏品牌名称由 `ui-sidebar` 固定，没有替换 Slot 或配置项。移除本包只会移除其不产生可见内容的兼容注册。

-----

<a id="understand-the-implementation"></a>
## 理解实现

<details>
<summary>实现细节——点击展开</summary>

在 official profile 中，两个兼容填充仍作为一组声明感知的注册安装到 `sidebar.brand.mark` 与 `sidebar.brand.name`。嵌套的 `ctx.slots.inject()` 等待声明，声明消失时两者在 HMR 中一并撤回。当前侧栏不渲染这两个 Slot。浏览器半部是 [`src/client/index.ts`](src/client/index.ts)；node 半部是空的 Loader 席位。插件只注入 `slots`。浏览器标题是构建环境的事（`DSH_CLIENT_TITLE`），不在 Slot 系统之内。

</details>

-----

<a id="further-exploration"></a>
## 进一步探索

阅读以下页面了解渲染周边界面的外壳与首屏。

- [ui-sidebar](../ui-sidebar/README.zh.md)——声明 `sidebar.brand.mark` 与 `sidebar.brand.name` 并渲染其回退。
- [ui-conversation](../ui-conversation/README.zh.md)——拥有空白首页的问候、随机问题和首屏鱼。
- [Web 客户端架构](../../../docs/subsystems/web-client.zh.md)——浏览器插件行如何加载并注册 Slot。

-----

<a id="model-experience"></a>
## 模型体验

无，因为本包只贡献浏览器呈现；这里没有任何内容进入模型请求。

#### KV Cache 影响

无；本包既不组装也不发送提供方请求。

## 已知限制与延期工作

<a id="known-limitations-and-deferred-work"></a>

这些约束描述品牌的供给方式。

- **仅限官方 profile**——其他构建保留外壳品牌。
- **不提供首页图形**——本包不注册 `conversation.hero.frame` 层。
- **浏览器标题独立**——`DSH_CLIENT_TITLE` 在构建时选择标题文本，而非通过 UI Slot。

<a id="dev-note"></a>
### 开发备注

<details>
<summary>维护者的工作上下文——点击展开</summary>

无。

</details>
