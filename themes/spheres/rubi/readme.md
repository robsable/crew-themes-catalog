# 🌳 Rubi

Rusty-fig copper on deep ficus green. Light mode is pale overcast glass with dark leaf ink.

![Rubi: dark and light colors, chat, art and idle scene](../../../docs/cards/rubi.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RUBI CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + Fira Code | `styles/fonts/` |
| Bot name | RUBI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few of Rubi's small fig leaves, glossy green and rust, rest in the bottom-right corner, and now and then one rust leaf drifts slowly down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | inside the 7th Avenue sphere, looking at Rubi, the big rusty fig. The white steel frame and the city towers show through the glass overhead; concrete floor edges with dark railings step up on both sides; Rubi's pale grey stems rise from the curved planter and its wide crown of small glossy leaves fills in, rust-coloured undersides flashing; ferns gather at the foot; the ghost floats by the crown wearing a fig-leaf sprig. Moving: 2 rust leaves flutter down, 2 small mist puffs drift by the planter. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A few of Rubi's small fig leaves, glossy green and rust, rest in the bottom-right corner, and now and then one rust leaf drifts slowly down; the middle stays empty. | always on |
| `scene`: inside the 7th Avenue sphere, looking at Rubi, the big rusty fig. The white steel frame and the city towers show through the glass overhead; concrete floor edges with dark railings step up on both sides; Rubi's pale grey stems rise from the curved planter and its wide crown of small glossy leaves fills in, rust-coloured undersides flashing; ferns gather at the foot; the ghost floats by the crown wearing a fig-leaf sprig. Moving: 2 rust leaves flutter down, 2 small mist puffs drift by the planter. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rubi`.
- **From a zip:** Settings → Display → Install theme → upload `rubi.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
