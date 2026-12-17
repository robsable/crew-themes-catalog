# 🚪 Dublin

Georgian door plum on wet slate. Light mode is a bright break in the rain.

![Dublin: dark and light colors, chat, art and idle scene](../../../docs/cards/dublin.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DUBLIN CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | rose-pine (dark), rose-pine-dawn (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + Inconsolata | `styles/fonts/` |
| Bot name | DUBLIN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two Georgian doors, plum and teal, glow under their fanlights in soft rain in the bottom-left corner, the umbrella ghost waits under a warm street lamp on wet cobbles in the bottom-right where a puddle ripples now and then, and a small grey cloud with a gentle break of sunlight drifts in the upper-right corner, letting a few raindrops fall. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A row of brightly painted Georgian doors in soft rain, a footbridge over the river, a bicycle rolls by, a harp plays, the sun breaks through. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two Georgian doors, plum and teal, glow under their fanlights in soft rain in the bottom-left corner, the umbrella ghost waits under a warm street lamp on wet cobbles in the bottom-right where a puddle ripples now and then, and a small grey cloud with a gentle break of sunlight drifts in the upper-right corner, letting a few raindrops fall. | always on |
| `scene`: A row of brightly painted Georgian doors in soft rain, a footbridge over the river, a bicycle rolls by, a harp plays, the sun breaks through. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `dublin`.
- **From a zip:** Settings → Display → Install theme → upload `dublin.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
