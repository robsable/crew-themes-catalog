# 🥐 Paris

Zinc-roof blue and café red over warm limestone. Light mode is pale stone with a deep awning red.

![Paris: dark and light colors, chat, art and idle scene](../../../docs/cards/paris.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PARIS CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Courier Prime | `styles/fonts/` |
| Bot name | PARIS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint zinc mansard roof with three dormers and a chimney rests in the bottom-right corner, and a soft puff of chimney smoke rises now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an evening of zinc mansard roofs with dormers and chimney pots over cream limestone blocks with iron balconies; a stone bridge with lamps spans the river on the left while a glass-roofed riverboat glides past; on the cobbled right a café with a red striped awning glows, two little tables wait outside, and the ghost stops by with a croissant. Moving: 1 riverboat, 2 chimney smoke puffs, 2 pigeons, 4 river glints shimmer, windows light one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint zinc mansard roof with three dormers and a chimney rests in the bottom-right corner, and a soft puff of chimney smoke rises now and then; the middle stays empty. | always on |
| `scene`: an evening of zinc mansard roofs with dormers and chimney pots over cream limestone blocks with iron balconies; a stone bridge with lamps spans the river on the left while a glass-roofed riverboat glides past; on the cobbled right a café with a red striped awning glows, two little tables wait outside, and the ghost stops by with a croissant. Moving: 1 riverboat, 2 chimney smoke puffs, 2 pigeons, 4 river glints shimmer, windows light one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `paris`.
- **From a zip:** Settings → Display → Install theme → upload `paris.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
