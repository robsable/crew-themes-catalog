# 🌱 Nowruz

Fresh sabzeh lime on a deep lapis tile room, set for the first morning of spring. Light mode is a sunlit spring room with lapis blue.

![Nowruz: dark and light colors, chat, art and idle scene](../../../docs/cards/nowruz.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | NOWRUZ CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + IBM Plex Mono | `styles/fonts/` |
| Bot name | NOWRUZ CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint plate of sabzeh sprouts tied with a red ribbon rests in the bottom-right corner with three almond blossoms beside it; now and then a single petal drifts down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A lapis tile room on the first spring morning, almond blossom and swallows outside the arched window; on a crimson termeh cloth the haft-sin fills in one item at a time (mirror and candles, sabzeh with a red ribbon, goldfish bowl, painted eggs, apples, garlic, sumac, oleaster, hyacinth) while new sprouts grow and the hyacinth blooms. Moving: the ghost (float in, slow bob), 2 goldfish (swim), 2 candle flames (flicker). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint plate of sabzeh sprouts tied with a red ribbon rests in the bottom-right corner with three almond blossoms beside it; now and then a single petal drifts down; the middle stays empty. | always on |
| `scene`: A lapis tile room on the first spring morning, almond blossom and swallows outside the arched window; on a crimson termeh cloth the haft-sin fills in one item at a time (mirror and candles, sabzeh with a red ribbon, goldfish bowl, painted eggs, apples, garlic, sumac, oleaster, hyacinth) while new sprouts grow and the hyacinth blooms. Moving: the ghost (float in, slow bob), 2 goldfish (swim), 2 candle flames (flicker). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `nowruz`.
- **From a zip:** Settings → Display → Install theme → upload `nowruz.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
