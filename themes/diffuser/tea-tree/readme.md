# 🌱 Tea Tree

True leaf green and fluffy cream blooms on cool bush shade. Light mode is clean pale green with deep leaf green.

![Tea Tree: dark and light colors, chat, art and idle scene](../../../docs/cards/tea-tree.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TEA TREE CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Source Code Pro | `styles/fonts/` |
| Bot name | TEA TREE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the bottom-right corner above the message box, the oil's own items sit in front of a small glass sphere diffuser with a soft mist column; now and then a puff drifts up from the nozzle. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a tiled bush-cabin washroom at first light; pale paperbark trees stand by a lagoon outside the window; rolled towels sit on a shelf, a potted tea tree blooms in the corner and river stones and a cut sprig sit by the diffuser; the ghost floats in holding a flowering sprig, the diffuser lights leaf green and a cool, clean mist slowly fills the room. Cost: about 110 small soft puffs, each fading in once and then staying; no full-screen layer moves or fades. Moving: ghost bob (1), 4 plume puffs, mist puffs (about 110, once each), 1 water drop from the sprig glass, 3 sparkles. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the bottom-right corner above the message box, the oil's own items sit in front of a small glass sphere diffuser with a soft mist column; now and then a puff drifts up from the nozzle. The middle stays empty. | always on |
| `scene`: a tiled bush-cabin washroom at first light; pale paperbark trees stand by a lagoon outside the window; rolled towels sit on a shelf, a potted tea tree blooms in the corner and river stones and a cut sprig sit by the diffuser; the ghost floats in holding a flowering sprig, the diffuser lights leaf green and a cool, clean mist slowly fills the room. Cost: about 110 small soft puffs, each fading in once and then staying; no full-screen layer moves or fades. Moving: ghost bob (1), 4 plume puffs, mist puffs (about 110, once each), 1 water drop from the sprig glass, 3 sparkles. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `tea-tree`.
- **From a zip:** Settings → Display → Install theme → upload `tea-tree.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
