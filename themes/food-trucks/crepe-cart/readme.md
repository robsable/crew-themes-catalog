# 🥞 Crêpe Cart

Strawberry pink on dark chocolate. Light mode is strawberry cream.

![Crêpe Cart: dark and light colors, chat, art and idle scene](../../../docs/cards/crepe-cart.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CRÊPE CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Courier Prime | `styles/fonts/` |
| Bot name | CRÊPE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet cobbled lane at dusk: a short swag of string lights hangs in the top-right corner with two bulbs glowing softly, a faint row of cobbles runs along the bottom, and a striped awning edge with two strawberries rests in the bottom-right corner; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | string lights come on over a cobbled lane; the striped-awning crêpe cart rolls in and its lamp glows; batter spreads in a circle on the round griddle as the spreader turns; steam curls up; strawberries and chocolate jars fill the counter; the ghost appears at the window holding a folded crêpe cone. Moving: the spreader turning, 3 steam curls, the awning scallops fluttering. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet cobbled lane at dusk: a short swag of string lights hangs in the top-right corner with two bulbs glowing softly, a faint row of cobbles runs along the bottom, and a striped awning edge with two strawberries rests in the bottom-right corner; the middle stays empty. | always on |
| `scene`: string lights come on over a cobbled lane; the striped-awning crêpe cart rolls in and its lamp glows; batter spreads in a circle on the round griddle as the spreader turns; steam curls up; strawberries and chocolate jars fill the counter; the ghost appears at the window holding a folded crêpe cone. Moving: the spreader turning, 3 steam curls, the awning scallops fluttering. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `crepe-cart`.
- **From a zip:** Settings → Display → Install theme → upload `crepe-cart.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
