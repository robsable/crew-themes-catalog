# 🟢 Jade

Pale celadon jade on deep forest. Light mode is a polished green stone.

![Jade: dark and light colors, chat, art and idle scene](../../../docs/cards/jade.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | JADE CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | IBM Plex Mono (400, 600; one file per weight) |
| Code colors | everforest-dark (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + IBM Plex Mono | `styles/fonts/` |
| Bot name | JADE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A couple of smooth glowing jade pebbles rest in the bottom-right corner and two little grass tufts sit in the bottom-left corner, while soft pale-green and sunlit glints twinkle slowly near the edges; the middle stays quiet. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A misty river valley: smooth jade stones glow in the stream, bamboo grows tall, a carved jade disc catches the sun as mist lifts. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A couple of smooth glowing jade pebbles rest in the bottom-right corner and two little grass tufts sit in the bottom-left corner, while soft pale-green and sunlit glints twinkle slowly near the edges; the middle stays quiet. | always on |
| `scene`: A misty river valley: smooth jade stones glow in the stream, bamboo grows tall, a carved jade disc catches the sun as mist lifts. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `jade`.
- **From a zip:** Settings → Display → Install theme → upload `jade.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
