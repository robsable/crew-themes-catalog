# ☀️ Madrid

Terracotta roofs and warm evening gold. Light mode is a sunny plaza.

![Madrid: dark and light colors, chat, art and idle scene](../../../docs/cards/madrid.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MADRID CREW |
| Text font | DM Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | vesper (dark), solarized-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | DM Sans + Martian Mono | `styles/fonts/` |
| Bot name | MADRID CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A warm low sun glows in the upper-right corner where two swallows swoop slowly, a little cluster of terracotta rooftops with lit windows sits in the bottom-left corner, and in the bottom-right the ghost holds a churro beside a cafe table with a gently steaming cup of chocolate. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Terracotta rooftops at sunset, rowboats drift on a park pond, a cup of churros and chocolate steams, swallows swoop through a warm sky. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A warm low sun glows in the upper-right corner where two swallows swoop slowly, a little cluster of terracotta rooftops with lit windows sits in the bottom-left corner, and in the bottom-right the ghost holds a churro beside a cafe table with a gently steaming cup of chocolate. | always on |
| `scene`: Terracotta rooftops at sunset, rowboats drift on a park pond, a cup of churros and chocolate steams, swallows swoop through a warm sky. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `madrid`.
- **From a zip:** Settings → Display → Install theme → upload `madrid.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
