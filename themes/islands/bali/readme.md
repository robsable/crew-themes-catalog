# 🌾 Bali

Young-rice green terraces in a rose-and-peach dawn mist, with frangipani white. Light mode is pale paddy-water cream with deep rice green.

![Bali: dark and light colors, chat, art and idle scene](../../../docs/cards/bali.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BALI CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Inconsolata | `styles/fonts/` |
| Bot name | BALI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint rice-terrace lines step along the bottom edge, the silhouette of a split temple gate stands low in the bottom-right corner, and two frangipani flowers rest beside it, one slowly brightening and fading; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a misty dawn in the uplands; a soft volcano cone and the sun float above the haze; a split temple gate and coconut palms stand as far silhouettes on the ridge; rice terraces fill in tier by tier down the hill, some flooded and holding the pink sky; mist lies in static bands between the tiers; a frangipani tree opens its white flowers one at a time; two paddy ducks waddle along a bund; the ghost in a straw hat walks the dashed path between the paddies. Moving: the ghost (1, walk in three steps), 2 ducks (waddle), 2 frangipani flowers drifting down, the sun (1, slow rise), 3 small water glints on the flooded tiers. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint rice-terrace lines step along the bottom edge, the silhouette of a split temple gate stands low in the bottom-right corner, and two frangipani flowers rest beside it, one slowly brightening and fading; the middle stays empty. | always on |
| `scene`: a misty dawn in the uplands; a soft volcano cone and the sun float above the haze; a split temple gate and coconut palms stand as far silhouettes on the ridge; rice terraces fill in tier by tier down the hill, some flooded and holding the pink sky; mist lies in static bands between the tiers; a frangipani tree opens its white flowers one at a time; two paddy ducks waddle along a bund; the ghost in a straw hat walks the dashed path between the paddies. Moving: the ghost (1, walk in three steps), 2 ducks (waddle), 2 frangipani flowers drifting down, the sun (1, slow rise), 3 small water glints on the flooded tiers. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `bali`.
- **From a zip:** Settings → Display → Install theme → upload `bali.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
