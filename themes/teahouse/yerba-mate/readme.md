# 🧉 Yerba Mate

Fresh yerba green on dark gourd olive. Light mode is a sunlit whitewashed patio wall.

![Yerba Mate: dark and light colors, chat, art and idle scene](../../../docs/cards/yerba-mate.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MATE CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + DM Mono | `styles/fonts/` |
| Bot name | MATE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A patio at dusk at the edges: a faint row of terracotta tiles runs along the bottom, bougainvillea blooms and leaves rest in the bottom-right corner, and one more bloom glows softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dusk on an Argentine patio with a terracotta floor, a low whitewashed wall and a wooden pergola; bougainvillea blooms open along the beam one by one and the wall lantern warms up; a steel termo and a gourd wait on the table and the gourd fills with green yerba; a rufous hornero hops along the wall below its mud-oven nest; the ghost floats in holding its own gourd. Moving: 9 blooms (fade in once), 3 steam puffs (fade in once), 1 gourd fill, 1 hornero (small hop). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A patio at dusk at the edges: a faint row of terracotta tiles runs along the bottom, bougainvillea blooms and leaves rest in the bottom-right corner, and one more bloom glows softly now and then; the middle stays empty. | always on |
| `scene`: dusk on an Argentine patio with a terracotta floor, a low whitewashed wall and a wooden pergola; bougainvillea blooms open along the beam one by one and the wall lantern warms up; a steel termo and a gourd wait on the table and the gourd fills with green yerba; a rufous hornero hops along the wall below its mud-oven nest; the ghost floats in holding its own gourd. Moving: 9 blooms (fade in once), 3 steam puffs (fade in once), 1 gourd fill, 1 hornero (small hop). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `yerba-mate`.
- **From a zip:** Settings → Display → Install theme → upload `yerba-mate.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
