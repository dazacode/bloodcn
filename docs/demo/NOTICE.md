# docs/demo

The browser build of the bloodcn gallery. `surface.wasm` is built from `web/frame.blood` with `sh web/build.sh`.

## Third-party files

`abi.js`, `trap.js`, `host.js`, `window.js`, `render.js` and `editor.js` come from Blood's `pkg/ui/web/js` at tag v0.0.23 (https://github.com/anomalyco/blood). `ui.wgsl` is `pkg/ui/linux/shaders.wgsl.inc` from the same tag. They are MIT licensed, Copyright (c) 2026 Anomaly.

bloodcn changes them in a few places, each marked with a `bloodcn:` comment:

- `host.js` draws the icon plane through `icons.js`, which the 0.0.23 renderer leaves undrawn.
- `host.js` sends arrow keys (using Blood's host key codes), and sends Enter, Up and Down from focused text fields, so sliders, tabs and the command palette work from the keyboard.
- `host.js` scrolls when a finger drags vertically, with a fling. The 0.0.23 host scrolls from wheel events only.
- `host.js` sends a right-click, a control-click or a long press as Blood's secondary click, so context menus open. The 0.0.23 host drops them.
- `host.js` keeps HTML text fields in the theme's ink and face.
- `render.js` fits each text run to the width Blood measured. ui.web lays text out with fixed `ui.OutlineText` metrics. Without this, browser fonts ran wider and got clipped.
- `render.js` wraps multi-line runs at the same breaks Blood computed. Before, it drew each run as a single line.

`icons.js` maps the SF Symbol names bloodcn uses to 24×24 stroke paths drawn in the style of Lucide (https://lucide.dev, ISC license).
