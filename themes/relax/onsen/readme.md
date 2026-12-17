# ♨️ Onsen

Mineral jade on a snowy dusk indigo. Light mode is fresh snow with deep pine jade.

![Onsen: dark and light colors, chat, art and idle scene](../../../docs/cards/onsen.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ONSEN CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + Red Hat Mono | `styles/fonts/` |
| Bot name | ONSEN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint snowy pines stand in the bottom-right corner and now and then a small wisp of steam rises beside them and fades; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dusk settles over soft snowy ridges and the first stars come out; snow-laden pines and a low wooden fence frame an outdoor hot spring with snow-capped stone edges; two wooden post lanterns glow on, one at a time; a little tray with a cup of tea floats in; the ghost sinks in up to its cheeks with a folded towel on its head. Moving: 2 small steam wisps (one at a time), 1 ripple ring around the ghost (a slow fade). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint snowy pines stand in the bottom-right corner and now and then a small wisp of steam rises beside them and fades; the middle stays empty. | always on |
| `scene`: dusk settles over soft snowy ridges and the first stars come out; snow-laden pines and a low wooden fence frame an outdoor hot spring with snow-capped stone edges; two wooden post lanterns glow on, one at a time; a little tray with a cup of tea floats in; the ghost sinks in up to its cheeks with a folded towel on its head. Moving: 2 small steam wisps (one at a time), 1 ripple ring around the ghost (a slow fade). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `onsen`.
- **From a zip:** Settings → Display → Install theme → upload `onsen.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
