# 🌃 Rooftop Night

Dusky mauve sky over a teal skyline, string lights overhead. Light mode is soft rose paper with deep mauve.

![Rooftop Night: dark and light colors, chat, art and idle scene](../../../docs/cards/rooftop-night.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ROOFTOP NIGHT CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Victor Mono | `styles/fonts/` |
| Bot name | ROOFTOP NIGHT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint string of four party bulbs droops in from the bottom-right corner, and one of them glows softly up and down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a city rooftop at dusk, the sky fading from teal night to warm mauve over a teal skyline and a water tower; the first star and a thin moon come out; windows across the city light up a few at a time; the string lights between two poles switch on bulb by bulb; a lantern glows on the café table beside the laptop, then a mug appears; the ghost sits wrapped in a plaid blanket. Moving: 1 small plane light crossing the sky very slowly (blinking), 1 string bulb glowing softly up and down, 1 steam curl from the mug. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint string of four party bulbs droops in from the bottom-right corner, and one of them glows softly up and down; the middle stays empty. | always on |
| `scene`: a city rooftop at dusk, the sky fading from teal night to warm mauve over a teal skyline and a water tower; the first star and a thin moon come out; windows across the city light up a few at a time; the string lights between two poles switch on bulb by bulb; a lantern glows on the café table beside the laptop, then a mug appears; the ghost sits wrapped in a plaid blanket. Moving: 1 small plane light crossing the sky very slowly (blinking), 1 string bulb glowing softly up and down, 1 steam curl from the mug. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rooftop-night`.
- **From a zip:** Settings → Display → Install theme → upload `rooftop-night.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
