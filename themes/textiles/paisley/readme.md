# 🌀 Paisley

Madder rose, saffron and indigo teardrops on deep aubergine. Light mode is unbleached cotton with madder.

![Paisley: dark and light colors, chat, art and idle scene](../../../docs/cards/paisley.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PAISLEY CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Fira Mono | `styles/fonts/` |
| Bot name | PAISLEY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | One large faint madder-rose teardrop curls up from the bottom-right corner and runs off the edge; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a block-printing room at night; a long padded table holds a length of cotton, two-thirds printed in rows of madder and indigo teardrops; trays of dye and a carved block sit at the blank end; a fringed paisley shawl hangs on the back wall; a pointed window shows the moon; the ghost floats in holding its own printing block. Moving: the block lifts and stamps one new teardrop, the lamp glow flickers. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: One large faint madder-rose teardrop curls up from the bottom-right corner and runs off the edge; the middle stays empty. | always on |
| `scene`: a block-printing room at night; a long padded table holds a length of cotton, two-thirds printed in rows of madder and indigo teardrops; trays of dye and a carved block sit at the blank end; a fringed paisley shawl hangs on the back wall; a pointed window shows the moon; the ghost floats in holding its own printing block. Moving: the block lifts and stamps one new teardrop, the lamp glow flickers. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `paisley`.
- **From a zip:** Settings → Display → Install theme → upload `paisley.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
