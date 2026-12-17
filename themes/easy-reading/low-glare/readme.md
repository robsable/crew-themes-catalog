# 🌤️ Low Glare

For glare, migraine and light sensitivity: matte stone-grey with no pure white, and a soft graphite dark mode with no pure black. Still, no motion.

![Low Glare: dark and light colors, chat, art and idle scene](../../../docs/cards/low-glare.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LOW GLARE CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Source Code Pro | `styles/fonts/` |
| Bot name | LOW GLARE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A still picture with no movement: a faint hazy sun half behind a low cloud sits in the top-right corner and a small broad shade tree with a bench stands in the bottom-right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Still, no motion: the ghost in a wide sun hat sits on a bench in the shade of a broad tree under a hazy sun. Nothing builds or moves. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A still picture with no movement: a faint hazy sun half behind a low cloud sits in the top-right corner and a small broad shade tree with a bench stands in the bottom-right; the middle stays empty. | always on |
| `scene`: Still, no motion: the ghost in a wide sun hat sits on a bench in the shade of a broad tree under a hazy sun. Nothing builds or moves. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `low-glare`.
- **From a zip:** Settings → Display → Install theme → upload `low-glare.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
