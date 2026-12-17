# 🔴 TRAPPIST-1

Red-dwarf crimson on dim red-brown. Light mode is a soft rose-pink dawn.

![TRAPPIST-1: dark and light colors, chat, art and idle scene](../../../docs/cards/trappist-1.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TRAPPIST CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | TRAPPIST CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A dim red dwarf half-sunk behind a low rocky horizon in the bottom right with one shallow pool catching its light, two faint sister-planet crescents high in the upper right drifting very slowly, and the middle left empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a big dim red dwarf rises just above the horizon of a rocky world; sister planets fade in overhead as crescents of different sizes, all lit from the star; shallow pools catch its red light; the ghost floats by with a jar of glowing pebbles, a few more glowing on the ground. Moving: 6 crescents (slight drift), 3 pools (shimmer), 5 pebble glows (slow pulse), 4 motes. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A dim red dwarf half-sunk behind a low rocky horizon in the bottom right with one shallow pool catching its light, two faint sister-planet crescents high in the upper right drifting very slowly, and the middle left empty. | always on |
| `scene`: a big dim red dwarf rises just above the horizon of a rocky world; sister planets fade in overhead as crescents of different sizes, all lit from the star; shallow pools catch its red light; the ghost floats by with a jar of glowing pebbles, a few more glowing on the ground. Moving: 6 crescents (slight drift), 3 pools (shimmer), 5 pebble glows (slow pulse), 4 motes. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `trappist-1`.
- **From a zip:** Settings → Display → Install theme → upload `trappist-1.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
