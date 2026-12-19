---
description: "记录持久化类型更改及其兼容性确认。"
kind: persistence-change
---

# 2026-12-19-todo-turn-end-reminder

[English](2026-12-19-todo-turn-end-reminder.md) | 中文

## 概述

为 todo-reminder 消息增加可选的 beforeTurnEnd 标记，使待办插件在回放和检查点恢复后仍保持每轮最多一次收尾核对。

## 目录

- [声明](#declaration)
- [兼容性](#compatibility)
- [验证](#verification)
- [开发备注](#dev-note)

<a id="declaration"></a>
## 声明

```yaml persistence-change
schemaVersion: 1
id: 2026-12-19-todo-turn-end-reminder
baseline: false
changes:
  - root: "event:agent/inbox/spliced"
    previous: "2026-11-25-latest-reminder-source"
    after: "0dc8c765d5bb69d54d1cab8253a150b838076f4d971e270a6b1be8f0e998ed82"
    decision: same-version
  - root: "event:developer/message"
    previous: "2026-11-25-latest-reminder-source"
    after: "ff79ac8cc19aa72cd38027650c19e66b8e39679b50e08ad797245535408a6ff8"
    decision: same-version
  - root: "event:session/title-llm-request"
    previous: "2026-11-25-latest-reminder-source"
    after: "7fab8b29d6e5fc138a59a42654c0ea65cb0b4f8f2c07b3bea9dc57a206a10f76"
    decision: same-version
  - root: "event:user/message"
    previous: "2026-11-25-latest-reminder-source"
    after: "1dce7dae4563ca41a02a77e93da621089414a819356f61719be111e7e94c8e25"
    decision: same-version
```

<a id="compatibility"></a>
## 兼容性

保持 Session 版本不变。已有 todo-reminder 记录没有该字段，仍按周期提醒处理。旧读取器保留已记录的消息并可忽略该可选标记，消息文本仍可重建，标记不赋予工具权限也不表示任务完成。新读取器仅识别 true。仅供宿主使用的 todoReminder 投影升级到状态版本 2，对不兼容的检查点重新折叠日志。

<a id="verification"></a>
## 验证

待办提醒与 Loader 定向测试通过，覆盖最终状态发布、每轮一次提醒、阻塞任务、取消、禁用配置和非布尔配置拒绝。提醒投影测试对比检查点加后缀恢复与完整回放，并验证版本 1 检查点重新折叠。

<a id="dev-note"></a>
## 开发备注

无。
