# 🌧️ Mumbai

Sea-front gold under monsoon grey. Light mode is a bright, rain-washed morning by the sea.

![Mumbai: dark and light colors, chat, art and idle scene](../../../docs/cards/mumbai.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MUMBAI CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Source Code Pro | `styles/fonts/` |
| Bot name | MUMBAI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint monsoon cloud hangs low in the bottom-right corner and a few drops of rain fall from it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a monsoon evening on the sea front; heavy grey clouds gather; made-up towers line the far side of the bay; a string of gold lamps lights up one by one along the curving sea road; tetrapods line the sea wall; a vada pav stall fries under a yellow awning; the ghost floats in with a vada pav. Moving: rain falls from one cloud only (small band, 10 streaks), 3 waves splash on the tetrapods, 1 black-and-yellow taxi drives past, fryer steam (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint monsoon cloud hangs low in the bottom-right corner and a few drops of rain fall from it now and then; the middle stays empty. | always on |
| `scene`: a monsoon evening on the sea front; heavy grey clouds gather; made-up towers line the far side of the bay; a string of gold lamps lights up one by one along the curving sea road; tetrapods line the sea wall; a vada pav stall fries under a yellow awning; the ghost floats in with a vada pav. Moving: rain falls from one cloud only (small band, 10 streaks), 3 waves splash on the tetrapods, 1 black-and-yellow taxi drives past, fryer steam (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mumbai`.
- **From a zip:** Settings → Display → Install theme → upload `mumbai.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
