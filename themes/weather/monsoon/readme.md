# 🪷 Monsoon

Lotus pink on a deep wet-banana-leaf green. Light mode is a rinsed green courtyard.

![Monsoon: dark and light colors, chat, art and idle scene](../../../docs/cards/monsoon.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MONSOON CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Red Hat Mono | `styles/fonts/` |
| Bot name | MONSOON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A warm monsoon courtyard: in the bottom-right corner two faint wet banana leaves lean over a small rain puddle with a lily pad, where now and then a single drop falls and a ripple ring fades out; a few faint grass tufts sit at the bottom left; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | The puddle fills ring by ring; a paper boat sails in from the left and drifts across; a lotus opens petal by petal; a frog hops onto a lily pad and blinks; 8 drops and 3 ripples land on the water only. Moving: 1 boat, 1 frog hop, 8 drops, 3 ripple rings. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A warm monsoon courtyard: in the bottom-right corner two faint wet banana leaves lean over a small rain puddle with a lily pad, where now and then a single drop falls and a ripple ring fades out; a few faint grass tufts sit at the bottom left; the middle stays empty. | always on |
| `scene`: The puddle fills ring by ring; a paper boat sails in from the left and drifts across; a lotus opens petal by petal; a frog hops onto a lily pad and blinks; 8 drops and 3 ripples land on the water only. Moving: 1 boat, 1 frog hop, 8 drops, 3 ripple rings. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `monsoon`.
- **From a zip:** Settings → Display → Install theme → upload `monsoon.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
