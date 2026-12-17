# 🫖 Oolong

Golden oolong amber over a Fujian hillside at sunset. Light mode is rice paper with honey brown.

![Oolong: dark and light colors, chat, art and idle scene](../../../docs/cards/oolong.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | OOLONG CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + Inconsolata | `styles/fonts/` |
| Bot name | OOLONG CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A tea table at the edges: two porcelain tasting cups and three curled oolong leaves rest in the bottom-right corner, and one curl of steam rises and fades over the full cup now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a pavilion on a Fujian hillside at sunset; tea rows curve along terraces below rock cliffs and soft mist; a red lantern hangs from the eave; a clay kettle simmers on the slatted tea table; the ghost tips a gaiwan and pours amber oolong into a glass pitcher; a sparrow hops along the edge. Moving: 1 pouring stream, the pitcher and 3 cups fill (one at a time), 4 steam puffs (each fades in once), the lantern tassel (small sway), the sparrow (1 hop). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A tea table at the edges: two porcelain tasting cups and three curled oolong leaves rest in the bottom-right corner, and one curl of steam rises and fades over the full cup now and then; the middle stays empty. | always on |
| `scene`: a pavilion on a Fujian hillside at sunset; tea rows curve along terraces below rock cliffs and soft mist; a red lantern hangs from the eave; a clay kettle simmers on the slatted tea table; the ghost tips a gaiwan and pours amber oolong into a glass pitcher; a sparrow hops along the edge. Moving: 1 pouring stream, the pitcher and 3 cups fill (one at a time), 4 steam puffs (each fades in once), the lantern tassel (small sway), the sparrow (1 hop). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `oolong`.
- **From a zip:** Settings → Display → Install theme → upload `oolong.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
