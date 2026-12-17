# ❄️ Hoarfrost

Pale rime mint and rosehip red on cold blue graphite. Light mode is a frosted garden at sunrise.

![Hoarfrost: dark and light colors, chat, art and idle scene](../../../docs/cards/hoarfrost.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | HOARFROST CREW |
| Text font | Exo 2 (400, 500, 600, 700; variable font, one file) |
| Code font | Share Tech Mono (400, 400; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Exo 2 + Share Tech Mono | `styles/fonts/` |
| Bot name | HOARFROST CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A still frosty morning on the window: pale frost ferns creep in from the top-right and bottom-right corners, a frosted rosehip sprig with red hips rests along the bottom left, and three tiny rime glints twinkle slowly by the ferns; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Frost ferns grow out from the window corners one branch at a time and rime beads along the fence; the ghost studies a crystal through a magnifying glass; a robin lands on the rosehip branch and puffs up; three glints twinkle. Moving: 1 robin hop, 3 glints; the ferns draw on once and then hold still. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A still frosty morning on the window: pale frost ferns creep in from the top-right and bottom-right corners, a frosted rosehip sprig with red hips rests along the bottom left, and three tiny rime glints twinkle slowly by the ferns; the middle stays empty. | always on |
| `scene`: Frost ferns grow out from the window corners one branch at a time and rime beads along the fence; the ghost studies a crystal through a magnifying glass; a robin lands on the rosehip branch and puffs up; three glints twinkle. Moving: 1 robin hop, 3 glints; the ferns draw on once and then hold still. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `hoarfrost`.
- **From a zip:** Settings → Display → Install theme → upload `hoarfrost.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
