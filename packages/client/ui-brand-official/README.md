---
description: "Official-profile YuzakiAgent sidebar branding."
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-brand-official

English | [中文](README.zh.md)

## Summary

This compatibility package registers sidebar brand occupants for an `official` client build. The sidebar itself now renders the fixed YuzakiAgent name in every profile and does not render those slots. The package contributes no home-page background or whale animation.

## Table of Contents

- [Use this package](#use-this-package)
- [Understand the implementation](#understand-the-implementation)
- [Further Exploration](#further-exploration)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)
- [Dev Note](#dev-note)

-----

<a id="use-this-package"></a>
## Use this package

The shipped Web and Desktop compositions already mount this plugin. Sidebar branding needs no extra installation or enablement.

### Choosing the profile

`DSH_CLIENT_BUILD_PROFILE=official` keeps this compatibility package active. The sidebar now renders the fixed `YuzakiAgent` name itself in every profile and no longer renders the brand slots or a fallback fish mark. The blank conversation hero has no fish, mark art, or background motion. This package contributes no visible layer in either profile.

### Sidebar brand

The sidebar displays `YuzakiAgent` as plain text and supplies no artwork for the separate brand-mark slot. The package takes no configuration and has no Plugins-page toggle.

### Replacing the brand

The sidebar brand name is fixed by `ui-sidebar`; it has no replacement slot or configuration. Removing this package removes only its inert compatibility registrations.

-----

<a id="understand-the-implementation"></a>
## Understand the implementation

<details>
<summary>Implementation internals — click to expand</summary>

In the official profile the two compatibility occupants still install as one declaration-aware registration set for `sidebar.brand.mark` and `sidebar.brand.name`. Nested `ctx.slots.inject()` calls wait for those declarations, and withdrawal removes both occupants during HMR. The current sidebar renders neither slot. The browser half is [`src/client/index.ts`](src/client/index.ts); the node half is an empty Loader seat. The plugin injects only `slots`. The browser title is a build-environment concern (`DSH_CLIENT_TITLE`), outside the slot system.

</details>

-----

<a id="further-exploration"></a>
## Further Exploration

Read these pages for the shell and hero that render the surrounding interface.

- [ui-sidebar](../ui-sidebar/README.md) — declares `sidebar.brand.mark` and `sidebar.brand.name` and renders their fallbacks.
- [ui-conversation](../ui-conversation/README.md) — owns the blank-home greeting, prompt, and hero fish.
- [Web client architecture](../../../docs/subsystems/web-client.md) — how browser plugin rows load and register slots.

-----

<a id="model-experience"></a>
## Model Experience

None, as the package contributes browser presentation only; nothing here reaches a model request.

#### KV Cache effect

None; this package neither assembles nor sends a provider request.

## Known Limitations and Deferred Work

<a id="known-limitations-and-deferred-work"></a>

These constraints describe how branding is supplied.

- **Official profile only** — other builds keep the shell branding.
- **No home artwork** — this package registers no `conversation.hero.frame` layer.
- **The browser title is independent** — `DSH_CLIENT_TITLE` selects title text at build time rather than through a UI slot.

<a id="dev-note"></a>
### Dev Note

<details>
<summary>Working context for maintainers — click to expand</summary>

None.

</details>
