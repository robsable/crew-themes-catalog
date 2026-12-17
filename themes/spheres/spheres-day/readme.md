# 🔮 Spheres by Day

Clear Seattle sky blue and bright white steel on dark tower glass. Light mode is a sunny glass morning.

![Spheres by Day: dark and light colors, chat, art and idle scene](../../../docs/cards/spheres-day.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GLASS DOME CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + DM Mono | `styles/fonts/` |
| Bot name | GLASS DOME CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint white-steel dome frame of the Spheres rises from the bottom-right corner on a thin ground line, and now and then a sun glint twinkles on its glass; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a clear day on the street outside the Spheres. Glass towers rise behind (a striped dark tower on the right like Day 1); the three glass spheres take shape, the big centre one in front of two smaller ones, their white steel pentagon frame drawn panel by panel; trees and cloud-forest plants fill in behind the glass; shrubs and boulders line the sidewalk; the ghost floats in wearing sunglasses. Moving: 1 pedestrian walks along the sidewalk, 2 gulls glide, 3 sun glints twinkle on the glass. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint white-steel dome frame of the Spheres rises from the bottom-right corner on a thin ground line, and now and then a sun glint twinkles on its glass; the middle stays empty. | always on |
| `scene`: a clear day on the street outside the Spheres. Glass towers rise behind (a striped dark tower on the right like Day 1); the three glass spheres take shape, the big centre one in front of two smaller ones, their white steel pentagon frame drawn panel by panel; trees and cloud-forest plants fill in behind the glass; shrubs and boulders line the sidewalk; the ghost floats in wearing sunglasses. Moving: 1 pedestrian walks along the sidewalk, 2 gulls glide, 3 sun glints twinkle on the glass. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `spheres-day`.
- **From a zip:** Settings → Display → Install theme → upload `spheres-day.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
