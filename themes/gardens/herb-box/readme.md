# 🌿 Herb Box

Terracotta and basil green on a teal kitchen at dawn. Light mode is fresh linen with clay red.

![Herb Box: dark and light colors, chat, art and idle scene](../../../docs/cards/herb-box.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | HERB BOX CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Inconsolata | `styles/fonts/` |
| Bot name | HERB BOX CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | herb-box. A faint basil plant grows up from the bottom-right corner and one small sprig beside it sways slowly; the counter edge is a faint band along the bottom; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a tiled kitchen at dawn; through the window the rooftops sit under a violet-to-peach sky; a wooden window box fills with basil, rosemary, flowering chives, mint and parsley with two tiny plant labels; on the counter a cutting board, a mortar and pestle, a seedling pot and a teapot; a pendant lamp glows; the ghost floats in holding a little pot of basil. Moving: 3 herb sprigs sway, 1 steam wisp rises from the teapot, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: herb-box. A faint basil plant grows up from the bottom-right corner and one small sprig beside it sways slowly; the counter edge is a faint band along the bottom; the middle stays empty. | always on |
| `scene`: a tiled kitchen at dawn; through the window the rooftops sit under a violet-to-peach sky; a wooden window box fills with basil, rosemary, flowering chives, mint and parsley with two tiny plant labels; on the counter a cutting board, a mortar and pestle, a seedling pot and a teapot; a pendant lamp glows; the ghost floats in holding a little pot of basil. Moving: 3 herb sprigs sway, 1 steam wisp rises from the teapot, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `herb-box`.
- **From a zip:** Settings → Display → Install theme → upload `herb-box.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
