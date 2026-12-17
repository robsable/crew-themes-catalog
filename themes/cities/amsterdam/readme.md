# 🌷 Amsterdam

Canal-water teal and gable brick, lit by tulip orange. Light mode is pale canal-house cream with a deep brick-orange accent.

![Amsterdam: dark and light colors, chat, art and idle scene](../../../docs/cards/amsterdam.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | AMSTERDAM CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + IBM Plex Mono | `styles/fonts/` |
| Bot name | AMSTERDAM CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three faint gabled canal houses (step, bell and neck gables) stand in the bottom-right corner with a few warm windows; one window slowly glows brighter and dims; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a blue-hour canal lined with narrow brick canal houses, each with its own step, bell, neck or cornice gable trimmed in white, hoist beams under the peaks and tall white-framed windows; two old church towers behind; elms and parked city bikes along the quay; a planted houseboat moored on the left; a brick bridge with a bulb-lit arch in the middle, bikes locked to its railing, where the ghost stops with a tulip. Moving: a canal tour boat glides in and moors, arch bulbs twinkle, water glints shimmer, windows and stars light one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three faint gabled canal houses (step, bell and neck gables) stand in the bottom-right corner with a few warm windows; one window slowly glows brighter and dims; the middle stays empty. | always on |
| `scene`: a blue-hour canal lined with narrow brick canal houses, each with its own step, bell, neck or cornice gable trimmed in white, hoist beams under the peaks and tall white-framed windows; two old church towers behind; elms and parked city bikes along the quay; a planted houseboat moored on the left; a brick bridge with a bulb-lit arch in the middle, bikes locked to its railing, where the ghost stops with a tulip. Moving: a canal tour boat glides in and moors, arch bulbs twinkle, water glints shimmer, windows and stars light one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `amsterdam`.
- **From a zip:** Settings → Display → Install theme → upload `amsterdam.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
