# 🦝 Toronto

Maple amber on deep lake blue. Light mode is a crisp fall day.

![Toronto: dark and light colors, chat, art and idle scene](../../../docs/cards/toronto.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TORONTO CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | Atkinson Hyperlegible Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + Atkinson Hyperlegible Mono | `styles/fonts/` |
| Bot name | TORONTO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Maple leaves drift slowly down through a soft amber glow in the upper-right corner, a small autumn maple stands in the bottom-left corner shedding the odd leaf, and in the bottom-right a curious raccoon peeks out of a green bin beside the ghost holding its maple leaf. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A red streetcar rolls along, ferries cross to the islands, maple leaves fall, a curious raccoon peeks out of a bin, a skyline glows on the lake. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Maple leaves drift slowly down through a soft amber glow in the upper-right corner, a small autumn maple stands in the bottom-left corner shedding the odd leaf, and in the bottom-right a curious raccoon peeks out of a green bin beside the ghost holding its maple leaf. | always on |
| `scene`: A red streetcar rolls along, ferries cross to the islands, maple leaves fall, a curious raccoon peeks out of a bin, a skyline glows on the lake. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `toronto`.
- **From a zip:** Settings → Display → Install theme → upload `toronto.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
