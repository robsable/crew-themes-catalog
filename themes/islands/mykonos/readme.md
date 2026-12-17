# 🌬️ Mykonos

Bright noon Aegean blue on whitewash, with the windmills on the hill. Light mode is sun-white with deep sea blue.

![Mykonos: dark and light colors, chat, art and idle scene](../../../docs/cards/mykonos.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MYKONOS CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Red Hat Mono | `styles/fonts/` |
| Bot name | MYKONOS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint Kato Mili windmill with its thatched cap and spokes stands in the bottom-right corner beside two small wave lines, and one white glint of noon sun softly shows above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | high noon on Mykonos; Little Venice's white houses stand right on the water with red, blue, green and yellow wooden balconies hanging over the waves; across the bay the row of Kato Mili windmills is added one by one on the dry golden hill, thatched caps and canvas sails catching the meltemi; a white sun with a static glow; a pelican waits on the rocks; the ghost walks up the hill path and lets out a kite. Moving: the ghost (1, two steps), the kite (1, tugging) and its tail (1, flutter), 2 windmill sails turning slowly, 3 small glints on the water, 1 gull, the pelican (1, head turn). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint Kato Mili windmill with its thatched cap and spokes stands in the bottom-right corner beside two small wave lines, and one white glint of noon sun softly shows above it; the middle stays empty. | always on |
| `scene`: high noon on Mykonos; Little Venice's white houses stand right on the water with red, blue, green and yellow wooden balconies hanging over the waves; across the bay the row of Kato Mili windmills is added one by one on the dry golden hill, thatched caps and canvas sails catching the meltemi; a white sun with a static glow; a pelican waits on the rocks; the ghost walks up the hill path and lets out a kite. Moving: the ghost (1, two steps), the kite (1, tugging) and its tail (1, flutter), 2 windmill sails turning slowly, 3 small glints on the water, 1 gull, the pelican (1, head turn). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mykonos`.
- **From a zip:** Settings → Display → Install theme → upload `mykonos.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
