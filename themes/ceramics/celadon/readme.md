# 🍵 Celadon

Soft jade crackle glaze with inlaid white cranes, in misty hills by a climbing kiln. Light mode is pale rice paper.

![Celadon: dark and light colors, chat, art and idle scene](../../../docs/cards/celadon.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CELADON CREW |
| Text font | Crimson Pro (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Crimson Pro + Inconsolata | `styles/fonts/` |
| Bot name | CELADON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint inlaid crane flies over a cloud in pale jade in the bottom-right corner, and one small jade glint glows and fades above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | misty layered hills at dusk under a pale moon; a long climbing kiln steps up the slope, each chamber's stoke-port glowing; pines stand at the right; a wooden drying rack in front fills with jade celadon bowls, ewers and maebyeong vases inlaid with cranes and clouds (one top slot still empty); the ghost floats by the rack holding a small crane vase. Moving: 1 crane glides slowly across the sky, 2 small smoke wisps rise from the chimney, the stoke-ports flicker (7 tiny), 2 warm motes drift, the newest bowl fades in (1), the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint inlaid crane flies over a cloud in pale jade in the bottom-right corner, and one small jade glint glows and fades above it; the middle stays empty. | always on |
| `scene`: misty layered hills at dusk under a pale moon; a long climbing kiln steps up the slope, each chamber's stoke-port glowing; pines stand at the right; a wooden drying rack in front fills with jade celadon bowls, ewers and maebyeong vases inlaid with cranes and clouds (one top slot still empty); the ghost floats by the rack holding a small crane vase. Moving: 1 crane glides slowly across the sky, 2 small smoke wisps rise from the chimney, the stoke-ports flicker (7 tiny), 2 warm motes drift, the newest bowl fades in (1), the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `celadon`.
- **From a zip:** Settings → Display → Install theme → upload `celadon.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
