# 🌸 Mexico City

Mexican pink and jacaranda purple on a spring evening. Light mode is a sunny colonia street.

![Mexico City: dark and light colors, chat, art and idle scene](../../../docs/cards/mexico-city.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MEXICO CITY CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + DM Mono | `styles/fonts/` |
| Bot name | MEXICO CITY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint jacaranda tree blooms in the bottom-right corner and one purple petal drifts down from it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a colonia street in spring; a snow-capped volcano sits far off; pink, ochre and teal row houses with iron balconies fill in and their windows light; jacaranda trees bloom purple and drop petals on the cobbles; a churro cart opens under a striped awning; a bunch of balloons waits by a post; the ghost floats in with a sugared churro. Moving: 1 pink-and-white taxi drives past, 6 petals drift in a small band, 5 balloons bob, 1 puff above the volcano. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint jacaranda tree blooms in the bottom-right corner and one purple petal drifts down from it now and then; the middle stays empty. | always on |
| `scene`: a colonia street in spring; a snow-capped volcano sits far off; pink, ochre and teal row houses with iron balconies fill in and their windows light; jacaranda trees bloom purple and drop petals on the cobbles; a churro cart opens under a striped awning; a bunch of balloons waits by a post; the ghost floats in with a sugared churro. Moving: 1 pink-and-white taxi drives past, 6 petals drift in a small band, 5 balloons bob, 1 puff above the volcano. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mexico-city`.
- **From a zip:** Settings → Display → Install theme → upload `mexico-city.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
