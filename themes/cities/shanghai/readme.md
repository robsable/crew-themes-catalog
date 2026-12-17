# 🥟 Shanghai

Bund jade and river neon on a night waterfront. Light mode is a misty morning on the promenade.

![Shanghai: dark and light colors, chat, art and idle scene](../../../docs/cards/shanghai.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SHANGHAI CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + JetBrains Mono | `styles/fonts/` |
| Bot name | SHANGHAI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint magnolia blossom sits in the bottom-right corner above a few short neon stripes on the water, the cyan ones glowing softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | night on a riverside promenade; made-up glass towers rise across the river and their neon crowns light up, drawing pink, cyan and jade stripes on the water; stone waterfront buildings with green copper roofs fill in on both sides; a small magnolia tree in a stone planter blooms on the promenade; the ghost floats in holding a soup dumpling on a spoon. Moving: 1 lit ferry crosses, 1 far ferry drifts, 4 ripples slide, 2 neon crowns blink, dumpling steam (1) curls. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint magnolia blossom sits in the bottom-right corner above a few short neon stripes on the water, the cyan ones glowing softly now and then; the middle stays empty. | always on |
| `scene`: night on a riverside promenade; made-up glass towers rise across the river and their neon crowns light up, drawing pink, cyan and jade stripes on the water; stone waterfront buildings with green copper roofs fill in on both sides; a small magnolia tree in a stone planter blooms on the promenade; the ghost floats in holding a soup dumpling on a spoon. Moving: 1 lit ferry crosses, 1 far ferry drifts, 4 ripples slide, 2 neon crowns blink, dumpling steam (1) curls. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `shanghai`.
- **From a zip:** Settings → Display → Install theme → upload `shanghai.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
