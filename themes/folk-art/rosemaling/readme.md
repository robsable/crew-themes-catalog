# 🪵 Rosemaling

Rust red and ochre scrolls on a deep linseed blue-green, with fine cream liner work. Light mode is a scrubbed-pine room with blue-green.

![Rosemaling: dark and light colors, chat, art and idle scene](../../../docs/cards/rosemaling.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ROSEMALING CREW |
| Text font | Crimson Pro (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Crimson Pro + Red Hat Mono | `styles/fonts/` |
| Bot name | ROSEMALING CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint rosemaling C-scrolls, a leaf and a rust rosette rest low in the bottom-right corner; now and then a small cream sparkle twinkles beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a log-walled farmhouse room on a winter night, snowy pines and a faint green aurora in the window; an arched blue-green wall panel fills in stroke by stroke (ochre C-scrolls, then leaves, tulips, and last the big rust rosette); painted plates appear on the shelf, the chest's lid and cartouche get their flowers, an ale bowl is set down. Ambient: faint scrolls and a rosette low in the corner. Moving: 1 candle flame (flicker, static glow), 1 aurora band (slow drift), 3 window stars (twinkle), the ghost's bob. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint rosemaling C-scrolls, a leaf and a rust rosette rest low in the bottom-right corner; now and then a small cream sparkle twinkles beside them; the middle stays empty. | always on |
| `scene`: a log-walled farmhouse room on a winter night, snowy pines and a faint green aurora in the window; an arched blue-green wall panel fills in stroke by stroke (ochre C-scrolls, then leaves, tulips, and last the big rust rosette); painted plates appear on the shelf, the chest's lid and cartouche get their flowers, an ale bowl is set down. Ambient: faint scrolls and a rosette low in the corner. Moving: 1 candle flame (flicker, static glow), 1 aurora band (slow drift), 3 window stars (twinkle), the ghost's bob. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rosemaling`.
- **From a zip:** Settings → Display → Install theme → upload `rosemaling.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
