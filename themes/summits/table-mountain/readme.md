# ☁️ Table Mountain

Atlantic teal and sandstone on deep ocean night, protea pink for flair. Light mode is sea-spray white with deep teal ink.

![Table Mountain: dark and light colors, chat, art and idle scene](../../../docs/cards/table-mountain.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TABLE MOUNTAIN CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Space Mono | `styles/fonts/` |
| Bot name | TABLE MOUNTAIN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Table Mountain's flat top rests faint in the bottom-right corner under its white tablecloth cloud, and one small cloud wisp drifts slowly off the top; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Table Mountain seen across Table Bay in the afternoon, with Devil's Peak on the left and Lion's Head on the right; the white tablecloth cloud sits on the flat top and pours down the cliff face; proteas and rocks line the beach; a dotted trail zigzags up Platteklip Gorge and the ghost climbs it with a camera in three steps; warm glows land on Lion's Head and Devil's Peak one at a time. Moving: the ghost (1, steps up the gorge trail), 1 dassie peeking up on a rock, 1 gull gliding, 2 small cloud wisps drifting, 3 sparkles appearing one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Table Mountain's flat top rests faint in the bottom-right corner under its white tablecloth cloud, and one small cloud wisp drifts slowly off the top; the middle stays empty. | always on |
| `scene`: Table Mountain seen across Table Bay in the afternoon, with Devil's Peak on the left and Lion's Head on the right; the white tablecloth cloud sits on the flat top and pours down the cliff face; proteas and rocks line the beach; a dotted trail zigzags up Platteklip Gorge and the ghost climbs it with a camera in three steps; warm glows land on Lion's Head and Devil's Peak one at a time. Moving: the ghost (1, steps up the gorge trail), 1 dassie peeking up on a rock, 1 gull gliding, 2 small cloud wisps drifting, 3 sparkles appearing one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `table-mountain`.
- **From a zip:** Settings → Display → Install theme → upload `table-mountain.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
