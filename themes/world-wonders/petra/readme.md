# 🕯️ Petra

Rose-red sandstone and candle gold on a desert night. Light mode is warm sand paper with deep rose.

![Petra: dark and light colors, chat, art and idle scene](../../../docs/cards/petra.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PETRA CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Inconsolata | `styles/fonts/` |
| Bot name | PETRA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three paper-bag candles glow faintly near the bottom-right corner, the middle one flickering slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | at the end of the narrow Siq, the Treasury's carved rose facade glows above a candle-lit floor; dark canyon walls frame it and a thin strip of stars shows overhead; the ghost, in a cream head scarf, waits quietly by the path. Moving: the last 4 paper-bag candles along the path light one by one, 3 candle flames flicker (small), 2 stars twinkle. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three paper-bag candles glow faintly near the bottom-right corner, the middle one flickering slowly; the middle stays empty. | always on |
| `scene`: at the end of the narrow Siq, the Treasury's carved rose facade glows above a candle-lit floor; dark canyon walls frame it and a thin strip of stars shows overhead; the ghost, in a cream head scarf, waits quietly by the path. Moving: the last 4 paper-bag candles along the path light one by one, 3 candle flames flicker (small), 2 stars twinkle. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `petra`.
- **From a zip:** Settings → Display → Install theme → upload `petra.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
