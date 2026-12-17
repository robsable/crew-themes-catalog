# ✨ Orion Nebula

Nebula teal and rose on deep star-nursery navy. Light mode is pale aqua mist.

![Orion Nebula: dark and light colors, chat, art and idle scene](../../../docs/cards/orion-nebula.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | NEBULA CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | NEBULA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint teal and rose gas haze in the upper right with a few far stars, and two small backlit nebula pillars resting in the bottom-right corner with one softly breathing newborn star at the taller tip; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | far stars come out; teal and rose gas clouds fade in; a knot of hot young stars lights the cavity; three towering pillars rise, backlit with teal and rose rims; glowing cocoons at their tips open on newborn stars; the ghost drifts in holding a tiny newborn star cupped like a firefly. Moving: 4 new-star glows (opacity), a slow cloud drift in a low band, the ghost's bob (each its own small svg; the pillars stay still). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint teal and rose gas haze in the upper right with a few far stars, and two small backlit nebula pillars resting in the bottom-right corner with one softly breathing newborn star at the taller tip; the middle stays empty. | always on |
| `scene`: far stars come out; teal and rose gas clouds fade in; a knot of hot young stars lights the cavity; three towering pillars rise, backlit with teal and rose rims; glowing cocoons at their tips open on newborn stars; the ghost drifts in holding a tiny newborn star cupped like a firefly. Moving: 4 new-star glows (opacity), a slow cloud drift in a low band, the ghost's bob (each its own small svg; the pillars stay still). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `orion-nebula`.
- **From a zip:** Settings → Display → Install theme → upload `orion-nebula.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
