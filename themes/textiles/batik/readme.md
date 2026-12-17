# 🎨 Batik

Soga brown and wax gold on a dim dye-house wall. Light mode is unbleached cotton with deep brown.

![Batik: dark and light colors, chat, art and idle scene](../../../docs/cards/batik.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BATIK CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + DM Mono | `styles/fonts/` |
| Bot name | BATIK CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint corner of batik cloth, an original flower-and-tendril wax design in soga brown, sits in the bottom-right corner, and one small wax glint glows and fades beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a dye workshop; finished cloths in indigo and soga brown hang from a line; a length of cotton on a bamboo frame is two-thirds covered in an original flower-and-tendril design, the rest still pencil circles; a little stove keeps a pan of wax warm beside two dye vats; the ghost floats at the frame holding a canting. Moving: the canting's wax line grows along one pencil circle, one drop of wax falls. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint corner of batik cloth, an original flower-and-tendril wax design in soga brown, sits in the bottom-right corner, and one small wax glint glows and fades beside it; the middle stays empty. | always on |
| `scene`: a dye workshop; finished cloths in indigo and soga brown hang from a line; a length of cotton on a bamboo frame is two-thirds covered in an original flower-and-tendril design, the rest still pencil circles; a little stove keeps a pan of wax warm beside two dye vats; the ghost floats at the frame holding a canting. Moving: the canting's wax line grows along one pencil circle, one drop of wax falls. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `batik`.
- **From a zip:** Settings → Display → Install theme → upload `batik.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
