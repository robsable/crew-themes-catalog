# 🖍️ Chalkboard

Slate green and chalk white. Light mode is a cream notebook page. The ghost doodles in chalk when you step away.

![Chalkboard: dark and light colors, chat, art and idle scene](../../../docs/cards/chalkboard.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CHALK CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | kanagawa-wave (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Fira Code | `styles/fonts/` |
| Bot name | CHALK CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint chalk dust motes drift up slowly from a thin wooden chalk ledge along the bottom edge, where the chalk ghost rests in the bottom-right corner beside a few chalk sticks and the eraser, idly redrawing a little squiggle; a small chalk doodle (a sun, 1+1=2 with a tick, a star) sits in the bottom-left corner; in light mode the ledge becomes a cream notebook page with faint blue ruled lines and a red margin only at the very bottom, and the doodle turns to pencil-dark crayon. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | The ghost doodles in chalk: a sun, a formula, a little rocket; then the eraser sweeps it away in a dusty cloud and it starts again. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint chalk dust motes drift up slowly from a thin wooden chalk ledge along the bottom edge, where the chalk ghost rests in the bottom-right corner beside a few chalk sticks and the eraser, idly redrawing a little squiggle; a small chalk doodle (a sun, 1+1=2 with a tick, a star) sits in the bottom-left corner; in light mode the ledge becomes a cream notebook page with faint blue ruled lines and a red margin only at the very bottom, and the doodle turns to pencil-dark crayon. | always on |
| `scene`: The ghost doodles in chalk: a sun, a formula, a little rocket; then the eraser sweeps it away in a dusty cloud and it starts again. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `chalkboard`.
- **From a zip:** Settings → Display → Install theme → upload `chalkboard.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
