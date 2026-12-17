# 🔎 Big Type

For low vision and far-away screens: large bold Atkinson Hyperlegible type, thick borders and big simple shapes. Deep teal with tangerine; light mode is warm white.

![Big Type: dark and light colors, chat, art and idle scene](../../../docs/cards/big-type.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BIG TYPE CREW |
| Text font | Atkinson Hyperlegible (400, 700; one file per weight) |
| Code font | Atkinson Hyperlegible Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Atkinson Hyperlegible + Atkinson Hyperlegible Mono | `styles/fonts/` |
| Bot name | BIG TYPE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint stack of big bold shapes (a tangerine ball resting on a teal block and a tangerine block) stands at the right edge, with a teal magnifying glass in the upper-right corner below the top bar; only the ball fades softly now and then. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Gentle: one big block lowers into place every few seconds until the tower is built (seven blocks, each with a bold shape); the ghost and its magnifier stay still. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint stack of big bold shapes (a tangerine ball resting on a teal block and a tangerine block) stands at the right edge, with a teal magnifying glass in the upper-right corner below the top bar; only the ball fades softly now and then. | always on |
| `scene`: Gentle: one big block lowers into place every few seconds until the tower is built (seven blocks, each with a bold shape); the ghost and its magnifier stay still. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `big-type`.
- **From a zip:** Settings → Display → Install theme → upload `big-type.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
