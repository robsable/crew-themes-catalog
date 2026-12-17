# 🏺 Café de Olla

Terracotta clay on a cobalt tile night, with marigold. Light mode is lime-washed adobe with deep fired clay.

![Café de Olla: dark and light colors, chat, art and idle scene](../../../docs/cards/cafe-de-olla.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | OLLA CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + Red Hat Mono | `styles/fonts/` |
| Bot name | OLLA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A village kitchen at the edges: a faint row of cobalt tile diamonds runs along the bottom, three marigolds rest in the bottom-right corner, and one hearth ember glows softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a village kitchen at night. On an adobe hearth faced with cobalt and white tiles, a wood fire glows under a clay olla with a cinnamon stick in it; clay jarritos hang from a peg rail above; on the wooden table two jarritos wait beside cones of piloncillo and cinnamon sticks. Marigolds bloom in a pot on the night window sill and a hummingbird hovers in to them; the ghost floats in holding a jarrito with a cinnamon stick. Moving: 3 fire tips flicker, 3 steam puffs fade in once each, 1 jarrito fills once, 1 hummingbird hovers in (wings blur). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A village kitchen at the edges: a faint row of cobalt tile diamonds runs along the bottom, three marigolds rest in the bottom-right corner, and one hearth ember glows softly now and then; the middle stays empty. | always on |
| `scene`: a village kitchen at night. On an adobe hearth faced with cobalt and white tiles, a wood fire glows under a clay olla with a cinnamon stick in it; clay jarritos hang from a peg rail above; on the wooden table two jarritos wait beside cones of piloncillo and cinnamon sticks. Marigolds bloom in a pot on the night window sill and a hummingbird hovers in to them; the ghost floats in holding a jarrito with a cinnamon stick. Moving: 3 fire tips flicker, 3 steam puffs fade in once each, 1 jarrito fills once, 1 hummingbird hovers in (wings blur). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cafe-de-olla`.
- **From a zip:** Settings → Display → Install theme → upload `cafe-de-olla.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
