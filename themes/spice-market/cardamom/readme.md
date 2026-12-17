# 🫛 Cardamom

Fresh green cardamom pods on misty hill-forest dark. Light mode is pale leaf green with deep pod green.

![Cardamom: dark and light colors, chat, art and idle scene](../../../docs/cards/cardamom.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CARDAMOM CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + Source Code Pro | `styles/fonts/` |
| Bot name | CARDAMOM CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A hill-estate drying shed at the edges: a faint misty hill line runs along the bottom, three plump green cardamom pods rest in the bottom-right corner, and one more pod rocks gently beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a drying shed on a hill estate in the Western Ghats at dusk, terracotta roof tiles above and misty green hills rolling behind; two bamboo drying trays on trestles are spread with green pods, a jute sack overflows beside a clay stove with a steel kettle; the ghost floats in holding a split pod. Moving: pods appear one by one on the right tray (1), 2 steam wisps rise from the kettle, 3 pale green motes drift, the stove embers flicker (1, tiny). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A hill-estate drying shed at the edges: a faint misty hill line runs along the bottom, three plump green cardamom pods rest in the bottom-right corner, and one more pod rocks gently beside them; the middle stays empty. | always on |
| `scene`: a drying shed on a hill estate in the Western Ghats at dusk, terracotta roof tiles above and misty green hills rolling behind; two bamboo drying trays on trestles are spread with green pods, a jute sack overflows beside a clay stove with a steel kettle; the ghost floats in holding a split pod. Moving: pods appear one by one on the right tray (1), 2 steam wisps rise from the kettle, 3 pale green motes drift, the stove embers flicker (1, tiny). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cardamom`.
- **From a zip:** Settings → Display → Install theme → upload `cardamom.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
