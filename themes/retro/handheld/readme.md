# 🎮 Handheld

Pea-olive LCD and gray plastic on late-night charcoal. Light mode is the gray plastic shell with dark olive buttons.

![Handheld: dark and light colors, chat, art and idle scene](../../../docs/cards/handheld.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | HANDHELD CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | Share Tech Mono (400, 400; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + Share Tech Mono | `styles/fonts/` |
| Bot name | HANDHELD CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A late-night handheld screen at the edges: a faint pixel ghost stands at the bottom-right corner, a short row of square blocks sits at the top right, and one block above it blinks slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a desk lamp clicks on over a late-night desk and a cork board; a gray handheld powers up, its olive screen showing a little pile of blocks; spare batteries, tangled earbuds and a mug of cocoa settle around it; the ghost floats in holding its little pixel-ghost charm. Moving: a small block drops onto the pile and the bottom row flashes, the power light glows. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A late-night handheld screen at the edges: a faint pixel ghost stands at the bottom-right corner, a short row of square blocks sits at the top right, and one block above it blinks slowly; the middle stays empty. | always on |
| `scene`: a desk lamp clicks on over a late-night desk and a cork board; a gray handheld powers up, its olive screen showing a little pile of blocks; spare batteries, tangled earbuds and a mug of cocoa settle around it; the ghost floats in holding its little pixel-ghost charm. Moving: a small block drops onto the pile and the bottom row flashes, the power light glows. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `handheld`.
- **From a zip:** Settings → Display → Install theme → upload `handheld.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
