# 🖨️ 3D Printer

Violet filament on a graphite maker's desk at night. Light mode is a clean print bed white with deep violet.

![3D Printer: dark and light colors, chat, art and idle scene](../../../docs/cards/3d-printer.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PRINT CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + JetBrains Mono | `styles/fonts/` |
| Bot name | PRINT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint stack of violet print layers steps up in the bottom-right corner; the newest layer on top glows warm and slowly fades, like fresh filament cooling; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a maker's desk at night by a window over a quiet skyline; a desktop 3D printer with aluminum uprights lays a violet vase layer by layer, the newest layer glowing under the hot nozzle while filament feeds from the spool on its side holder; the ghost holds a fresh spool; a pegboard holds teal, lime and coral spools, and a shelf of finished prints (a layered cube, a gear, a small vase). Moving: the vase is printed one layer at a time as the gantry steps up (the bed's warm line glows on), then the print head slides side to side; the side spool turns slowly; the finished prints appear on the shelf one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint stack of violet print layers steps up in the bottom-right corner; the newest layer on top glows warm and slowly fades, like fresh filament cooling; the middle stays empty. | always on |
| `scene`: a maker's desk at night by a window over a quiet skyline; a desktop 3D printer with aluminum uprights lays a violet vase layer by layer, the newest layer glowing under the hot nozzle while filament feeds from the spool on its side holder; the ghost holds a fresh spool; a pegboard holds teal, lime and coral spools, and a shelf of finished prints (a layered cube, a gear, a small vase). Moving: the vase is printed one layer at a time as the gantry steps up (the bed's warm line glows on), then the print head slides side to side; the side spool turns slowly; the finished prints appear on the shelf one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `3d-printer`.
- **From a zip:** Settings → Display → Install theme → upload `3d-printer.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
