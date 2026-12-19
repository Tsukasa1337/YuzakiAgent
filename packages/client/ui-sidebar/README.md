---
description: "YuzakiAgent sidebar shell: fixed brand, collapsible navigation, workspace and settings seats, and quiet scrollbars."
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-sidebar

English | [中文](README.zh.md)

Desktop and Web interactions follow the [product analytics policy](../product-analytics/README.md).

## Summary

The sidebar is a compact navigation shell for YuzakiAgent. Its top row shows the fixed name as plain text beside the collapse control; it has no new-session row, global panel list, or More menu. The workspace seat below contains the project session browser and its plus button, which starts an independent conversation outside a workspace. Settings stays pinned at the bottom, and the expanded sidebar can collapse to a 56px icon rail.

## Use this package

### Brand and navigation

`YuzakiAgent` is fixed in the sidebar and is not a button. The collapse control keeps its localized tooltip and shortcut. The sidebar renders `sidebar.workspaces`, `sidebar.settings`, and optional `sidebar.footer.action` occupants; the collapse rail retains `sidebar.toggle.badge`. Registrations in the legacy `sidebar.panellist`, `sidebar.panellist.actions`, `sidebar.panellist.trailing`, and `sidebar.session.action` lists have no visible effect. Scoped new-session buttons on Workspace rows belong to ui-workspace and are unchanged.

### Collapse behavior

Expanded navigation uses the frame column width; during a live collapse its content fades out, and the collapsed rail shows controls with tooltips. Reduced-motion mode disables the transitions. Below 768px without a native Windows caption, the expanded sidebar is a focus-trapped drawer that closes on Escape or mask press and restores its invoking focus. The [layout](../ui-layout/README.md) owns the column geometry.

### macOS desktop

Under the `darwin` platform marker the expanded column opens with a 52px drag strip for hidden inset traffic lights and the collapse toggle. The brand row is not a shortcut on any platform. Window chrome controls registered in `shell.leading` remain owned by the layout composition.

### Scrollbars

The workspace region is the vertical scroller and hides its idle scrollbar. Scrollbars appear while the pointer is inside the sidebar and fade after it leaves; revealing a scrollbar does not reflow session rows. The local scroll handoff keeps wheel and trackpad gestures within the navigation and preserves native touch scrolling. See [ui-workspace](../ui-workspace/README.md) for project icons, sorting, search, row actions, and independent conversations.

## Understand the implementation

`SidebarRoot` receives the layout share, the shared sessions and workspaces hooks, and injected collapse, panel, and pin callbacks through the slot runtime. `apply` in [`src/client/index.ts`](src/client/index.ts) supplies those callbacks and installs locale messages. The sidebar contributes no model-facing content; its package exports are the plugin body and contract types.

## Further Exploration

- [ui-workspace](../ui-workspace/README.md) — the workspace browser rendered into `sidebar.workspaces`.
- [ui-settings](../ui-settings/README.md) — the settings domain behind `sidebar.settings`.
- [ui-layout](../ui-layout/README.md) — column and rail ownership.
- [Web Client Slots](../../../docs/subsystems/slots.md) — slot composition.

## Model Experience

None. This browser UI contributes no tools, prompt text, or model requests; it has no KV-cache effect.

## Known Limitations and Deferred Work

- Workspace and Session row behavior belongs to ui-workspace.
- Touch scrolling stays native and stops at the end of the nested scroller.
- The legacy global panel and sidebar new-session extension slots are retired; registrants do not create visible controls.
