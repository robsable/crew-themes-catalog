# 🧩 Mosaic

Cerulean tile and warm grout. Light mode is a sunny tiled courtyard.

![Mosaic: dark and light colors, chat, art and idle scene](../../../docs/cards/mosaic.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MOSAIC CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | night-owl (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + JetBrains Mono | `styles/fonts/` |
| Bot name | MOSAIC CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A corner of a star-pattern tile medallion fades out from the upper-right corner below the top bar, a few tiles glinting now and then; a short band of cerulean, amber and coral tiles runs along the bottom-left corner beside a tiny splashing fountain, and in the bottom-right the ghost bobs holding up one bright tile next to a small potted lemon tree that sways. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A courtyard wall fills in with small tiles, row by row, into a star pattern; a fountain starts to splash, a lemon tree grows in a pot. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A corner of a star-pattern tile medallion fades out from the upper-right corner below the top bar, a few tiles glinting now and then; a short band of cerulean, amber and coral tiles runs along the bottom-left corner beside a tiny splashing fountain, and in the bottom-right the ghost bobs holding up one bright tile next to a small potted lemon tree that sways. | always on |
| `scene`: A courtyard wall fills in with small tiles, row by row, into a star pattern; a fountain starts to splash, a lemon tree grows in a pot. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mosaic`.
- **From a zip:** Settings → Display → Install theme → upload `mosaic.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
