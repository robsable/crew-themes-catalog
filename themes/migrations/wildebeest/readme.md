# 🐃 Wildebeest

Dust gold over dark river-olive umber. Light mode is sunlit dust and straw with deep ochre.

![Wildebeest: dark and light colors, chat, art and idle scene](../../../docs/cards/wildebeest.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | WILDEBEEST CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Space Mono | `styles/fonts/` |
| Bot name | WILDEBEEST CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint line of wildebeest walks along a low dusty horizon in the bottom-right corner; now and then a new lead animal walks on ahead and fades into the dust; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a dusty afternoon on the Mara River; two long herd lines stream across the plain under a hazy sun and acacias; dust hangs over the herd (static glows); wildebeest plunge down the broken bank, one leaping, and swim across in a diagonal line of heads and horns; on the near bank they climb out and walk off in single file; the ghost watches from a rock with binoculars. Moving: the herd line (the lead animals step forward, 2 at a time), 1 leaping wildebeest, 6 swimmers drifting across, 2 climbers, 3 water glints, 3 birds. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint line of wildebeest walks along a low dusty horizon in the bottom-right corner; now and then a new lead animal walks on ahead and fades into the dust; the middle stays empty. | always on |
| `scene`: a dusty afternoon on the Mara River; two long herd lines stream across the plain under a hazy sun and acacias; dust hangs over the herd (static glows); wildebeest plunge down the broken bank, one leaping, and swim across in a diagonal line of heads and horns; on the near bank they climb out and walk off in single file; the ghost watches from a rock with binoculars. Moving: the herd line (the lead animals step forward, 2 at a time), 1 leaping wildebeest, 6 swimmers drifting across, 2 climbers, 3 water glints, 3 birds. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `wildebeest`.
- **From a zip:** Settings → Display → Install theme → upload `wildebeest.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
