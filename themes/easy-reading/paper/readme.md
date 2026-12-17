# 📄 Paper

Plain grey e-ink paper and soft near-black ink for long reading; night mode is charcoal paper with light grey ink. Almost no color.

![Paper: dark and light colors, chat, art and idle scene](../../../docs/cards/paper.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PAPER CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + IBM Plex Mono | `styles/fonts/` |
| Bot name | PAPER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A still picture: two faint loose grey sheets lie askew in the bottom-right corner, one over the other, with a small pebble paperweight on top; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a quiet grey study on an overcast morning, all in neutral e-ink greys; daylight through a muslin-curtained window, a desk lamp casts a soft pool of light on an open book; one page at a time lifts and turns slowly, and each finished page settles onto the small stack of loose sheets under a pebble paperweight; a shelf of grey books, a pencil and a mug wait; the ghost floats in holding a bookmark. Moving: 1 page (slow turn, one every ~30s), 1 sheet (settles onto the stack after each turn). Nothing else moves. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A still picture: two faint loose grey sheets lie askew in the bottom-right corner, one over the other, with a small pebble paperweight on top; the middle stays empty. | always on |
| `scene`: a quiet grey study on an overcast morning, all in neutral e-ink greys; daylight through a muslin-curtained window, a desk lamp casts a soft pool of light on an open book; one page at a time lifts and turns slowly, and each finished page settles onto the small stack of loose sheets under a pebble paperweight; a shelf of grey books, a pencil and a mug wait; the ghost floats in holding a bookmark. Moving: 1 page (slow turn, one every ~30s), 1 sheet (settles onto the stack after each turn). Nothing else moves. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `paper`.
- **From a zip:** Settings → Display → Install theme → upload `paper.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
