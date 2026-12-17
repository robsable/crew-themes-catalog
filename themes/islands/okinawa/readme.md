# 🌺 Okinawa

Hibiscus red and roof-tile coral over clear emerald shallows. Light mode is coral-sand white with deep tile red.

![Okinawa: dark and light colors, chat, art and idle scene](../../../docs/cards/okinawa.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | OKINAWA CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + DM Mono | `styles/fonts/` |
| Bot name | OKINAWA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint red hibiscus flowers rest in the bottom-right corner above a soft emerald wave line, the smaller one swaying very slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | late morning on an Okinawan shore; a Ryukyu house with a red-tile hipped roof and white mortar seams, a shisa pair on the ridge, sits behind a curved coral-stone wall; hibiscus hedges fill in flower by flower; clear emerald shallows run over darker reef patches to low green islands; the ghost beaches a yellow sea kayak and strolls up the sand in red sunglasses, leaving footprints one at a time. Moving: the ghost (1, steps up from the kayak), a crab (1, sidesteps), 3 small glints on the water, 2 small clouds drifting, 1 hibiscus opening. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint red hibiscus flowers rest in the bottom-right corner above a soft emerald wave line, the smaller one swaying very slowly; the middle stays empty. | always on |
| `scene`: late morning on an Okinawan shore; a Ryukyu house with a red-tile hipped roof and white mortar seams, a shisa pair on the ridge, sits behind a curved coral-stone wall; hibiscus hedges fill in flower by flower; clear emerald shallows run over darker reef patches to low green islands; the ghost beaches a yellow sea kayak and strolls up the sand in red sunglasses, leaving footprints one at a time. Moving: the ghost (1, steps up from the kayak), a crab (1, sidesteps), 3 small glints on the water, 2 small clouds drifting, 1 hibiscus opening. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `okinawa`.
- **From a zip:** Settings → Display → Install theme → upload `okinawa.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
