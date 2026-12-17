# 🥚 Pysanky

Deep red, black and sunflower yellow, drawn in beeswax by candlelight. Light mode is a whitewashed room with cherry red.

![Pysanky: dark and light colors, chat, art and idle scene](../../../docs/cards/pysanky.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PYSANKY CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + Courier Prime | `styles/fonts/` |
| Bot name | PYSANKY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint eight-point pysanka stars in sunflower yellow outlined in red sit in the bottom-right corner, and a small glint by them comes and goes; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a village room at dusk, a stork on its pole nest outside the window; a beeswax candle glows on the table (static glow); white eggs wait in a woven bowl; one egg sits on a cloth with its first yellow dye and white wax lines while the ghost traces new lines on it with a kistka; the dye jars fill yellow, orange, red and black one at a time and finished eggs appear on the rack one by one (stars, wheat, waves). Moving: the ghost (1, float) with its kistka tracing, 1 candle flame (flicker), 3 window stars (twinkle, one small picture); the dye jars fill and 6 finished eggs are placed in steps. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint eight-point pysanka stars in sunflower yellow outlined in red sit in the bottom-right corner, and a small glint by them comes and goes; the middle stays empty. | always on |
| `scene`: a village room at dusk, a stork on its pole nest outside the window; a beeswax candle glows on the table (static glow); white eggs wait in a woven bowl; one egg sits on a cloth with its first yellow dye and white wax lines while the ghost traces new lines on it with a kistka; the dye jars fill yellow, orange, red and black one at a time and finished eggs appear on the rack one by one (stars, wheat, waves). Moving: the ghost (1, float) with its kistka tracing, 1 candle flame (flicker), 3 window stars (twinkle, one small picture); the dye jars fill and 6 finished eggs are placed in steps. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `pysanky`.
- **From a zip:** Settings → Display → Install theme → upload `pysanky.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
