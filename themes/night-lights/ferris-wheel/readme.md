# 🎡 Ferris Wheel

Bulb-gold and lilac fairground lights on a violet night. Light mode is pale lavender with deep violet.

![Ferris Wheel: dark and light colors, chat, art and idle scene](../../../docs/cards/ferris-wheel.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FERRIS WHEEL CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Space Mono | `styles/fonts/` |
| Bot name | FERRIS WHEEL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint Ferris wheel stands in the bottom-right corner, partly off the edge, its rim of little bulbs and coloured gondolas held still while one bulb now and then glows a little brighter; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a night fairground with a big Ferris wheel ringed in 32 bulbs, eight coloured gondolas, a striped tent, a ticket booth and swags of string lights; the wheel never turns and its glow is a still gradient; the ghost floats in holding a pink cotton-candy cone. Only a few bulbs move. Moving: 6 of the wheel's bulbs blink in a slow chase (5 px each), the top gondola sways a few degrees (1), the ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint Ferris wheel stands in the bottom-right corner, partly off the edge, its rim of little bulbs and coloured gondolas held still while one bulb now and then glows a little brighter; the middle stays empty. | always on |
| `scene`: a night fairground with a big Ferris wheel ringed in 32 bulbs, eight coloured gondolas, a striped tent, a ticket booth and swags of string lights; the wheel never turns and its glow is a still gradient; the ghost floats in holding a pink cotton-candy cone. Only a few bulbs move. Moving: 6 of the wheel's bulbs blink in a slow chase (5 px each), the top gondola sways a few degrees (1), the ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ferris-wheel`.
- **From a zip:** Settings → Display → Install theme → upload `ferris-wheel.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
