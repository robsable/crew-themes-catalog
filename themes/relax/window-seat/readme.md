# 🌧️ Window Seat

Misty rain blue on a slate-grey afternoon. Light mode is a cream cushion and soft paper.

![Window Seat: dark and light colors, chat, art and idle scene](../../../docs/cards/window-seat.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | WINDOW SEAT CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + IBM Plex Mono | `styles/fonts/` |
| Bot name | WINDOW SEAT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few faint rain drops rest on the glass at the right edge, and now and then another one slides slowly down past them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a grey-blue rainy afternoon through a three-pane bay window, with a misty tree line and soft rooftops; the cushioned window seat fills in, then two pillows, an open book and a cat curled asleep at the end; the ghost sits with a warm mug; the lamp on the side table clicks on and the room warms. Moving: 2 rain drops sliding down the glass (one at a time), the mug's 2 steam curls (1, a slow fade together), the cat's slow breathing (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A few faint rain drops rest on the glass at the right edge, and now and then another one slides slowly down past them; the middle stays empty. | always on |
| `scene`: a grey-blue rainy afternoon through a three-pane bay window, with a misty tree line and soft rooftops; the cushioned window seat fills in, then two pillows, an open book and a cat curled asleep at the end; the ghost sits with a warm mug; the lamp on the side table clicks on and the room warms. Moving: 2 rain drops sliding down the glass (one at a time), the mug's 2 steam curls (1, a slow fade together), the cat's slow breathing (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `window-seat`.
- **From a zip:** Settings → Display → Install theme → upload `window-seat.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
