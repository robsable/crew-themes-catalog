# 🐣 Easter

Daffodil yellow and painted eggs on a deep moss spring dawn. Light mode is a pale spring morning with leaf green and egg-blue.

![Easter: dark and light colors, chat, art and idle scene](../../../docs/cards/easter.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | EASTER CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + DM Mono | `styles/fonts/` |
| Bot name | EASTER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint daffodil heads and a small painted egg rest in the bottom-right corner; now and then the upper daffodil nods; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a spring garden just before sunrise; soft green hills roll back to a low stone wall and the sky warms gold at the edge; a potted blossom branch is hung with five painted eggs; daffodils nod in clumps across the grass, white lilies open by a wild rabbit, and three painted eggs hide in the grass; the ghost floats in the middle holding a big hand-painted egg. Moving: the eggs on the branch (gentle swing), 3 daffodil heads (slow nod), the rabbit's ears (1 twitch), a butterfly (short drift). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint daffodil heads and a small painted egg rest in the bottom-right corner; now and then the upper daffodil nods; the middle stays empty. | always on |
| `scene`: a spring garden just before sunrise; soft green hills roll back to a low stone wall and the sky warms gold at the edge; a potted blossom branch is hung with five painted eggs; daffodils nod in clumps across the grass, white lilies open by a wild rabbit, and three painted eggs hide in the grass; the ghost floats in the middle holding a big hand-painted egg. Moving: the eggs on the branch (gentle swing), 3 daffodil heads (slow nod), the rabbit's ears (1 twitch), a butterfly (short drift). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `easter`.
- **From a zip:** Settings → Display → Install theme → upload `easter.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
