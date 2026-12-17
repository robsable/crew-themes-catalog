# 🌾 Lemongrass

Fresh grass green on a deep olive spa veranda. Light mode is pale linen with leafy green.

![Lemongrass: dark and light colors, chat, art and idle scene](../../../docs/cards/lemongrass.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LEMONGRASS CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + DM Mono | `styles/fonts/` |
| Bot name | LEMONGRASS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | a tall clump of lemongrass fills the bottom-right corner, with a small faint glass-sphere diffuser tucked behind it and a soft green glow of mist; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an evening spa veranda with a bamboo screen, a paper lantern and a low teak table with rolled towels and a dish of cut stalks; a tall clump of lemongrass arches out of a stone pot; the Spheres-style glass diffuser's green ring lights up and a plume rises, then the room slowly fills with pale green mist; the ghost floats in holding a tied bundle of stalks. Cheap mist: about 54 small soft puffs, each its own element that fades in once and drifts up about 12px, then stays (no full-screen mist layer). Moving: 54 mist puffs (one at a time), 2 lemongrass blades sway, the diffuser's green ring breathes, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: a tall clump of lemongrass fills the bottom-right corner, with a small faint glass-sphere diffuser tucked behind it and a soft green glow of mist; the middle stays empty. | always on |
| `scene`: an evening spa veranda with a bamboo screen, a paper lantern and a low teak table with rolled towels and a dish of cut stalks; a tall clump of lemongrass arches out of a stone pot; the Spheres-style glass diffuser's green ring lights up and a plume rises, then the room slowly fills with pale green mist; the ghost floats in holding a tied bundle of stalks. Cheap mist: about 54 small soft puffs, each its own element that fades in once and drifts up about 12px, then stays (no full-screen mist layer). Moving: 54 mist puffs (one at a time), 2 lemongrass blades sway, the diffuser's green ring breathes, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `lemongrass`.
- **From a zip:** Settings → Display → Install theme → upload `lemongrass.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
