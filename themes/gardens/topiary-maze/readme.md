# 🌲 Topiary Maze

Boxwood green and stone on a deep hedge-green dusk. Light mode is pale gravel with clipped green.

![Topiary Maze: dark and light colors, chat, art and idle scene](../../../docs/cards/topiary-maze.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TOPIARY MAZE CREW |
| Text font | EB Garamond (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | EB Garamond + JetBrains Mono | `styles/fonts/` |
| Bot name | TOPIARY MAZE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint clipped hedge with a little ball topiary on a stone planter sits in the bottom-right corner, a low hedge line runs very faintly along the bottom, and one firefly glows now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a formal hedge maze at dusk seen from its edge; three rows of clipped walls step back over pale gravel paths; a stone urn fountain stands in the middle, with a ball topiary, a spiral cone and a stacked topiary on stone planters; the ghost floats out from behind a front hedge with a folded map. Moving: the ghost peeks out, 2 white flower stems sway at a hedge foot, 1 ripple ring spreads in the fountain bowl. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint clipped hedge with a little ball topiary on a stone planter sits in the bottom-right corner, a low hedge line runs very faintly along the bottom, and one firefly glows now and then; the middle stays empty. | always on |
| `scene`: a formal hedge maze at dusk seen from its edge; three rows of clipped walls step back over pale gravel paths; a stone urn fountain stands in the middle, with a ball topiary, a spiral cone and a stacked topiary on stone planters; the ghost floats out from behind a front hedge with a folded map. Moving: the ghost peeks out, 2 white flower stems sway at a hedge foot, 1 ripple ring spreads in the fountain bowl. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `topiary-maze`.
- **From a zip:** Settings → Display → Install theme → upload `topiary-maze.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
