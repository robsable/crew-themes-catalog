# 🐪 Great Pyramid of Giza

Sand gold pyramids under a deep night-blue sky. Light mode is warm papyrus with night blue.

![Great Pyramid of Giza: dark and light colors, chat, art and idle scene](../../../docs/cards/great-pyramid.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PYRAMID CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + Martian Mono | `styles/fonts/` |
| Bot name | PYRAMID CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint pyramids sit low at the bottom right, one face lit and one in shadow, with one star twinkling slowly above; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the three pyramids of Giza stand over the dunes under a starry night, the moonlit faces sand gold and the far faces in shadow; the second pyramid keeps its pale cap; a thin moon hangs at the left; the ghost, still in its sun hat from the day, watches two camels. Moving: a small group of 11 stars wheels slowly around the pole star (one small group, not the whole sky), 2 camels walk across the dunes. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint pyramids sit low at the bottom right, one face lit and one in shadow, with one star twinkling slowly above; the middle stays empty. | always on |
| `scene`: the three pyramids of Giza stand over the dunes under a starry night, the moonlit faces sand gold and the far faces in shadow; the second pyramid keeps its pale cap; a thin moon hangs at the left; the ghost, still in its sun hat from the day, watches two camels. Moving: a small group of 11 stars wheels slowly around the pole star (one small group, not the whole sky), 2 camels walk across the dunes. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `great-pyramid`.
- **From a zip:** Settings → Display → Install theme → upload `great-pyramid.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
