# 🧺 Kwanzaa

Red, green and black with harvest gold. Light mode is woven straw and warm earth.

![Kwanzaa: dark and light colors, chat, art and idle scene](../../../docs/cards/kwanzaa.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | UMOJA CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | vesper (dark), solarized-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Azeret Mono | `styles/fonts/` |
| Bot name | UMOJA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint woven mkeka strip in red, green, black and harvest gold runs along the bottom edge with a slow gold glint drifting along its weave; in the bottom-left corner a small kinara of seven lit candles (3 red, 1 black, 3 green) flickers gently inside a warm, slowly breathing candle glow. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A woven mkeka mat weaves in row by row, a harvest basket fills with fruit and corn, the seven kinara candles (3 red, 1 black, 3 green) light one per day; the ghost weaves the mat. Warm, family, harvest. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint woven mkeka strip in red, green, black and harvest gold runs along the bottom edge with a slow gold glint drifting along its weave; in the bottom-left corner a small kinara of seven lit candles (3 red, 1 black, 3 green) flickers gently inside a warm, slowly breathing candle glow. | always on |
| `scene`: A woven mkeka mat weaves in row by row, a harvest basket fills with fruit and corn, the seven kinara candles (3 red, 1 black, 3 green) light one per day; the ghost weaves the mat. Warm, family, harvest. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kwanzaa`.
- **From a zip:** Settings → Display → Install theme → upload `kwanzaa.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
