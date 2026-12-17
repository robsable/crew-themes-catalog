# 🌳 Bonsai Shelf

Glaze blue and pine green on walnut. Light mode is warm paper with cobalt.

![Bonsai Shelf: dark and light colors, chat, art and idle scene](../../../docs/cards/bonsai-shelf.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BONSAI SHELF CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + Fira Mono | `styles/fonts/` |
| Bot name | BONSAI SHELF CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint pine foliage pads rest low in the bottom-right corner and a third, smaller pad beside them sways a little now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a quiet room with a tall daylight window; a low walnut bench holds an upright pine in a blue glazed tray, a maple in a clay tray, a small pine and a blue mister; a wall shelf above holds a cascade juniper spilling from a celadon pot and two moss stones; the ghost floats in with pruning shears. Moving: 2 foliage pads sway, 1 puff of mist drifts from the mister, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint pine foliage pads rest low in the bottom-right corner and a third, smaller pad beside them sways a little now and then; the middle stays empty. | always on |
| `scene`: a quiet room with a tall daylight window; a low walnut bench holds an upright pine in a blue glazed tray, a maple in a clay tray, a small pine and a blue mister; a wall shelf above holds a cascade juniper spilling from a celadon pot and two moss stones; the ghost floats in with pruning shears. Moving: 2 foliage pads sway, 1 puff of mist drifts from the mister, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `bonsai-shelf`.
- **From a zip:** Settings → Display → Install theme → upload `bonsai-shelf.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
