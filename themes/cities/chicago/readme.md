# 🚆 Chicago

Steel, brick and lake blue. Light mode is a windy lakefront day.

![Chicago: dark and light colors, chat, art and idle scene](../../../docs/cards/chicago.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CHICAGO CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | night-owl (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Source Code Pro | `styles/fonts/` |
| Bot name | CHICAGO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A kite bobs on the wind in the upper-right corner below the top bar while a few autumn leaves tumble past; a brick corner with warm windows and a fire escape stands in the bottom-left, and in the bottom-right the scarf ghost rides a little elevated-train car on its steel track. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | An elevated train rattles along steel tracks between brick buildings, sailboats drift on the lake, the wind sends leaves and a kite across the sky. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A kite bobs on the wind in the upper-right corner below the top bar while a few autumn leaves tumble past; a brick corner with warm windows and a fire escape stands in the bottom-left, and in the bottom-right the scarf ghost rides a little elevated-train car on its steel track. | always on |
| `scene`: An elevated train rattles along steel tracks between brick buildings, sailboats drift on the lake, the wind sends leaves and a kite across the sky. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `chicago`.
- **From a zip:** Settings → Display → Install theme → upload `chicago.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
