# 🍢 Suya Grill

Pepper red on a night-green roadside. Light mode is a soft leaf white.

![Suya Grill: dark and light colors, chat, art and idle scene](../../../docs/cards/suya-grill.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SUYA CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Martian Mono | `styles/fonts/` |
| Bot name | SUYA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint night-green roadside: a bare bulb hangs on its cord in the upper right with a soft breathing glow, a dim line of leafy trees and a palm rests along the bottom, and a faint suya skewer with one wisp of smoke sits in the bottom-right corner; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | night settles over a quiet roadside under leafy trees and palms; a bare bulb on a wire switches on above a wooden kiosk with a tin roof; the half-drum grill's charcoal glows and rows of spiced skewers are laid across it; onions and tomatoes are set out on paper beside a tray of ground pepper spice; the ghost leans out of the window holding a fresh skewer. Moving: the grill glow (opacity), 2 smoke curls rising, the bulb's slow swing on its cord. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint night-green roadside: a bare bulb hangs on its cord in the upper right with a soft breathing glow, a dim line of leafy trees and a palm rests along the bottom, and a faint suya skewer with one wisp of smoke sits in the bottom-right corner; the middle stays empty. | always on |
| `scene`: night settles over a quiet roadside under leafy trees and palms; a bare bulb on a wire switches on above a wooden kiosk with a tin roof; the half-drum grill's charcoal glows and rows of spiced skewers are laid across it; onions and tomatoes are set out on paper beside a tray of ground pepper spice; the ghost leans out of the window holding a fresh skewer. Moving: the grill glow (opacity), 2 smoke curls rising, the bulb's slow swing on its cord. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `suya-grill`.
- **From a zip:** Settings → Display → Install theme → upload `suya-grill.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
