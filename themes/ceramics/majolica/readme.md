# 🍋 Majolica

Ochre, saffron and copper green on manganese brown. Light mode is milky tin glaze with burnt ochre.

![Majolica: dark and light colors, chat, art and idle scene](../../../docs/cards/majolica.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MAJOLICA CREW |
| Text font | Crimson Pro (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Crimson Pro + Courier Prime | `styles/fonts/` |
| Bot name | MAJOLICA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the bottom-right corner the top of a painted majolica plate peeks up from the edge (orange rim, green leaf scroll, yellow rosette); now and then a soft glint crosses its glaze. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a painter's workshop at sunset; an arched window looks out on hills and cypresses; painted plates appear on the rack one at a time (orange rims, green leaf scrolls, yellow rosettes); the ghost paints a ring on a plate turning on the banding wheel; a brush jar, glaze pots and a tall pharmacy jar sit on the table; two swallows cross the window. Moving: 6 plates appearing one at a time (opacity), 1 painted ring drawing on (small stroke), 2 swallows (small), 2 sparkles (opacity). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the bottom-right corner the top of a painted majolica plate peeks up from the edge (orange rim, green leaf scroll, yellow rosette); now and then a soft glint crosses its glaze. The middle stays empty. | always on |
| `scene`: a painter's workshop at sunset; an arched window looks out on hills and cypresses; painted plates appear on the rack one at a time (orange rims, green leaf scrolls, yellow rosettes); the ghost paints a ring on a plate turning on the banding wheel; a brush jar, glaze pots and a tall pharmacy jar sit on the table; two swallows cross the window. Moving: 6 plates appearing one at a time (opacity), 1 painted ring drawing on (small stroke), 2 swallows (small), 2 sparkles (opacity). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `majolica`.
- **From a zip:** Settings → Display → Install theme → upload `majolica.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
