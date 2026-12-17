# 🎸 Cleveland

Rust iron and river bridges with a rock-and-roll beat. Light mode is a clear lake morning.

![Cleveland: dark and light colors, chat, art and idle scene](../../../docs/cards/cleveland.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CLEVELAND CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | gruvbox-dark-medium (dark), gruvbox-light-medium (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + Space Mono | `styles/fonts/` |
| Bot name | CLEVELAND CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A little striped lighthouse at the end of a pier blinks a soft beam across the lake in the bottom-left corner, the guitar ghost bobs beside a record player slowly spinning a vinyl in the bottom-right while a music note drifts up now and then, and a faint rust-orange dusk glow with a few twinkling stars sits in the upper-right corner. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Lift bridges rise and fall over a winding river, a vinyl record spins, a lighthouse blinks at the end of a pier on the lake. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A little striped lighthouse at the end of a pier blinks a soft beam across the lake in the bottom-left corner, the guitar ghost bobs beside a record player slowly spinning a vinyl in the bottom-right while a music note drifts up now and then, and a faint rust-orange dusk glow with a few twinkling stars sits in the upper-right corner. | always on |
| `scene`: Lift bridges rise and fall over a winding river, a vinyl record spins, a lighthouse blinks at the end of a pier on the lake. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cleveland`.
- **From a zip:** Settings → Display → Install theme → upload `cleveland.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
