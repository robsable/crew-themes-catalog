# 🏮 Seoul

Palace jade with lantern light. Light mode is a hanok courtyard morning.

![Seoul: dark and light colors, chat, art and idle scene](../../../docs/cards/seoul.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SEOUL CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | catppuccin-mocha (dark), catppuccin-latte (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + DM Mono | `styles/fonts/` |
| Bot name | SEOUL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three paper lanterns hang in the upper-right corner just below the top bar and sway slowly with a soft glow; in the bottom-left two lanterns bob on a strip of the city stream beside a stone bank, and in the bottom-right the ghost floats holding its own lantern on a pole. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Paper lanterns float and glow along a city stream, palace eaves show painted patterns, a tower on a hill lights up, a bridge sprays a rainbow fountain. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three paper lanterns hang in the upper-right corner just below the top bar and sway slowly with a soft glow; in the bottom-left two lanterns bob on a strip of the city stream beside a stone bank, and in the bottom-right the ghost floats holding its own lantern on a pole. | always on |
| `scene`: Paper lanterns float and glow along a city stream, palace eaves show painted patterns, a tower on a hill lights up, a bridge sprays a rainbow fountain. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `seoul`.
- **From a zip:** Settings → Display → Install theme → upload `seoul.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
