# 🐑 Toile

Sepia-ink pastoral engravings on pale cotton, the toile de Jouy way. Dark mode is a lamplit print room with rosy bistre; light mode is the printed cloth itself.

![Toile: dark and light colors, chat, art and idle scene](../../../docs/cards/toile.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TOILE CREW |
| Text font | EB Garamond (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | EB Garamond + Courier Prime | `styles/fonts/` |
| Bot name | TOILE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint one-colour engraved vignettes (a cottage under a tree, a windmill, sheep on a mound, sprigs) are printed lightly across the background as on toile cloth; one small engraved bird drifts very slowly near the top; most of the middle stays clear. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a print works drying room with timber beams and a tall window of warm light; bolts of plain cotton wait at the left; three lengths of toile hang from drying rods and print in one by one, vignette by vignette (a cottage under a tree, a windmill with birds, sheep on a mound, a garden urn, a little bridge over a stream, sprigs between); a folded stack of finished cloth, an ink pot and burin; a copperplate roller press at the right feeds cloth through; the ghost floats in holding an engraved copper plate. Moving: the press star wheel turns and the cloth inches out, the mill sails turn on the cloth, birds drift, the window light breathes. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint one-colour engraved vignettes (a cottage under a tree, a windmill, sheep on a mound, sprigs) are printed lightly across the background as on toile cloth; one small engraved bird drifts very slowly near the top; most of the middle stays clear. | always on |
| `scene`: a print works drying room with timber beams and a tall window of warm light; bolts of plain cotton wait at the left; three lengths of toile hang from drying rods and print in one by one, vignette by vignette (a cottage under a tree, a windmill with birds, sheep on a mound, a garden urn, a little bridge over a stream, sprigs between); a folded stack of finished cloth, an ink pot and burin; a copperplate roller press at the right feeds cloth through; the ghost floats in holding an engraved copper plate. Moving: the press star wheel turns and the cloth inches out, the mill sails turn on the cloth, birds drift, the window light breathes. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `toile`.
- **From a zip:** Settings → Display → Install theme → upload `toile.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
