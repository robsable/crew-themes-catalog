# 🚀 Jetpack

Coral jet flame over a teal suburban sky. Light mode is a bright seafoam morning with deep coral.

![Jetpack: dark and light colors, chat, art and idle scene](../../../docs/cards/jetpack.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | JETPACK CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Space Mono | `styles/fonts/` |
| Bot name | JETPACK CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint butterfly-roof house and a starburst street lamp rest on a soft lawn line in the bottom-right corner, and now and then a little puff trail rises past them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a teal evening sky warms to coral over a tidy suburb of boomerang and butterfly roofs with stone feature walls and big glass; the low sun glow is static; starburst street lamps and the house windows switch on one at a time; a rounded car waits at the curb; the ghost zooms in on a chrome jetpack, leaving a puff trail. Moving: the ghost (1, slow hover bob, its 2 jet flames flicker), 2 birds (1 pair gliding), 1 sparkle (opacity only); the windows, starburst lamps, stars and trail puffs switch on one at a time in still steps. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint butterfly-roof house and a starburst street lamp rest on a soft lawn line in the bottom-right corner, and now and then a little puff trail rises past them; the middle stays empty. | always on |
| `scene`: a teal evening sky warms to coral over a tidy suburb of boomerang and butterfly roofs with stone feature walls and big glass; the low sun glow is static; starburst street lamps and the house windows switch on one at a time; a rounded car waits at the curb; the ghost zooms in on a chrome jetpack, leaving a puff trail. Moving: the ghost (1, slow hover bob, its 2 jet flames flicker), 2 birds (1 pair gliding), 1 sparkle (opacity only); the windows, starburst lamps, stars and trail puffs switch on one at a time in still steps. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `jetpack`.
- **From a zip:** Settings → Display → Install theme → upload `jetpack.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
