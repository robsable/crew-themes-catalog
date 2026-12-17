# 🏟️ Colosseum

Honey travertine glowing against a violet Roman dusk. Light mode is warm stone paper with burnt honey.

![Colosseum: dark and light colors, chat, art and idle scene](../../../docs/cards/colosseum.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | COLOSSEUM CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + IBM Plex Mono | `styles/fonts/` |
| Bot name | COLOSSEUM CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint row of travertine arches sits low at the bottom right with one warm lamp glowing softly beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the four-level travertine arena, its broken side stepping down on the right, glows against a violet dusk; stone pines and cypresses line the old road and three street lamps are on; the ghost enjoys a pistachio and strawberry gelato. Moving: the arches light up level by level (about 26 small glows, one at a time), 5 swifts circle overhead, 3 first stars appear (the sky itself stays still: no full-screen fade). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint row of travertine arches sits low at the bottom right with one warm lamp glowing softly beside it; the middle stays empty. | always on |
| `scene`: the four-level travertine arena, its broken side stepping down on the right, glows against a violet dusk; stone pines and cypresses line the old road and three street lamps are on; the ghost enjoys a pistachio and strawberry gelato. Moving: the arches light up level by level (about 26 small glows, one at a time), 5 swifts circle overhead, 3 first stars appear (the sky itself stays still: no full-screen fade). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `colosseum`.
- **From a zip:** Settings → Display → Install theme → upload `colosseum.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
