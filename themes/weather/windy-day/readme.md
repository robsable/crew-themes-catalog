# 🪁 Windy Day

Kite-sky blue on a dusky olive wheat field. Light mode is a bright, breezy hayfield.

![Windy Day: dark and light colors, chat, art and idle scene](../../../docs/cards/windy-day.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | WINDY DAY CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + DM Mono | `styles/fonts/` |
| Bot name | WINDY DAY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A breezy hayfield in the corners: wheat stalks lean with the wind in the bottom-right corner, a small red kite with a blue-bowed tail flies faintly in the top-right on a long string and sways in the wind, and two leaves drift slowly along the bottom of the window from left to right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | The ghost walks onto the hill and the kite climbs step by step to the top right, its tail unrolling; two sheets fill out on the washing line; four leaves tumble across; the pinwheel spins. Moving: 1 kite (gentle bob), 1 pinwheel, 4 leaves, 2 sheets sway. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A breezy hayfield in the corners: wheat stalks lean with the wind in the bottom-right corner, a small red kite with a blue-bowed tail flies faintly in the top-right on a long string and sways in the wind, and two leaves drift slowly along the bottom of the window from left to right; the middle stays empty. | always on |
| `scene`: The ghost walks onto the hill and the kite climbs step by step to the top right, its tail unrolling; two sheets fill out on the washing line; four leaves tumble across; the pinwheel spins. Moving: 1 kite (gentle bob), 1 pinwheel, 4 leaves, 2 sheets sway. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `windy-day`.
- **From a zip:** Settings → Display → Install theme → upload `windy-day.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
