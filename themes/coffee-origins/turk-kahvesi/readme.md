# ☕ Türk Kahvesi

Turquoise tile on deep teal ink, warmed by copper and rose lokum. Light mode is pale tile white with deep turquoise.

![Türk Kahvesi: dark and light colors, chat, art and idle scene](../../../docs/cards/turk-kahvesi.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KAHVE CREW |
| Text font | Crimson Pro (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Crimson Pro + IBM Plex Mono | `styles/fonts/` |
| Bot name | KAHVE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A tiled wall at the edges: a faint row of turquoise tiles runs along the bottom, three tile flowers rest in the bottom-right corner, and one copper glint glows softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a small sand-coffee stall at home. Under a band of turquoise wall tiles, a copper tray of hot sand glows over a low flame, and three copper cezves sit sunk in the sand; on the shelf wait empty cups and two more cezves; on a round copper tray a cup of coffee is served with a glass of water and a plate of rose lokum. A grey tabby cat walks in along the counter; the ghost floats in holding a cezve by its long handle. Moving: foam rises in 2 cezves once, 3 steam puffs fade in once each, 3 small flame tips flicker, 1 cup fills once, 1 cat walks in. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A tiled wall at the edges: a faint row of turquoise tiles runs along the bottom, three tile flowers rest in the bottom-right corner, and one copper glint glows softly now and then; the middle stays empty. | always on |
| `scene`: a small sand-coffee stall at home. Under a band of turquoise wall tiles, a copper tray of hot sand glows over a low flame, and three copper cezves sit sunk in the sand; on the shelf wait empty cups and two more cezves; on a round copper tray a cup of coffee is served with a glass of water and a plate of rose lokum. A grey tabby cat walks in along the counter; the ghost floats in holding a cezve by its long handle. Moving: foam rises in 2 cezves once, 3 steam puffs fade in once each, 3 small flame tips flicker, 1 cup fills once, 1 cat walks in. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `turk-kahvesi`.
- **From a zip:** Settings → Display → Install theme → upload `turk-kahvesi.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
