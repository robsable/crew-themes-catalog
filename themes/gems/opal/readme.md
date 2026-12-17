# 🌈 Opal

Milky opal with rainbow fire. Light mode is a pearly white stone.

![Opal: dark and light colors, chat, art and idle scene](../../../docs/cards/opal.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | OPAL CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | rose-pine (dark), rose-pine-dawn (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Azeret Mono | `styles/fonts/` |
| Bot name | OPAL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A small desert rock flecked with rainbow glints rests in each bottom corner and a thin crescent moon hangs in the upper-right corner, while a few colored glints of opal fire twinkle slowly near the edges; the middle stays quiet. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A big opal stone fills with flashes of rainbow fire, patch by patch; under a desert night sky, colored glints spread across the rocks. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A small desert rock flecked with rainbow glints rests in each bottom corner and a thin crescent moon hangs in the upper-right corner, while a few colored glints of opal fire twinkle slowly near the edges; the middle stays quiet. | always on |
| `scene`: A big opal stone fills with flashes of rainbow fire, patch by patch; under a desert night sky, colored glints spread across the rocks. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `opal`.
- **From a zip:** Settings → Display → Install theme → upload `opal.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
