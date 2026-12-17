# 🏛️ Lincoln Memorial

Marble white over a reflecting pool at night. Light mode is soft marble with deep capital blue.

![Lincoln Memorial: dark and light colors, chat, art and idle scene](../../../docs/cards/lincoln-memorial.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MEMORIAL CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + Source Code Pro | `styles/fonts/` |
| Bot name | MEMORIAL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint marble colonnade rests in the lower right corner, eight columns under a plain entablature, with one small star above it that glows and dims very slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a still night with stars and a crescent moon; rows of elms fill in on each side; the marble memorial rises on its steps with twelve columns and warm light inside; the long reflecting pool holds its mirror image; the ghost floats in, a quiet visitor holding a quill pen. Moving: small ripples cross the reflection (5), the lamps along the pool light up one by one (12). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint marble colonnade rests in the lower right corner, eight columns under a plain entablature, with one small star above it that glows and dims very slowly; the middle stays empty. | always on |
| `scene`: a still night with stars and a crescent moon; rows of elms fill in on each side; the marble memorial rises on its steps with twelve columns and warm light inside; the long reflecting pool holds its mirror image; the ghost floats in, a quiet visitor holding a quill pen. Moving: small ripples cross the reflection (5), the lamps along the pool light up one by one (12). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `lincoln-memorial`.
- **From a zip:** Settings → Display → Install theme → upload `lincoln-memorial.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
