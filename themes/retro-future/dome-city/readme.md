# 🌙 Dome City

Lilac and moon silver, glass domes full of gardens under a hanging Earth. Light mode is pale lilac glass with deep violet.

![Dome City: dark and light colors, chat, art and idle scene](../../../docs/cards/dome-city.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DOME CITY CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Martian Mono | `styles/fonts/` |
| Bot name | DOME CITY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint glass dome rises from the bottom-right corner with a soft highlight on its curve and three small stars above it; now and then one star twinkles and a tower light glows inside; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a lunar plain of silver dust and craters under a lilac-black sky, Earth hanging in the corner with a static glow; five glass domes with lawns, round trees and slim saucer-topped towers stand in a row, joined by glass walkway tubes; tower windows light one at a time (static steps); a bubble-top moon rover rolls along between the craters; the ghost stands on the dust in a bubble helmet. Moving: the rover (1, slow roll in and out), the helmet antenna light (1 blink), 1 star twinkle. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint glass dome rises from the bottom-right corner with a soft highlight on its curve and three small stars above it; now and then one star twinkles and a tower light glows inside; the middle stays empty. | always on |
| `scene`: a lunar plain of silver dust and craters under a lilac-black sky, Earth hanging in the corner with a static glow; five glass domes with lawns, round trees and slim saucer-topped towers stand in a row, joined by glass walkway tubes; tower windows light one at a time (static steps); a bubble-top moon rover rolls along between the craters; the ghost stands on the dust in a bubble helmet. Moving: the rover (1, slow roll in and out), the helmet antenna light (1 blink), 1 star twinkle. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `dome-city`.
- **From a zip:** Settings → Display → Install theme → upload `dome-city.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
