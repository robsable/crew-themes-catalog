# 🛏️ Quilt

Patchwork sage, rose, mustard and cornflower on evening slate. Light mode is muslin cream with deep sage.

![Quilt: dark and light colors, chat, art and idle scene](../../../docs/cards/quilt.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | QUILT CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Victor Mono | `styles/fonts/` |
| Bot name | QUILT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint corner of patchwork, pinwheel, star and nine-patch blocks with a navy binding, rests in the bottom-right corner and runs off the edges; the middle stays empty and nothing moves. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a sewing room in the evening; a finished patchwork quilt of pinwheel, star, nine-patch and hourglass blocks hangs on a rod; a big wooden hoop on a stand holds the next quilt mid-stitch; a pincushion, three spools and a stack of folded fat quarters wait on the table; the ghost floats in wearing a thimble as a hat. Moving: the needle dips and pulls a running stitch, the thread follows. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint corner of patchwork, pinwheel, star and nine-patch blocks with a navy binding, rests in the bottom-right corner and runs off the edges; the middle stays empty and nothing moves. | always on |
| `scene`: a sewing room in the evening; a finished patchwork quilt of pinwheel, star, nine-patch and hourglass blocks hangs on a rod; a big wooden hoop on a stand holds the next quilt mid-stitch; a pincushion, three spools and a stack of folded fat quarters wait on the table; the ghost floats in wearing a thimble as a hat. Moving: the needle dips and pulls a running stitch, the thread follows. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `quilt`.
- **From a zip:** Settings → Display → Install theme → upload `quilt.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
