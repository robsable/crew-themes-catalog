# 💡 Desk Lamp

One soft yellow lamp pool in a sleepy navy room, everything else in shadow. Light mode is pale lamplit paper with deep navy.

![Desk Lamp: dark and light colors, chat, art and idle scene](../../../docs/cards/desk-lamp.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DESK LAMP CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Red Hat Mono | `styles/fonts/` |
| Bot name | DESK LAMP CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint pool of soft yellow lamplight rests along the bottom-right corner with two tiny stars above it, and a third star twinkles slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a tiny room late at night, almost dark; the desk lamp clicks on and a soft yellow cone and pool of light warm the desk (static), everything else stays in deep navy shadow: a dim bookshelf, a clock with no numbers, a small window with a crescent moon and a few stars; then an open notebook with a pencil, a dim laptop with soft color blocks, two plain sticky notes and a sprig in a little pot appear one at a time; the sleepy ghost sits in the light holding a big mug. Moving: 2 steam curls from the mug, 1 tiny moth circling the lamp, 1 star twinkling. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint pool of soft yellow lamplight rests along the bottom-right corner with two tiny stars above it, and a third star twinkles slowly; the middle stays empty. | always on |
| `scene`: a tiny room late at night, almost dark; the desk lamp clicks on and a soft yellow cone and pool of light warm the desk (static), everything else stays in deep navy shadow: a dim bookshelf, a clock with no numbers, a small window with a crescent moon and a few stars; then an open notebook with a pencil, a dim laptop with soft color blocks, two plain sticky notes and a sprig in a little pot appear one at a time; the sleepy ghost sits in the light holding a big mug. Moving: 2 steam curls from the mug, 1 tiny moth circling the lamp, 1 star twinkling. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `desk-lamp`.
- **From a zip:** Settings → Display → Install theme → upload `desk-lamp.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
