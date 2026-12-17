# 🌿 Greenhouse

Moss and fern greens with terracotta pots. When you step away, vines grow and flowers bloom.

![Greenhouse: dark and light colors, chat, art and idle scene](../../../docs/cards/greenhouse.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GREENHOUSE CREW |
| Text font | Merriweather Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | everforest-dark (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Merriweather Sans + Victor Mono | `styles/fonts/` |
| Bot name | GREENHOUSE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A soft slanted sunbeam falls from the top-left corner with pollen motes drifting in it; now and then a single leaf drifts down a window edge, while the straw-hat ghost dozes in a terracotta pot on a little shelf in the bottom-right corner. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Vines creep up from the bottom corners, leaves unfurl, buds open into flowers; a butterfly visits now and then. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A soft slanted sunbeam falls from the top-left corner with pollen motes drifting in it; now and then a single leaf drifts down a window edge, while the straw-hat ghost dozes in a terracotta pot on a little shelf in the bottom-right corner. | always on |
| `scene`: Vines creep up from the bottom corners, leaves unfurl, buds open into flowers; a butterfly visits now and then. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `greenhouse`.
- **From a zip:** Settings → Display → Install theme → upload `greenhouse.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
