# 🏮 Beijing

Palace red and hutong grey on a snowy winter dusk. Light mode is a crisp blue-sky morning.

![Beijing: dark and light colors, chat, art and idle scene](../../../docs/cards/beijing.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BEIJING CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Inconsolata | `styles/fonts/` |
| Bot name | BEIJING CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint red lanterns hang in the bottom-right corner and sway very slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a hutong lane on a winter dusk; a long red wall with a golden tiled cap and bare trees sits behind (generic, not any palace); grey brick courtyard houses with tiled roofs fill in and snow settles on the ridges; red lacquered gates and red lanterns glow; a tricycle cart full of tanghulu sticks parks under a lamp; the ghost floats in with a tanghulu stick. Moving: a few snowflakes fall in a small band at the top (12), 2 lanterns sway, 1 cat walks along a roof ridge, 3 pigeons circle. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint red lanterns hang in the bottom-right corner and sway very slowly; the middle stays empty. | always on |
| `scene`: a hutong lane on a winter dusk; a long red wall with a golden tiled cap and bare trees sits behind (generic, not any palace); grey brick courtyard houses with tiled roofs fill in and snow settles on the ridges; red lacquered gates and red lanterns glow; a tricycle cart full of tanghulu sticks parks under a lamp; the ghost floats in with a tanghulu stick. Moving: a few snowflakes fall in a small band at the top (12), 2 lanterns sway, 1 cat walks along a roof ridge, 3 pigeons circle. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `beijing`.
- **From a zip:** Settings → Display → Install theme → upload `beijing.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
