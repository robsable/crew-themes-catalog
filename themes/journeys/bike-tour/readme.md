# 🚲 Bike Tour

Mint bicycle on a country lane. Light mode is a breezy summer road.

![Bike Tour: dark and light colors, chat, art and idle scene](../../../docs/cards/bike-tour.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BIKE CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | catppuccin-mocha (dark), catppuccin-latte (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Fira Mono | `styles/fonts/` |
| Bot name | BIKE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A small windmill on a hill slowly turns its sails under a few twinkling stars and a drifting cloud in the upper-right corner below the top bar; sunflowers sway on a little bank in the bottom-left corner, and in the bottom-right the helmeted ghost bobs beside its parked mint bicycle with a bread basket, with lavender sprigs swaying. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A winding lane through sunflower and lavender fields; the ghost pedals past a windmill, bunting flutters, a picnic blanket appears under a tree. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A small windmill on a hill slowly turns its sails under a few twinkling stars and a drifting cloud in the upper-right corner below the top bar; sunflowers sway on a little bank in the bottom-left corner, and in the bottom-right the helmeted ghost bobs beside its parked mint bicycle with a bread basket, with lavender sprigs swaying. | always on |
| `scene`: A winding lane through sunflower and lavender fields; the ghost pedals past a windmill, bunting flutters, a picnic blanket appears under a tree. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `bike-tour`.
- **From a zip:** Settings → Display → Install theme → upload `bike-tour.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
