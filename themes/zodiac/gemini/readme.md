# ♊ Gemini

Lemon and sky blue on deep slate, a breezy kite day. Light mode is a pale open sky.

![Gemini: dark and light colors, chat, art and idle scene](../../../docs/cards/gemini.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GEMINI CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Space Mono | `styles/fonts/` |
| Bot name | GEMINI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint pair of Gemini twin stick figures hangs low on the right, and a small lemon-and-sky kite sways gently in the bottom-right corner; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the Gemini twins draw their two stick figures once in the bright sky on the right, then hold still; puffy clouds and wind curls fill a pale blue day over a soft green hill with daisies and a pinwheel; a lemon kite and a sky-blue kite climb, and their strings cross in a little tangle; the ghost and its small twin buddy each hold one string. Moving: the two kites bob, their ribbon tails flutter, the pinwheel turns. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint pair of Gemini twin stick figures hangs low on the right, and a small lemon-and-sky kite sways gently in the bottom-right corner; the middle stays empty. | always on |
| `scene`: the Gemini twins draw their two stick figures once in the bright sky on the right, then hold still; puffy clouds and wind curls fill a pale blue day over a soft green hill with daisies and a pinwheel; a lemon kite and a sky-blue kite climb, and their strings cross in a little tangle; the ghost and its small twin buddy each hold one string. Moving: the two kites bob, their ribbon tails flutter, the pinwheel turns. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `gemini`.
- **From a zip:** Settings → Display → Install theme → upload `gemini.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
