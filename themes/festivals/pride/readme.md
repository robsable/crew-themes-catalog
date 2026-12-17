# 🏳️‍🌈 Pride

Rainbow ribbons on soft charcoal. Light mode is a bright parade morning.

![Pride: dark and light colors, chat, art and idle scene](../../../docs/cards/pride.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PRIDE CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | dracula (dark), one-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Fira Code | `styles/fonts/` |
| Bot name | PRIDE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A soft Progress-colour rainbow ribbon waves slowly along the bottom edge over a faint sunny glow; now and then a small heart floats up from a lower corner, sways and fades out. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | DAYTIME parade on a sunny street with a light blue sky: rainbow ribbons and streamers (Progress-flag colors) wave from poles and a float, confetti and hearts fall, bunting across the top; the ghost waves a small rainbow ribbon. Bright and welcoming, no night sky, no stars. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A soft Progress-colour rainbow ribbon waves slowly along the bottom edge over a faint sunny glow; now and then a small heart floats up from a lower corner, sways and fades out. | always on |
| `scene`: DAYTIME parade on a sunny street with a light blue sky: rainbow ribbons and streamers (Progress-flag colors) wave from poles and a float, confetti and hearts fall, bunting across the top; the ghost waves a small rainbow ribbon. Bright and welcoming, no night sky, no stars. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `pride`.
- **From a zip:** Settings → Display → Install theme → upload `pride.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
