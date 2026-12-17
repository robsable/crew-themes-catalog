# 🔥 Campfire

Ember orange on a charcoal forest night. Light mode is warm birch paper with deep burnt orange.

![Campfire: dark and light colors, chat, art and idle scene](../../../docs/cards/campfire.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CAMPFIRE CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + Courier Prime | `styles/fonts/` |
| Bot name | CAMPFIRE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint campfire burns low in the bottom-right corner, its one flame flickering softly as an ember now and then drifts up, and a row of pine silhouettes runs along the bottom; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a forest clearing under a full sky of stars, ringed by pines; a stone fire ring with crossed logs burns in the middle, its warm light on the ground and air a still gradient; two log seats, a speckled camp mug and a canvas tent lit from inside sit around it; the ghost floats in toasting a marshmallow on a stick. The whole scene is still except the fire itself. Moving: the flame's 4 tongues flicker (one 70 px group), 4 embers rise in a small band just above it, the ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint campfire burns low in the bottom-right corner, its one flame flickering softly as an ember now and then drifts up, and a row of pine silhouettes runs along the bottom; the middle stays empty. | always on |
| `scene`: a forest clearing under a full sky of stars, ringed by pines; a stone fire ring with crossed logs burns in the middle, its warm light on the ground and air a still gradient; two log seats, a speckled camp mug and a canvas tent lit from inside sit around it; the ghost floats in toasting a marshmallow on a stick. The whole scene is still except the fire itself. Moving: the flame's 4 tongues flicker (one 70 px group), 4 embers rise in a small band just above it, the ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `campfire`.
- **From a zip:** Settings → Display → Install theme → upload `campfire.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
