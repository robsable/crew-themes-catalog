# 🪨 Zen Garden

Raked-gravel sand and moss on evening slate. Light mode is rice paper with walnut brown.

![Zen Garden: dark and light colors, chat, art and idle scene](../../../docs/cards/zen-garden.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ZEN GARDEN CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + IBM Plex Mono | `styles/fonts/` |
| Bot name | ZEN GARDEN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint stone with a moss collar sits in raked rings of gravel in the bottom-right corner, its outermost ring slowly fades in and out, and a few short straight raked lines lie low on the left; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a raked-gravel garden at dusk behind a plastered wall with a tiled cap; cloud-pruned pines stand behind the wall; two moss-edged stone islands sit in rings of raked lines; a stone lantern lights up on the left and a bamboo spout drips into a stone basin on the right; the ghost floats in with a small rake and pulls three fresh lines. Moving: the rake pulls 1 new line, 3 bamboo leaf tufts sway, 1 ripple ring spreads in the basin, 1 drip falls, the lantern window flickers. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint stone with a moss collar sits in raked rings of gravel in the bottom-right corner, its outermost ring slowly fades in and out, and a few short straight raked lines lie low on the left; the middle stays empty. | always on |
| `scene`: a raked-gravel garden at dusk behind a plastered wall with a tiled cap; cloud-pruned pines stand behind the wall; two moss-edged stone islands sit in rings of raked lines; a stone lantern lights up on the left and a bamboo spout drips into a stone basin on the right; the ghost floats in with a small rake and pulls three fresh lines. Moving: the rake pulls 1 new line, 3 bamboo leaf tufts sway, 1 ripple ring spreads in the basin, 1 drip falls, the lantern window flickers. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `zen-garden`.
- **From a zip:** Settings → Display → Install theme → upload `zen-garden.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
