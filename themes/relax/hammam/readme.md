# 🛁 Hammam

Turquoise tile and warm marble under star skylights. Light mode is white marble with deep Iznik teal.

![Hammam: dark and light colors, chat, art and idle scene](../../../docs/cards/hammam.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | HAMMAM CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Red Hat Mono | `styles/fonts/` |
| Bot name | HAMMAM CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three small star-shaped skylights glow faintly in the bottom-right corner with two soft light shafts below them; one star slowly brightens and dims. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a quiet hammam at midday; the stone dome is pierced by small star-shaped skylights that light up one by one, and four soft light shafts slant down to the marble floor (still gradients); a turquoise star-tile frieze and a tiled dado wrap the walls; a marble basin with a brass spout and bowl sits in the left niche, rolled striped cloths on the right shelf; the ghost rests on the warm central marble slab with a little bar of soap. Moving: 1 water drop from the spout (slow), 2 small steam wisps over the slab rise and fade, the ghost's slow bob with its soap and bubbles (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three small star-shaped skylights glow faintly in the bottom-right corner with two soft light shafts below them; one star slowly brightens and dims. The middle stays empty. | always on |
| `scene`: a quiet hammam at midday; the stone dome is pierced by small star-shaped skylights that light up one by one, and four soft light shafts slant down to the marble floor (still gradients); a turquoise star-tile frieze and a tiled dado wrap the walls; a marble basin with a brass spout and bowl sits in the left niche, rolled striped cloths on the right shelf; the ghost rests on the warm central marble slab with a little bar of soap. Moving: 1 water drop from the spout (slow), 2 small steam wisps over the slab rise and fade, the ghost's slow bob with its soap and bubbles (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `hammam`.
- **From a zip:** Settings → Display → Install theme → upload `hammam.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
