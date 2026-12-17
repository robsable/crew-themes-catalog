# 🔴 Rooibos

Rooibos red on a Karoo-night brown. Light mode is a warm red-clay cream.

![Rooibos: dark and light colors, chat, art and idle scene](../../../docs/cards/rooibos.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ROOIBOS CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Red Hat Mono | `styles/fonts/` |
| Bot name | ROOIBOS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A Karoo sunset at the edges: a faint line of red sandstone ridges runs along the bottom, three rooibos shrubs rest in the bottom-right corner, and a small low sun glows softly beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | sunset from a South African stoep with a polished red floor, white posts and a sage tin roof; the sun sinks behind the red sandstone ridges of the Cederberg and rooibos shrubs fill the veld; a white enamel teapot and two blue-rimmed mugs fill up on the table; a meerkat pops up by the fence and stands sentinel; the ghost floats in holding an enamel mug. Moving: 3 steam puffs (fade in once), 2 mug fills, 1 meerkat (pops up once, then a head turn), 1 windpump wheel (slow turn). An aloe in a tin flowers on the stoep. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A Karoo sunset at the edges: a faint line of red sandstone ridges runs along the bottom, three rooibos shrubs rest in the bottom-right corner, and a small low sun glows softly beside them; the middle stays empty. | always on |
| `scene`: sunset from a South African stoep with a polished red floor, white posts and a sage tin roof; the sun sinks behind the red sandstone ridges of the Cederberg and rooibos shrubs fill the veld; a white enamel teapot and two blue-rimmed mugs fill up on the table; a meerkat pops up by the fence and stands sentinel; the ghost floats in holding an enamel mug. Moving: 3 steam puffs (fade in once), 2 mug fills, 1 meerkat (pops up once, then a head turn), 1 windpump wheel (slow turn). An aloe in a tin flowers on the stoep. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rooibos`.
- **From a zip:** Settings → Display → Install theme → upload `rooibos.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
