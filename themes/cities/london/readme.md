# 🚌 London

Pillar-box red in river fog. Light mode is a rare sunny afternoon.

![London: dark and light colors, chat, art and idle scene](../../../docs/cards/london.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LONDON CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | dracula (dark), one-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + Fira Code | `styles/fonts/` |
| Bot name | LONDON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Soft river fog drifts slowly through both bottom corners and the upper-right corner, where a pale moon glows through the mist; a little street lamp glows over a red umbrella in the bottom-left and the bowler-hat ghost sits in the bottom-right beside a gently steaming teacup. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Fog rolls along the river, a red double-decker bus crosses a bridge, a clock tower glows, umbrellas pop open, then a teacup steams. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Soft river fog drifts slowly through both bottom corners and the upper-right corner, where a pale moon glows through the mist; a little street lamp glows over a red umbrella in the bottom-left and the bowler-hat ghost sits in the bottom-right beside a gently steaming teacup. | always on |
| `scene`: Fog rolls along the river, a red double-decker bus crosses a bridge, a clock tower glows, umbrellas pop open, then a teacup steams. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `london`.
- **From a zip:** Settings → Display → Install theme → upload `london.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
