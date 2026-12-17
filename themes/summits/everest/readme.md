# 🏔️ Everest

Dawn pink and coral on the world's roof, over violet shadow. Light mode is rose-white snow with deep coral.

![Everest: dark and light colors, chat, art and idle scene](../../../docs/cards/everest.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | EVEREST CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + IBM Plex Mono | `styles/fonts/` |
| Bot name | EVEREST CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Pink first light on a faint Everest-Lhotse silhouette in the bottom-right corner, a string of plain prayer flags below it and one star softly twinkling above; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Everest and Lhotse from the south before sunrise, violet in shadow; first light turns the east faces pink one by one (static glows added on the summit and the horizon) as the last stars come out and go; Nuptse's ridge picks up a coral edge; plain-colour prayer flags run from a cairn down the ridge; the ghost climbs the trail in three steps toward the cairn with its ice axe; an alpine chough flies past. Moving: the ghost (1, three steps), the chough (1), the summit plume drifting (1), the flag string swaying (1 group), 3 small valley clouds drifting, 6 stars twinkling in one at a time. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Pink first light on a faint Everest-Lhotse silhouette in the bottom-right corner, a string of plain prayer flags below it and one star softly twinkling above; the middle stays empty. | always on |
| `scene`: Everest and Lhotse from the south before sunrise, violet in shadow; first light turns the east faces pink one by one (static glows added on the summit and the horizon) as the last stars come out and go; Nuptse's ridge picks up a coral edge; plain-colour prayer flags run from a cairn down the ridge; the ghost climbs the trail in three steps toward the cairn with its ice axe; an alpine chough flies past. Moving: the ghost (1, three steps), the chough (1), the summit plume drifting (1), the flag string swaying (1 group), 3 small valley clouds drifting, 6 stars twinkling in one at a time. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `everest`.
- **From a zip:** Settings → Display → Install theme → upload `everest.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
