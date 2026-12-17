# 🌺 Suzani

Plum orchid and crimson flower roundels with leaf green on a dark garden night. Light mode is ivory silk with deep plum.

![Suzani: dark and light colors, chat, art and idle scene](../../../docs/cards/suzani.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SUZANI CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + Source Code Pro | `styles/fonts/` |
| Bot name | SUZANI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint suzani roundel with its wreath of leaves and flowers rests in the bottom-right corner, partly off the edge; a small plum sparkle twinkles slowly beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a lamplit plaster room with a carved wooden beam ceiling and a wooden column; arched wall niches hold a blue jug and an ochre bowl; a big ivory suzani hangs from a rod and fills in roundel by roundel (the crimson centre medallion first, then its wreath of leaves and flowers, then four smaller roundels and the rosette border); a low table with pomegranates and a tea bowl; an embroidery frame holds a strip with one roundel done and the next only outlined; folded quilts in the corner; the ghost floats in holding a hoop. Moving: the needle draws its thread, the outlined roundel fills stitch by stitch, the lamp glow breathes, the hanging sways a little. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint suzani roundel with its wreath of leaves and flowers rests in the bottom-right corner, partly off the edge; a small plum sparkle twinkles slowly beside it; the middle stays empty. | always on |
| `scene`: a lamplit plaster room with a carved wooden beam ceiling and a wooden column; arched wall niches hold a blue jug and an ochre bowl; a big ivory suzani hangs from a rod and fills in roundel by roundel (the crimson centre medallion first, then its wreath of leaves and flowers, then four smaller roundels and the rosette border); a low table with pomegranates and a tea bowl; an embroidery frame holds a strip with one roundel done and the next only outlined; folded quilts in the corner; the ghost floats in holding a hoop. Moving: the needle draws its thread, the outlined roundel fills stitch by stitch, the lamp glow breathes, the hanging sways a little. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `suzani`.
- **From a zip:** Settings → Display → Install theme → upload `suzani.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
