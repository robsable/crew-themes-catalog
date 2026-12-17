# 🐍 Snake

Glowing ember orange and jade tea green at sunset for the wise Fire Snake. Light mode is warm apricot paper.

![Snake: dark and light colors, chat, art and idle scene](../../../docs/cards/snake.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SNAKE CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Martian Mono | `styles/fonts/` |
| Bot name | SNAKE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two short rows of round jade tea bushes sit faintly in the bottom-right corner under a low ember sun half hidden behind them, a soft ridge line runs along the bottom, and now and then a single tea leaf drifts down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a big ember sun sinks behind two hills; rows of round tea bushes fill the slopes one by one; a jade snake with ember spots winds along between the rows, lifts its round head and smiles; the ghost floats in wearing a snake scarf. Moving: the snake's head sways gently, the sun glow deepens, one tea leaf drifts. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two short rows of round jade tea bushes sit faintly in the bottom-right corner under a low ember sun half hidden behind them, a soft ridge line runs along the bottom, and now and then a single tea leaf drifts down; the middle stays empty. | always on |
| `scene`: a big ember sun sinks behind two hills; rows of round tea bushes fill the slopes one by one; a jade snake with ember spots winds along between the rows, lifts its round head and smiles; the ghost floats in wearing a snake scarf. Moving: the snake's head sways gently, the sun glow deepens, one tea leaf drifts. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `snake`.
- **From a zip:** Settings → Display → Install theme → upload `snake.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
