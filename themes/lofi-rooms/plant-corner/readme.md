# 🪴 Plant Corner

Sage leaf green on deep forest in a plant-filled corner at dusk. Light mode is morning cream with fern green.

![Plant Corner: dark and light colors, chat, art and idle scene](../../../docs/cards/plant-corner.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PLANT CORNER CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + DM Mono | `styles/fonts/` |
| Bot name | PLANT CORNER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint pothos vine trails down the bottom-right corner with a few heart leaves; its top leaf sways very slowly and a dust mote glints now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a plant-filled desk corner; by night a dim evening with deep sage walls and dark wood, the window showing a soft violet-teal dusk with a crescent moon and three small stars, and the clip lamp casting a warm still pool on the desk; by day a sunny morning in a cream corner with pale sky, green hills and a soft sunbeam across the desk (static); plants fill in one at a time: a high shelf with books and a trailing pothos, a macrame planter above the window, a small framed fern print, two hanging pothos with trailing vines, a shelf of snake plant, pothos and succulents, more pots on the sill and desk, a tall fiddle-leaf fig on the floor; three plain sticky notes appear; the ghost sits at the open notebook holding up a pencil. Moving: 1 pothos vine slowly swaying, 3 dust motes drifting in the light, the ghost's pencil tap (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint pothos vine trails down the bottom-right corner with a few heart leaves; its top leaf sways very slowly and a dust mote glints now and then; the middle stays empty. | always on |
| `scene`: a plant-filled desk corner; by night a dim evening with deep sage walls and dark wood, the window showing a soft violet-teal dusk with a crescent moon and three small stars, and the clip lamp casting a warm still pool on the desk; by day a sunny morning in a cream corner with pale sky, green hills and a soft sunbeam across the desk (static); plants fill in one at a time: a high shelf with books and a trailing pothos, a macrame planter above the window, a small framed fern print, two hanging pothos with trailing vines, a shelf of snake plant, pothos and succulents, more pots on the sill and desk, a tall fiddle-leaf fig on the floor; three plain sticky notes appear; the ghost sits at the open notebook holding up a pencil. Moving: 1 pothos vine slowly swaying, 3 dust motes drifting in the light, the ghost's pencil tap (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `plant-corner`.
- **From a zip:** Settings → Display → Install theme → upload `plant-corner.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
