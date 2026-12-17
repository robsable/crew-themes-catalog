# 🚆 Late Train

Brass gold lamplight in a deep teal night carriage. Light mode is pale sea-glass with deep teal.

![Late Train: dark and light colors, chat, art and idle scene](../../../docs/cards/late-train.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LATE TRAIN CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + JetBrains Mono | `styles/fonts/` |
| Bot name | LATE TRAIN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint town lights with short trails rest in the bottom-right corner, and now and then a third one slides slowly past them to the left and fades, as if seen from a train window; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a night train carriage in teal and brass; dark hills and a far town's lights fill the big window under a thin moon; the wall sconces and the little table lamp warm up one by one; the laptop opens on the fold-out table and a cup of tea appears; a plain suitcase and a bag sit on the luggage rack; the ghost settles into the window seat holding a blank ticket. Moving: 1 small town light sliding past the window now and then, 1 steam curl from the cup, the ghost (1, a small ticket tilt). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint town lights with short trails rest in the bottom-right corner, and now and then a third one slides slowly past them to the left and fades, as if seen from a train window; the middle stays empty. | always on |
| `scene`: a night train carriage in teal and brass; dark hills and a far town's lights fill the big window under a thin moon; the wall sconces and the little table lamp warm up one by one; the laptop opens on the fold-out table and a cup of tea appears; a plain suitcase and a bag sit on the luggage rack; the ghost settles into the window seat holding a blank ticket. Moving: 1 small town light sliding past the window now and then, 1 steam curl from the cup, the ghost (1, a small ticket tilt). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `late-train`.
- **From a zip:** Settings → Display → Install theme → upload `late-train.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
