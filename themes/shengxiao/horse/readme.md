# 🐎 Horse

Vermilion and warm sand on dark ember brown. Light mode is sunlit sand.

![Horse: dark and light colors, chat, art and idle scene](../../../docs/cards/horse.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | HORSE CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + JetBrains Mono | `styles/fonts/` |
| Bot name | HORSE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint row of sand-gold grass tufts stands in the bottom-right corner in front of a low dusk sun, a soft ridge line runs along the bottom, and two of the tufts sway gently in the wind; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the sun sinks onto a wide grassland at dusk; rolling hills and a few far trees darken one layer at a time; sand-gold grass fills the plain; a happy chestnut horse with a flame-red mane gallops in from the left and keeps running in place, the ghost riding on its back with a riding scarf streaming behind. Moving: the horse's gallop, the scarf ends flutter, a few grass tips sway. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint row of sand-gold grass tufts stands in the bottom-right corner in front of a low dusk sun, a soft ridge line runs along the bottom, and two of the tufts sway gently in the wind; the middle stays empty. | always on |
| `scene`: the sun sinks onto a wide grassland at dusk; rolling hills and a few far trees darken one layer at a time; sand-gold grass fills the plain; a happy chestnut horse with a flame-red mane gallops in from the left and keeps running in place, the ghost riding on its back with a riding scarf streaming behind. Moving: the horse's gallop, the scarf ends flutter, a few grass tips sway. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `horse`.
- **From a zip:** Settings → Display → Install theme → upload `horse.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
