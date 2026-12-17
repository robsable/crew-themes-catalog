# ⭐ Star Anise

Rust-brown eight-point pods and amber seeds on smoky mountain dusk. Light mode is rice paper with deep mahogany.

![Star Anise: dark and light colors, chat, art and idle scene](../../../docs/cards/star-anise.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ANISE CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Source Code Pro | `styles/fonts/` |
| Bot name | ANISE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few faint star anise pods rest in the bottom-right corner, with one soft amber mote glowing above them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | misty karst hills fade in behind a wooden stall with a curved tiled roof; dark clay jars line the shelves one by one; two round bamboo trays fill with drying star anise pods; a paper lantern glows (static glow) and a sack of pods sits beside a little clay stove with a kettle; the ghost floats in holding one big pod. Moving: 9 pods (appear one at a time), 2 steam curls from the kettle, 3 amber motes (slow drift), the lantern tassel (tiny sway). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A few faint star anise pods rest in the bottom-right corner, with one soft amber mote glowing above them; the middle stays empty. | always on |
| `scene`: misty karst hills fade in behind a wooden stall with a curved tiled roof; dark clay jars line the shelves one by one; two round bamboo trays fill with drying star anise pods; a paper lantern glows (static glow) and a sack of pods sits beside a little clay stove with a kettle; the ghost floats in holding one big pod. Moving: 9 pods (appear one at a time), 2 steam curls from the kettle, 3 amber motes (slow drift), the lantern tassel (tiny sway). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `star-anise`.
- **From a zip:** Settings → Display → Install theme → upload `star-anise.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
