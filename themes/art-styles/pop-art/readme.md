# 💥 Pop Art

Lemon yellow with bold black lines and halftone dots. Light mode is a fresh comic page.

![Pop Art: dark and light colors, chat, art and idle scene](../../../docs/cards/pop-art.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | POP ART CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | synthwave-84 (dark), one-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Space Mono | `styles/fonts/` |
| Bot name | POP ART CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A soft halftone-dot fan and a slowly pulsing comic starburst with twinkling sparkles sit in the upper-right corner below the top bar; a little speech bubble with three blinking dots and a swaying lightning bolt rest in the bottom-left corner, and in the bottom-right the ghost with halftone cheeks and a red bow bobs beside a small blue starburst. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Comic panels fill in one by one with halftone dots, then a starburst pops, a thought bubble rises, the ghost waves in the last panel. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A soft halftone-dot fan and a slowly pulsing comic starburst with twinkling sparkles sit in the upper-right corner below the top bar; a little speech bubble with three blinking dots and a swaying lightning bolt rest in the bottom-left corner, and in the bottom-right the ghost with halftone cheeks and a red bow bobs beside a small blue starburst. | always on |
| `scene`: Comic panels fill in one by one with halftone dots, then a starburst pops, a thought bubble rises, the ghost waves in the last panel. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `pop-art`.
- **From a zip:** Settings → Display → Install theme → upload `pop-art.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
