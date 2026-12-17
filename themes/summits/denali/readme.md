# 🌌 Denali

Alaska at midnight: green aurora curtains over the white giant and black spruce. Light mode is pale snow with deep spruce green.

![Denali: dark and light colors, chat, art and idle scene](../../../docs/cards/denali.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DENALI CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + IBM Plex Mono | `styles/fonts/` |
| Bot name | DENALI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The faint two-topped outline of Denali rests in the bottom-right corner in aurora green, with one soft green star glowing above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | under a half moon, still green aurora ribbons hang behind Denali's two snowy summits; low foothills and black spruce fill in on the tundra with a small lake catching the green; small lantern-lit markers mark a trail and the ghost climbs it a step at a time, lantern in hand; a white snowshoe hare sits by the lake. Moving: ghost (1, steps up the trail in 4 hops), trail markers (4, light one at a time), stars (8, appear one by one then twinkle), lantern flame (1, small flicker), hare (1, ear twitch and a hop). Aurora is a static gradient, never animated. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The faint two-topped outline of Denali rests in the bottom-right corner in aurora green, with one soft green star glowing above it; the middle stays empty. | always on |
| `scene`: under a half moon, still green aurora ribbons hang behind Denali's two snowy summits; low foothills and black spruce fill in on the tundra with a small lake catching the green; small lantern-lit markers mark a trail and the ghost climbs it a step at a time, lantern in hand; a white snowshoe hare sits by the lake. Moving: ghost (1, steps up the trail in 4 hops), trail markers (4, light one at a time), stars (8, appear one by one then twinkle), lantern flame (1, small flicker), hare (1, ear twitch and a hop). Aurora is a static gradient, never animated. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `denali`.
- **From a zip:** Settings → Display → Install theme → upload `denali.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
