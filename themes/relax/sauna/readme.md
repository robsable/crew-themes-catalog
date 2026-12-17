# 🧖 Sauna

Warm copper on a dark cedar brown. Light mode is pale birch and morning linen.

![Sauna: dark and light colors, chat, art and idle scene](../../../docs/cards/sauna.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SAUNA CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Fira Mono | `styles/fonts/` |
| Bot name | SAUNA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three faint cedar bench planks run in from the bottom-right corner and now and then a small wisp of steam rises above them and fades; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an early misty morning in a cedar sauna by a Finnish lake; the small window shows white birches over a still lake with a black-throated loon; the stove's stones warm and glow at the vent (static); a linen cover, a wooden bucket, a birch whisk on its peg and a cup of water appear one at a time; the slatted lamp warms the corner; the ghost rests on the top bench with a wooden ladle. Moving: 2 steam wisps from the stones (after each ladle pour), the ladle dip (1, slow), 1 loon gliding across the window. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three faint cedar bench planks run in from the bottom-right corner and now and then a small wisp of steam rises above them and fades; the middle stays empty. | always on |
| `scene`: an early misty morning in a cedar sauna by a Finnish lake; the small window shows white birches over a still lake with a black-throated loon; the stove's stones warm and glow at the vent (static); a linen cover, a wooden bucket, a birch whisk on its peg and a cup of water appear one at a time; the slatted lamp warms the corner; the ghost rests on the top bench with a wooden ladle. Moving: 2 steam wisps from the stones (after each ladle pour), the ladle dip (1, slow), 1 loon gliding across the window. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sauna`.
- **From a zip:** Settings → Display → Install theme → upload `sauna.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
