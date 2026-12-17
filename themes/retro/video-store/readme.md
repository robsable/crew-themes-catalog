# 📼 Video Store

Royal blue walls and sunny yellow signs on midnight navy. Light mode is pale blue paper with royal blue.

![Video Store: dark and light colors, chat, art and idle scene](../../../docs/cards/video-store.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | VIDEO CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + DM Mono | `styles/fonts/` |
| Bot name | VIDEO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet store corner: two faint tape cases, one pale blue and one yellow, lean together in the bottom-right corner, and one small sparkle glints above them now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a neighbourhood video store on a Friday night; shelves of tapes under plain signs fill in row by row; a wooden counter with a returns slot, a VCR and a small TV; a yellow rewind sign lights up above it; the ghost floats in by the shelves holding up its membership card. Moving: the last tape slides onto the shelf, the rewind sign blinks, the VCR clock blinks and the TV timer ticks. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet store corner: two faint tape cases, one pale blue and one yellow, lean together in the bottom-right corner, and one small sparkle glints above them now and then; the middle stays empty. | always on |
| `scene`: a neighbourhood video store on a Friday night; shelves of tapes under plain signs fill in row by row; a wooden counter with a returns slot, a VCR and a small TV; a yellow rewind sign lights up above it; the ghost floats in by the shelves holding up its membership card. Moving: the last tape slides onto the shelf, the rewind sign blinks, the VCR clock blinks and the TV timer ticks. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `video-store`.
- **From a zip:** Settings → Display → Install theme → upload `video-store.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
