---
description: "YuzakiAgent 侧边栏外壳：固定品牌、可折叠导航、工作区与设置席位，以及安静滚动条。"
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-sidebar

[English](README.md) | 中文

桌面端和 Web 交互遵循[产品采集策略](../product-analytics/README.zh.md)。

## 概述

侧边栏是 YuzakiAgent 的紧凑导航外壳。顶行在折叠控件旁以纯文本显示固定名称，没有新建会话行、全局面板列表或更多菜单。下方工作区席位包含项目会话浏览器及其加号，加号会启动无需工作区的独立会话。设置固定在底部，展开的侧边栏可折叠为 56px 宽的图标栏。

## 使用本包

### 品牌与导航

`YuzakiAgent` 固定显示在侧边栏中，不是按钮。折叠控件保留本地化提示与快捷键。侧边栏渲染 `sidebar.workspaces`、`sidebar.settings` 与可选的 `sidebar.footer.action` 填充，折叠轨道保留 `sidebar.toggle.badge`。旧 `sidebar.panellist`、`sidebar.panellist.actions`、`sidebar.panellist.trailing` 和 `sidebar.session.action` 列表中的注册项不产生可见控件。项目行上限定范围内可用的新建会话按钮属于 ui-workspace，行为保持不变。

### 折叠行为

展开导航使用框架列宽，折叠动画期间内容淡出，收起的轨道以提示气泡说明图标。减少动态效果模式会关闭过渡。低于 768px 且没有原生 Windows 标题栏时，展开侧边栏是带焦点约束的抽屉，按 Escape 或点按遮罩会关闭并恢复触发前的焦点。列宽几何由[布局](../ui-layout/README.zh.md)持有。

### macOS 桌面

在 `darwin` 平台标记下，展开列顶部有 52px 拖拽条，承载隐藏式交通灯按钮与折叠控件。品牌行在所有平台都不是快捷入口。注册到 `shell.leading` 的窗口控件仍由布局组合持有。

### 滚动条

工作区区域是纵向滚动容器，空闲时隐藏滚动条。指针位于侧边栏内时显示，移出后淡出，显示滚动条不会导致会话行重排。本地滚动交接把滚轮与触控板手势限制在导航区域，并保留原生触摸滚动。项目图标、排序、搜索、行操作和独立会话见 [ui-workspace](../ui-workspace/README.zh.md)。

## 理解实现

`SidebarRoot` 通过 Slot 运行时接收布局共享状态、共享会话与工作区 Hook，以及注入的折叠、面板和置顶回调。[`src/client/index.ts`](src/client/index.ts) 的 `apply` 提供这些回调并安装本地化消息。侧边栏不贡献任何面向模型的内容；包导出仅包含插件主体与接口类型。

## 进一步探索

- [ui-workspace](../ui-workspace/README.zh.md)——渲染到 `sidebar.workspaces` 的工作区浏览器。
- [ui-settings](../ui-settings/README.zh.md)——`sidebar.settings` 背后的设置领域。
- [ui-layout](../ui-layout/README.zh.md)——列与轨道状态的所有权。
- [Web Client Slots](../../../docs/subsystems/slots.zh.md)——Slot 组合模型。

## 模型体验

无。此浏览器界面不贡献工具、提示词或模型请求，不影响 KV 缓存。

## 已知限制与延期工作

- 工作区和会话行行为属于 ui-workspace。
- 触摸滚动由浏览器原生处理，到达嵌套滚动容器末端即停止。
- 旧的全局面板与侧栏新建会话扩展 Slot 已停用；注册项不再创建可见控件。
