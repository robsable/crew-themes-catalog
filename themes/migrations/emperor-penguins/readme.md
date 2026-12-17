# 🐧 Emperor Penguins

Ear-patch lemon on deep polar-night black over teal twilight and sea ice. Light mode is crisp snow paper with deep lime.

![Emperor Penguins: dark and light colors, chat, art and idle scene](../../../docs/cards/emperor-penguins.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | EMPEROR CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Inconsolata | `styles/fonts/` |
| Bot name | EMPEROR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three faint emperor penguins walk a dotted trail over the ice in the bottom-right corner, and now and then a fourth walks up behind them to join the line; a small star twinkles above; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | polar twilight over frozen sea ice; stars come out above a teal sky with a pale lemon glow where the sun stays below the horizon; a dotted trail draws itself across the ice from the far horizon, and a long single-file line of emperor penguins walks it toward the colony, which fills in row by row in the shelter of a grounded iceberg's ice cliff; two penguins toboggan on their bellies and wind lines streak the snow; the ghost walks with the march, cradling an egg. Moving: the ghost (1), 1 penguin joining the line, 1 tobogganing penguin, the huddle shuffling, 2 twinkling stars. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three faint emperor penguins walk a dotted trail over the ice in the bottom-right corner, and now and then a fourth walks up behind them to join the line; a small star twinkles above; the middle stays empty. | always on |
| `scene`: polar twilight over frozen sea ice; stars come out above a teal sky with a pale lemon glow where the sun stays below the horizon; a dotted trail draws itself across the ice from the far horizon, and a long single-file line of emperor penguins walks it toward the colony, which fills in row by row in the shelter of a grounded iceberg's ice cliff; two penguins toboggan on their bellies and wind lines streak the snow; the ghost walks with the march, cradling an egg. Moving: the ghost (1), 1 penguin joining the line, 1 tobogganing penguin, the huddle shuffling, 2 twinkling stars. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `emperor-penguins`.
- **From a zip:** Settings → Display → Install theme → upload `emperor-penguins.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
