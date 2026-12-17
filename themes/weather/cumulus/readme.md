# ☁️ Cumulus

Meadow green on deep afternoon blue, with big white clouds. Light mode is a clear summer sky.

![Cumulus: dark and light colors, chat, art and idle scene](../../../docs/cards/cumulus.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CUMULUS CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Inconsolata | `styles/fonts/` |
| Bot name | CUMULUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A summer afternoon sky: two faint fair-weather clouds drift very slowly across the upper right, a soft meadow-green hill line rests along the bottom with a few daisies, and a faint paper airplane sits still in the bottom-right corner; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | The ghost sits on the hill looking up; one fair-weather cloud builds puff by puff until it becomes a bunny; a paper plane loops up from the ghost and glides; the cloud's shadow slides slowly over the far hill. Moving: 1 cloud (puffs fade in), 1 paper plane, 1 small shadow. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A summer afternoon sky: two faint fair-weather clouds drift very slowly across the upper right, a soft meadow-green hill line rests along the bottom with a few daisies, and a faint paper airplane sits still in the bottom-right corner; the middle stays empty. | always on |
| `scene`: The ghost sits on the hill looking up; one fair-weather cloud builds puff by puff until it becomes a bunny; a paper plane loops up from the ghost and glides; the cloud's shadow slides slowly over the far hill. Moving: 1 cloud (puffs fade in), 1 paper plane, 1 small shadow. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cumulus`.
- **From a zip:** Settings → Display → Install theme → upload `cumulus.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
