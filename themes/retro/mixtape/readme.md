# 📻 Mixtape

Cardboard tan, tape red and gold on warm bedroom brown. Light mode is tan paper with deep red.

![Mixtape: dark and light colors, chat, art and idle scene](../../../docs/cards/mixtape.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MIXTAPE CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Courier Prime | `styles/fonts/` |
| Bot name | MIXTAPE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint cassette tape rests low on the right, half below the edge, its two reels turning very slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a bedroom desk in warm lamplight with two abstract posters on the wall; a big cassette with a handwritten label stands in the middle; beside it a track card fills in by hand; a cardboard shoebox of tapes sits on the right; the ghost floats in with a boombox on its shoulder. Moving: the cassette reels turn, the last track title writes in, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint cassette tape rests low on the right, half below the edge, its two reels turning very slowly; the middle stays empty. | always on |
| `scene`: a bedroom desk in warm lamplight with two abstract posters on the wall; a big cassette with a handwritten label stands in the middle; beside it a track card fills in by hand; a cardboard shoebox of tapes sits on the right; the ghost floats in with a boombox on its shoulder. Moving: the cassette reels turn, the last track title writes in, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mixtape`.
- **From a zip:** Settings → Display → Install theme → upload `mixtape.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
