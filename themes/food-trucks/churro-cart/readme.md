# 🍩 Churro Cart

Cinnamon gold on berry night. Light mode is sugared cream.

![Churro Cart: dark and light colors, chat, art and idle scene](../../../docs/cards/churro-cart.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CHURRO CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Space Mono | `styles/fonts/` |
| Bot name | CHURRO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet night fair at the edges: faint striped tents and a swag of fair lights along the bottom, a faint Ferris wheel turning very slowly in the lower right with a churro leaning beside it, and two soft stars up top; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | stars and a low moon over a night fair; tents and a small Ferris wheel light up far behind; the berry churro cart rolls in under its marquee-bulb roof; a churro spiral fries in golden oil; the sugar shaker and a cup of hot chocolate land on the counter; the ghost appears at the window holding a churro dipped in chocolate. Moving: fryer bubbles, the far wheel turning slowly, sugar sparkle. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet night fair at the edges: faint striped tents and a swag of fair lights along the bottom, a faint Ferris wheel turning very slowly in the lower right with a churro leaning beside it, and two soft stars up top; the middle stays empty. | always on |
| `scene`: stars and a low moon over a night fair; tents and a small Ferris wheel light up far behind; the berry churro cart rolls in under its marquee-bulb roof; a churro spiral fries in golden oil; the sugar shaker and a cup of hot chocolate land on the counter; the ghost appears at the window holding a churro dipped in chocolate. Moving: fryer bubbles, the far wheel turning slowly, sugar sparkle. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `churro-cart`.
- **From a zip:** Settings → Display → Install theme → upload `churro-cart.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
