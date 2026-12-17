# 💿 Vinyl Lounge

Sunset orange on deep burgundy, a record spinning by the desk. Light mode is warm blush paper with deep wine.

![Vinyl Lounge: dark and light colors, chat, art and idle scene](../../../docs/cards/vinyl-lounge.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | VINYL LOUNGE CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Space Mono | `styles/fonts/` |
| Bot name | VINYL LOUNGE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The edge of a faint record rests in the bottom-right corner, its grooves and orange label just showing, and a small glint sweeps slowly round it as it turns; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an evening lounge with striped burgundy walls and a small window onto an orange sunset over rooftops; a walnut cabinet of records holds a turntable between two speakers; plain-colored record sleeves go up on the wall one at a time, then three plain sticky notes; the globe lamp on the desk glows on (static), the laptop shows soft color blocks; the ghost sits at the desk holding a record. Moving: the record turning slowly (1, a small glint sweeping round the label), 2 lit windows across the street flicking on now and then; the tonearm swings over and drops onto the record once as the scene builds. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The edge of a faint record rests in the bottom-right corner, its grooves and orange label just showing, and a small glint sweeps slowly round it as it turns; the middle stays empty. | always on |
| `scene`: an evening lounge with striped burgundy walls and a small window onto an orange sunset over rooftops; a walnut cabinet of records holds a turntable between two speakers; plain-colored record sleeves go up on the wall one at a time, then three plain sticky notes; the globe lamp on the desk glows on (static), the laptop shows soft color blocks; the ghost sits at the desk holding a record. Moving: the record turning slowly (1, a small glint sweeping round the label), 2 lit windows across the street flicking on now and then; the tonearm swings over and drops onto the record once as the scene builds. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `vinyl-lounge`.
- **From a zip:** Settings → Display → Install theme → upload `vinyl-lounge.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
