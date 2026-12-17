# 🧊 Cà Phê Sữa Đá

Hanoi wall ochre on a night-street ink, with shutter green and condensed-milk cream. Light mode is warm milk paper with deep ochre.

![Cà Phê Sữa Đá: dark and light colors, chat, art and idle scene](../../../docs/cards/ca-phe-sua-da.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SỮA ĐÁ CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Space Mono | `styles/fonts/` |
| Bot name | SỮA ĐÁ CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A Hanoi street at the edges: a faint sagging wire runs along the bottom, three ice cubes rest in the bottom-right corner, and one small lamp glow comes and goes softly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a Hanoi sidewalk at night. An ochre wall with green louvred shutters glows under a small street lamp, wires sag overhead, and a potted plant sits by the corner. On a low red plastic table a steel phin drips into a glass of condensed milk beside a tall glass of ice, with blue plastic stools pulled up around it. A gecko creeps across the wall toward the lamp; the ghost floats in holding a phin. Moving: 1 coffee drip falls from the phin, the coffee layer rises once, 2 ice glints twinkle, 2 steam puffs fade in once each, 1 gecko creeps in. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A Hanoi street at the edges: a faint sagging wire runs along the bottom, three ice cubes rest in the bottom-right corner, and one small lamp glow comes and goes softly; the middle stays empty. | always on |
| `scene`: a Hanoi sidewalk at night. An ochre wall with green louvred shutters glows under a small street lamp, wires sag overhead, and a potted plant sits by the corner. On a low red plastic table a steel phin drips into a glass of condensed milk beside a tall glass of ice, with blue plastic stools pulled up around it. A gecko creeps across the wall toward the lamp; the ghost floats in holding a phin. Moving: 1 coffee drip falls from the phin, the coffee layer rises once, 2 ice glints twinkle, 2 steam puffs fade in once each, 1 gecko creeps in. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ca-phe-sua-da`.
- **From a zip:** Settings → Display → Install theme → upload `ca-phe-sua-da.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
