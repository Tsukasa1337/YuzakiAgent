---
description: "Records a persistence type transition and its compatibility acknowledgement."
kind: persistence-change
---

# 2026-12-19-todo-turn-end-reminder

English | [中文](2026-12-19-todo-turn-end-reminder.zh.md)

## Summary

Adds optional beforeTurnEnd attribution to todo-reminder messages so the todo plugin can retain its once-per-turn reconciliation limit across replay and checkpoint recovery.

## Table of Contents

- [Declaration](#declaration)
- [Compatibility](#compatibility)
- [Verification](#verification)
- [Dev Note](#dev-note)

<a id="declaration"></a>
## Declaration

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
## Compatibility

Same Session version. Existing todo-reminder records omit the field and remain periodic reminders. Older readers retain the recorded message and can ignore this optional attribution; its text is still reconstructable, and it grants no tool authority or task completion. New readers recognize only true. The host-only todoReminder projection advances to state version 2 and refolds incompatible checkpoints.

<a id="verification"></a>
## Verification

The focused todo reminder and Loader suites passed, including final status publication, one reminder per turn, blocked tasks, cancellation, disabled configuration, and rejection of a non-boolean policy. The reminder projection test compares checkpoint plus suffix recovery with full replay and refolds a version-1 checkpoint.

<a id="dev-note"></a>
## Dev Note

None.
