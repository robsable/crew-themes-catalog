# 🌿 Living Wall

Orchid magenta on deep planted green. Light mode is pale glass light with leaf-dark text.

![Living Wall: dark and light colors, chat, art and idle scene](../../../docs/cards/living-wall.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LIVING WALL CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | LIVING WALL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few leaves and a spray of magenta orchids from the living wall rest faintly in the bottom-right corner, with a small green sprig at the top right; one leaf stirs very slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the four-storey living wall on the curved concrete core. The steel frame and towers show through the glass at both sides; floor edges with dark railings and a zigzag steel stair climb on the right; the wall fills in panel by panel with thousands of small leaves, then ferns, red pitcher plants and sprays of magenta and white orchids; the ghost floats in with an orchid. Moving: 3 irrigation drips trickle down the wall, 1 orchid spray sways. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A few leaves and a spray of magenta orchids from the living wall rest faintly in the bottom-right corner, with a small green sprig at the top right; one leaf stirs very slowly; the middle stays empty. | always on |
| `scene`: the four-storey living wall on the curved concrete core. The steel frame and towers show through the glass at both sides; floor edges with dark railings and a zigzag steel stair climb on the right; the wall fills in panel by panel with thousands of small leaves, then ferns, red pitcher plants and sprays of magenta and white orchids; the ghost floats in with an orchid. Moving: 3 irrigation drips trickle down the wall, 1 orchid spray sways. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `living-wall`.
- **From a zip:** Settings → Display → Install theme → upload `living-wall.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
