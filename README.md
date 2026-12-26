<div align="center">

# bloodcn

**shadcn/ui for the Blood programming language.**
Native, accessible UI components with zero-allocation frames, ~1.5 MB binaries and headless tests.

**[Live demo](https://dazacode.github.io/bloodcn/demo/)** · **[Website](https://dazacode.github.io/bloodcn/)** · [Screenshots](#screenshots) · [Quick start](#quick-start) · [Components](#components)

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Blood 0.0.23](https://img.shields.io/badge/blood-0.0.23-dc143c.svg)](https://github.com/anomalyco/blood)
![Components](https://img.shields.io/badge/components-61-black.svg)
![Themes](https://img.shields.io/badge/themes-8%20bases%20%C3%97%20light%2Fdark-black.svg)
![Status](https://img.shields.io/badge/status-pre--alpha-orange.svg)

![bloodcn gallery, Blood theme, dark](docs/screens/overview-dark.png)

</div>

bloodcn is a port of [shadcn/ui](https://github.com/shadcn-ui/ui), the popular React and Tailwind component collection, to [Blood](https://github.com/anomalyco/blood). Blood is a compiled, memory-safe language with a native GPU UI toolkit (`pkg/ui`). The components are the same ones you know (Button, Card, Dialog, Command, Select, Sidebar, Calendar, Chart and the rest), with the same design tokens, spacing, radii and themes. They are rebuilt as plain Blood functions, so there is no DOM, no JavaScript runtime and no CSS engine.

It is meant for anyone building desktop apps, tools, dashboards or other UI-heavy software in Blood who wants shadcn's look and conventions out of the box.

**[Try it in your browser →](https://dazacode.github.io/bloodcn/demo/)** The whole gallery is compiled from the same Blood code to 1.36 MB of WebAssembly. Blood does the layout, input, focus and animation, and the browser only draws (WebGPU, or Canvas 2D as a fallback).

> [!WARNING]
> **Blood is early pre-alpha.** It will change a lot, with no backward compatibility before 1.0, so code can break between versions. The ownership/memory-safety checker has known gaps, and the crypto/TLS code is unaudited. Don't use it for production work. The Blood maintainers don't accept outside pull requests, only issues. bloodcn is pinned to Blood **0.0.23**.

## Contents

- [Why bloodcn](#why-bloodcn)
- [Screenshots](#screenshots)
- [Quick start](#quick-start)
- [Components](#components)
- [Themes](#themes)
- [Testing](#testing)
- [Differences from shadcn/ui](#differences-from-shadcnui)
- [Project layout](#project-layout)
- [Roadmap](#roadmap)
- [License and credits](#license-and-credits)

## Why bloodcn

Blood advertises fast, small, allocation-free, testable native UI. bloodcn checks those claims against a real design system, and the numbers below come from this repository:

| Claim | Measured here |
| --- | --- |
| Small binaries | Full gallery (all 61 components, 16 themes): **1.89 MB**. Minimal example app: **1.47 MB**. The same gallery as WebAssembly: **1.36 MB** (about 0.46 MB gzipped). |
| Fast frames | Headless Metal frame submit of about **1 ms** p50 for a full gallery page at 2x scale (Apple Silicon). |
| Zero-allocation frames | A test rebuilds every gallery page, light and dark, and asserts **0 heap allocations** per warm frame. |
| Headless testability | Clicks, keys, focus and dismissal are tested without a window or GPU, using `ui.Scene` and `ui.FakeShell`. |
| Native, no runtime | One static executable. No Electron, no webview, no JS engine. |
| Runs on the web too | The [live demo](https://dazacode.github.io/bloodcn/demo/) is the gallery compiled for `wasm32` with Blood's `ui.web` host. |

## Screenshots

| Overview (Blood dark) | Overview (Neutral light) |
| --- | --- |
| ![Overview, Blood theme, dark](docs/screens/overview-dark.png) | ![Overview, Neutral theme, light](docs/screens/overview-light.png) |
| **Forms** | **Data: table, chart, calendar** |
| ![Forms page](docs/screens/forms-dark.png) | ![Data page](docs/screens/data-dark.png) |
| **Command palette (⌘K)** | **Dialog** |
| ![Command palette](docs/screens/command-dark.png) | ![Dialog](docs/screens/dialog-dark.png) |
| **Themes (light)** | |
| ![Theme picker](docs/screens/themes-light.png) | |

## Quick start

Install the Blood toolchain (see the [Blood repository](https://github.com/anomalyco/blood)), then:

```sh
git clone https://github.com/dazacode/bloodcn
cd bloodcn
blood check                       # typecheck and ownership check
blood test                        # component and gallery tests (headless)
blood run gallery.main            # open the component gallery
blood run example.main            # open the minimal example
```

The gallery reads a few environment variables, which helps when taking screenshots or opening a page directly:

```sh
blood build gallery.main -o gallery
SHADCN_PAGE=1 SHADCN_DARK=0 SHADCN_BASE=0 ./gallery --headless-render forms.png --frames 30
```

| Variable | Meaning |
| --- | --- |
| `SHADCN_PAGE` | 0 Overview, 1 Forms, 2 Overlays, 3 Navigation, 4 Data, 5 Chat, 6 Themes |
| `SHADCN_DARK` | 1 dark (default), 0 light |
| `SHADCN_BASE` | 0 Neutral, 1 Stone, 2 Zinc, 3 Mauve, 4 Olive, 5 Mist, 6 Taupe, 7 Blood (default) |
| `SHADCN_ACCENT` | accent color index (0 none) |
| `SHADCN_OPEN` | open an overlay at startup (3 dialog, 7 command palette, ...) |

### Use it in your app

As with shadcn/ui, you can either depend on the package or copy the component files you need into your project and make them your own.

```blood
// package.blood
Package {
    name: "myapp"
    version: "0.1.0"
    entry: "myapp.main"
    deps: [
        Dep { name: "shadcn", source: .Path { path: "../bloodcn/shadcn" } }
        Dep { name: "ui", source: .Blood, allow_ffi: true, allow_callbacks: ["blood_ui_live_relayout_cb"] }
    ]
}
```

```blood
// main.blood: a card, a destructive button and a confirm dialog (this is example/main.blood)
namespace myapp

enum Msg { Open, Close, Confirm }

struct State {
    open: bool = false
    confirmed: u64 = 0
}

fn on(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg> {
    match move msg {
        .Open => s.open = true
        .Close => s.open = false
        .Confirm => { s.confirmed += 1; s.open = false }
    }
    move cmds
}

fn draw(s: State, mut v: ui.View<Msg>) {
    let t = shadcn.theme(.Blood, true)
    let bg = v.style(ui.Style { bg: .Some(t.background), pad: ui.Insets.all(32.0) })
    v.stack("root", ui.Box { style: bg, w: .Fill, h: .Fill }) { mut v =>
        v.col("narrow", ui.Box { w: .Fixed { pt: 360.0 }, h: .Hug }) { mut v => shadcn.card(mut v, "card", t) { mut v =>
            shadcn.card_header(mut v, "head", "Delete project", "This cannot be undone.", t)
            shadcn.card_content(mut v, "body") { mut v =>
                shadcn.button(mut v, "delete", "Delete", shadcn.ButtonProps { variant: .Destructive }, t, .Open)
            }
        } }
        shadcn.alert_dialog(mut v, "confirm", s.open, t, .Close) { mut v =>
            shadcn.dialog_header(mut v, "head", "Are you absolutely sure?", "This permanently deletes the project.", t)
            shadcn.alert_dialog_footer(mut v, "foot", "Cancel", "Continue", true, t, Msg.Close, Msg.Confirm)
        }
    }
}

pub fn main() -> u8 {
    provide { ui.WindowHost } { ui.run("myapp", 640.0, 420.0, State {}, draw, on) }
}
```

Components follow one convention: `component(mut v, key, ...content, props, theme, messages)`. State lives in your app (Elm-style `State`, `Msg` and `on`), and components send your messages back.

## Components

All 61 components of the shadcn/ui `new-york-v4` registry are ported, with 177 public functions in total.

| shadcn/ui | Blood file | shadcn/ui | Blood file |
| --- | --- | --- | --- |
| Accordion, Collapsible | `accordion.blood` | Input OTP | `input_otp.blood` |
| Alert | `alert.blood` | Item | `item.blood` |
| Alert Dialog, Dialog, Sheet, Drawer | `dialog.blood` | Kbd | `kbd.blood` |
| Aspect Ratio | `aspect_ratio.blood` | Label | `label.blood` |
| Avatar | `avatar.blood` | Navigation Menu | `navigation_menu.blood` |
| Badge | `badge.blood` | Popover | `popover.blood` |
| Breadcrumb, Pagination | `breadcrumb.blood` | Progress | `progress.blood` |
| Button | `button.blood` | Radio Group | `radio_group.blood` |
| Button Group | `button_group.blood` | Scroll Area, Resizable | `scroll_area.blood` |
| Calendar | `calendar.blood` | Select, Native Select | `select.blood` |
| Card | `card.blood` | Separator | `separator.blood` |
| Carousel | `carousel.blood` | Sidebar | `sidebar.blood` |
| Chart (bar, line, area, legend) | `chart.blood` | Skeleton | `skeleton.blood` |
| Chat: Bubble, Message, Marker, Attachment, Message Scroller | `chat.blood` | Slider | `slider.blood` |
| Checkbox | `checkbox.blood` | Sonner (toasts) | `sonner.blood` |
| Command, Combobox | `command.blood` | Spinner | `spinner.blood` |
| Dropdown Menu, Context Menu, Menubar | `dropdown_menu.blood` | Switch | `switch.blood` |
| Direction (RTL) | `direction.blood` | Table | `table.blood` |
| Empty | `empty.blood` | Tabs | `tabs.blood` |
| Field | `field.blood` | Textarea | `textarea.blood` |
| Input | `input.blood` | Toggle, Toggle Group | `toggle.blood` |
| Input Group | `input_group.blood` | Tooltip, Hover Card | `tooltip.blood` |
| Typography | `typography.blood` | | |

Shared pieces live in `core.blood` (text, icons, popover surface, floating placement, outside-click dismissal), `menu_parts.blood`, `theme.blood` and `themes.blood`.

## Themes

Every shadcn/ui base color is included in light and dark, converted from the upstream OKLCH values: **Neutral, Stone, Zinc, Mauve, Olive, Mist, Taupe**. Accent colors work on top of any base, as in shadcn's theme picker.

### Blood theme (new)

`Base.Blood` is a theme written for this port as a homage to Blood, in light and dark. It pairs neutral surfaces with a crimson primary, a monospace face and shadcn's radius scale. It is the gallery's default. Its foreground, muted, card and primary text all pass WCAG AA (4.5:1), and a test enforces that.

```blood
let t = shadcn.theme(.Blood, true)                         // Blood, dark
let u = shadcn.theme(.Zinc, false).with_accent(.Blue)  // Zinc light + blue accent
```

## Testing

```sh
blood test
```

The suite runs headless with no window or GPU:

- **Behavior**: buttons click (disabled ones don't), switches toggle, tabs select, a select opens, picks and closes on Escape, a dialog's content clicks stay inside while the scrim and Escape close it, and the alert-dialog scrim does not dismiss.
- **Logic**: command filtering, calendar date math (leap years, month rollover), slider snapping, resizable drag limits, floating placement.
- **Contrast**: every base theme in light and dark keeps readable text contrast.
- **Performance**: every gallery page, light and dark, rebuilds a warm frame with **zero heap allocations**.
- **Gallery**: the command palette filters, runs a command and raises a toast.

## Differences from shadcn/ui

bloodcn aims to match shadcn visually and behaviorally. A few things differ because the platform differs:

- **No Tailwind or className.** Variants and sizes are typed props (`ButtonProps { variant: .Outline, size: .Sm }`) instead of class strings.
- **State is explicit.** Open/closed, selection and values live in your app state and change through messages, like a controlled React component.
- **Overlays render at the window root**, the way Radix portals do. Floating panels don't flip when they hit the window edge yet: Blood's UI toolkit has no last-frame-rect API to measure against.
- **Context menus** open on secondary click where the OS delivers it, with control-click as a fallback.
- **Input placeholders**: Blood's text field paints its label as the hint, so the placeholder is shown in muted color while the value is empty.
- **Icons** come from the symbol set that ships with `pkg/ui` (for example `"plus"`, `"search"`), not lucide-react.

## Project layout

```
bloodcn/
├── shadcn/        # the component library (package "shadcn")
│   ├── *.blood    # one file per component family
│   └── *_tests.blood
├── gallery/       # the full component gallery app (like ui.shadcn.com)
├── example/       # the minimal app from this README
├── docs/screens/  # screenshots rendered headless by the gallery
└── workspace.blood
```

## Web build

The [live demo](https://dazacode.github.io/bloodcn/demo/) is the `web` workspace member: `web/frame.blood` exports the gallery through `ui.web.Surface`, and `docs/demo/` holds the page, the compiled `surface.wasm` and the JavaScript host. To rebuild it you need `wasm-ld` (`brew install lld`, or point `BLOOD_WASM_LD` at any `wasm-ld`):

```sh
sh web/build.sh                         # writes docs/demo/surface.wasm
cd docs && python3 -m http.server 8000  # then open http://localhost:8000/demo/
```

The host files in `docs/demo/` come from Blood's `pkg/ui/web/js` at v0.0.23 (MIT). They carry a few small fixes, each marked `bloodcn:` in the source and listed in [docs/demo/NOTICE.md](docs/demo/NOTICE.md).

## Roadmap

- Port the newer shadcn registry additions found in the latest bases: Code Block, Questionnaire, Trace.
- Collision-aware placement for popovers and menus.
- Web: multi-line text editing (Textarea) once Blood's `ui.web` host supports it. The live demo shows it read-only for now.
- A `bloodcn add <component>` CLI that copies component sources into your project, like `npx shadcn add`.

Issues and pull requests are welcome.

## License and credits

[MIT](LICENSE). bloodcn is an unofficial community port and is not affiliated with shadcn or Vercel.

- Design, component API and theme values: [shadcn/ui](https://github.com/shadcn-ui/ui) by shadcn (MIT).
- Interaction patterns follow [Radix UI](https://www.radix-ui.com/).
- Built on [Blood](https://github.com/anomalyco/blood) and its `pkg/ui` toolkit.

<sub>Keywords: shadcn, shadcn/ui, shadcn ui port, Blood language, Blood programming language, blood-lang, native UI components, GUI toolkit, desktop app UI, component library, design system, UI kit, dark mode, theming, command palette, data table, accessible components, zero-allocation rendering, headless UI testing.</sub>
