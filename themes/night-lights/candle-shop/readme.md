# 🕯️ Candle Shop

Rose wax and brass candlelight in a plum-dark little shop. Light mode is soft linen with deep rose.

![Candle Shop: dark and light colors, chat, art and idle scene](../../../docs/cards/candle-shop.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CANDLE SHOP CREW |
| Text font | Newsreader (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Newsreader + Inconsolata | `styles/fonts/` |
| Bot name | CANDLE SHOP CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint brass chamberstick with a lit rose taper stands beside a sage wax jar in the bottom-right corner, its one small flame flickering softly, and a short shelf of three unlit jars sits low on the left; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a small candle shop after dark, with three shelves of wax jars in rose, cream, sage, lilac and amber (four of them lit), a wooden counter with a wrapped parcel, three lit pillar candles and three tapers, an arched window onto a crescent moon and a hanging bulb; every glow is a still gradient; the ghost floats in carrying a brass chamberstick. Only the three counter flames and one wisp move. Moving: 3 pillar flames flicker (8 px each), 1 smoke wisp curls up from a snuffed taper, the ghost's taper flame flickers (1), the ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint brass chamberstick with a lit rose taper stands beside a sage wax jar in the bottom-right corner, its one small flame flickering softly, and a short shelf of three unlit jars sits low on the left; the middle stays empty. | always on |
| `scene`: a small candle shop after dark, with three shelves of wax jars in rose, cream, sage, lilac and amber (four of them lit), a wooden counter with a wrapped parcel, three lit pillar candles and three tapers, an arched window onto a crescent moon and a hanging bulb; every glow is a still gradient; the ghost floats in carrying a brass chamberstick. Only the three counter flames and one wisp move. Moving: 3 pillar flames flicker (8 px each), 1 smoke wisp curls up from a snuffed taper, the ghost's taper flame flickers (1), the ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `candle-shop`.
- **From a zip:** Settings → Display → Install theme → upload `candle-shop.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
