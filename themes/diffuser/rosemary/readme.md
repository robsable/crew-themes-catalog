# 🌿 Rosemary

Soft slate periwinkle from rosemary's blooms, with silvery sage, on a dusky seaside loggia. Light mode is sunlit limestone.

![Rosemary: dark and light colors, chat, art and idle scene](../../../docs/cards/rosemary.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ROSEMARY CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Fira Code | `styles/fonts/` |
| Bot name | ROSEMARY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | a fan of rosemary sprigs in pale blue bloom fills the bottom-right corner, with a small faint glass-sphere diffuser behind it and a soft periwinkle glow of mist; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a stone loggia above the sea at dusk; a stone trough of rosemary in pale blue bloom sits on the low wall by a blue-and-white jug; an iron lantern glows on a whitewashed wall; the Spheres-style glass diffuser glows periwinkle and soft blue-violet mist slowly fills the loggia; the ghost wears a rosemary circlet. Cheap mist: about 54 small soft puffs, each fading in once and drifting up about 12px, then staying (no full-screen layer). Moving: 54 mist puffs (one at a time), 3 rosemary sprigs sway, the lantern flame flickers, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: a fan of rosemary sprigs in pale blue bloom fills the bottom-right corner, with a small faint glass-sphere diffuser behind it and a soft periwinkle glow of mist; the middle stays empty. | always on |
| `scene`: a stone loggia above the sea at dusk; a stone trough of rosemary in pale blue bloom sits on the low wall by a blue-and-white jug; an iron lantern glows on a whitewashed wall; the Spheres-style glass diffuser glows periwinkle and soft blue-violet mist slowly fills the loggia; the ghost wears a rosemary circlet. Cheap mist: about 54 small soft puffs, each fading in once and drifting up about 12px, then staying (no full-screen layer). Moving: 54 mist puffs (one at a time), 3 rosemary sprigs sway, the lantern flame flickers, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rosemary`.
- **From a zip:** Settings → Display → Install theme → upload `rosemary.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
