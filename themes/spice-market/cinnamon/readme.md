# 🪵 Cinnamon

Warm cinnamon bark and sunset amber on deep coast-dark brown. Light mode is soft bark cream with deep cinnamon.

![Cinnamon: dark and light colors, chat, art and idle scene](../../../docs/cards/cinnamon.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CINNAMON CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + Courier Prime | `styles/fonts/` |
| Bot name | CINNAMON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A coast verandah at sunset at the edges: a faint calm sea line runs along the bottom, three rolled cinnamon quills rest in the bottom-right corner, and a small low sun glows softly beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a wooden verandah on the Sri Lankan coast at sunset, the sun low over a calm sea and palms leaning in; cinnamon quills dry in tiers on two pole racks, tied bundles and a few bark curls rest on a woven mat, a clay teapot and cup on the floor; the ghost floats in holding a bundle of three quills. Moving: one more quill is laid on the small rack (1), 2 steam wisps rise from the cup, 3 warm motes drift, 1 tiny distant bird glides across the sky. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A coast verandah at sunset at the edges: a faint calm sea line runs along the bottom, three rolled cinnamon quills rest in the bottom-right corner, and a small low sun glows softly beside them; the middle stays empty. | always on |
| `scene`: a wooden verandah on the Sri Lankan coast at sunset, the sun low over a calm sea and palms leaning in; cinnamon quills dry in tiers on two pole racks, tied bundles and a few bark curls rest on a woven mat, a clay teapot and cup on the floor; the ghost floats in holding a bundle of three quills. Moving: one more quill is laid on the small rack (1), 2 steam wisps rise from the cup, 3 warm motes drift, 1 tiny distant bird glides across the sky. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cinnamon`.
- **From a zip:** Settings → Display → Install theme → upload `cinnamon.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
