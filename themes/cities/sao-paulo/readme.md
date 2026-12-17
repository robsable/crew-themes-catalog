# 🎨 São Paulo

Graffiti lime on warm concrete. Light mode is ipê trees in bloom.

![São Paulo: dark and light colors, chat, art and idle scene](../../../docs/cards/sao-paulo.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SÃO PAULO CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | catppuccin-mocha (dark), catppuccin-latte (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Fira Mono | `styles/fonts/` |
| Bot name | SÃO PAULO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Soft rain drifts down in both bottom corners and the upper-right corner; in the bottom-left a pink and a yellow ipe tree in bloom let petals fall, in the bottom-right the ghost with a spray can stands by a patch of lime-and-pink mural on a concrete wall, and a pink kite sways in the upper-right. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Tall towers in soft rain, a concrete wall fills with bright street art, yellow and pink ipê trees burst into bloom, a park full of joggers and kites. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Soft rain drifts down in both bottom corners and the upper-right corner; in the bottom-left a pink and a yellow ipe tree in bloom let petals fall, in the bottom-right the ghost with a spray can stands by a patch of lime-and-pink mural on a concrete wall, and a pink kite sways in the upper-right. | always on |
| `scene`: Tall towers in soft rain, a concrete wall fills with bright street art, yellow and pink ipê trees burst into bloom, a park full of joggers and kites. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sao-paulo`.
- **From a zip:** Settings → Display → Install theme → upload `sao-paulo.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
