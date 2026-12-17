# ⛵ Zanzibar

A dhow's sail against a coral dusk over turquoise shallows, framed in clove brown and carved teak. Light mode is warm coral-sand with deep turquoise.

![Zanzibar: dark and light colors, chat, art and idle scene](../../../docs/cards/zanzibar.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ZANZIBAR CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + IBM Plex Mono | `styles/fonts/` |
| Bot name | ZANZIBAR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint turquoise shoreline runs along the bottom edge, the hull and great lateen sail of a dhow rest low in the bottom-right corner, and one gold glint twinkles slowly on the water beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dusk on the Stone Town waterfront; the sun sinks to the sea horizon and lays a short gold path on the water; a lateen-rigged dhow sails into view with its great sail lit coral; the coral-plaster wall fills in with its balcony, green shutters and a carved teak door studded with brass; the windows light one by one; the turquoise shallows brighten toward the white sand and shells appear; the ghost walks the beach holding up a little carved toy dhow to match the real one. Moving: the ghost (1, walk then lifts the toy boat), the dhow (1, slow drift right), 1 gull gliding, 3 water glints, 2 stars twinkling. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint turquoise shoreline runs along the bottom edge, the hull and great lateen sail of a dhow rest low in the bottom-right corner, and one gold glint twinkles slowly on the water beside it; the middle stays empty. | always on |
| `scene`: dusk on the Stone Town waterfront; the sun sinks to the sea horizon and lays a short gold path on the water; a lateen-rigged dhow sails into view with its great sail lit coral; the coral-plaster wall fills in with its balcony, green shutters and a carved teak door studded with brass; the windows light one by one; the turquoise shallows brighten toward the white sand and shells appear; the ghost walks the beach holding up a little carved toy dhow to match the real one. Moving: the ghost (1, walk then lifts the toy boat), the dhow (1, slow drift right), 1 gull gliding, 3 water glints, 2 stars twinkling. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `zanzibar`.
- **From a zip:** Settings → Display → Install theme → upload `zanzibar.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
