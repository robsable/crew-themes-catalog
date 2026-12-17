# 🕳️ Black Hole

Accretion amber with a hot orange edge on near black. Light mode is a soft paper-gray observatory.

![Black Hole: dark and light colors, chat, art and idle scene](../../../docs/cards/black-hole.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BLACK HOLE CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + JetBrains Mono | `styles/fonts/` |
| Bot name | BLACK HOLE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Deep space: a few faint stars across the top right and a small, dim black hole with its glowing disk resting low in the bottom-right corner, its bright edge breathing slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | stars and a faint violet haze come out, with a tiny far galaxy; a warm glow gathers around a dark center; the accretion disk lights up across the front while its far side bends over the top and under the bottom; two background stars are smeared into little arcs; the ghost floats well clear, holding an orange safety buoy on a tether that runs back out of the frame. Moving: the disk's bright streaks shimmer (opacity, in their own small svg), 3 bits spiral in along the disk, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Deep space: a few faint stars across the top right and a small, dim black hole with its glowing disk resting low in the bottom-right corner, its bright edge breathing slowly; the middle stays empty. | always on |
| `scene`: stars and a faint violet haze come out, with a tiny far galaxy; a warm glow gathers around a dark center; the accretion disk lights up across the front while its far side bends over the top and under the bottom; two background stars are smeared into little arcs; the ghost floats well clear, holding an orange safety buoy on a tether that runs back out of the frame. Moving: the disk's bright streaks shimmer (opacity, in their own small svg), 3 bits spiral in along the disk, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `black-hole`.
- **From a zip:** Settings → Display → Install theme → upload `black-hole.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
