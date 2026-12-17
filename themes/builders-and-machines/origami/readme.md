# 🦢 Origami

Paper white and crane red. Light first; dark mode is ink paper. Paper cranes fold and fly off when you step away.

![Origami: dark and light colors, chat, art and idle scene](../../../docs/cards/origami.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PAPER CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | github-dark (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + DM Mono | `styles/fonts/` |
| Bot name | PAPER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint line of faceted folded-paper mountains runs along the bottom edge with a little paper boat in the bottom-left corner; now and then a single red paper crane glides slowly across the lower part of the screen, wings folding gently, and a folded paper cloud drifts in the upper-right corner. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A paper square folds itself into a crane, then a second and third; the cranes lift off and glide away. The ghost wears a folded paper hat. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint line of faceted folded-paper mountains runs along the bottom edge with a little paper boat in the bottom-left corner; now and then a single red paper crane glides slowly across the lower part of the screen, wings folding gently, and a folded paper cloud drifts in the upper-right corner. | always on |
| `scene`: A paper square folds itself into a crane, then a second and third; the cranes lift off and glide away. The ghost wears a folded paper hat. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `origami`.
- **From a zip:** Settings → Display → Install theme → upload `origami.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
