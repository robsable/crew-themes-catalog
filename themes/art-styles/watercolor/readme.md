# 🎨 Watercolor

Soft wash blue on night paper. Light mode is cold-press paper.

![Watercolor: dark and light colors, chat, art and idle scene](../../../docs/cards/watercolor.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | WATERCOLOR CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | rose-pine (dark), rose-pine-dawn (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Azeret Mono | `styles/fonts/` |
| Bot name | WATERCOLOR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Soft blue, pink, yellow and mint watercolor blooms drift and swell very slowly in the upper-right corner below the top bar; in the bottom-left a glass water jar holds a swaying round brush while a paint drop falls in and ripples now and then over a faint blue wash, and in the bottom-right the ghost in a pink beret bobs holding a round brush that lets a small blue drip fall. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A landscape paints itself in layers: a pale sky wash, then blue hills, then a lake, then trees and a small boat, with paint drips that fade. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Soft blue, pink, yellow and mint watercolor blooms drift and swell very slowly in the upper-right corner below the top bar; in the bottom-left a glass water jar holds a swaying round brush while a paint drop falls in and ripples now and then over a faint blue wash, and in the bottom-right the ghost in a pink beret bobs holding a round brush that lets a small blue drip fall. | always on |
| `scene`: A landscape paints itself in layers: a pale sky wash, then blue hills, then a lake, then trees and a small boat, with paint drips that fade. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `watercolor`.
- **From a zip:** Settings → Display → Install theme → upload `watercolor.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
