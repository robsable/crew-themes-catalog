# ❄️ Yeti Pass

Glacier mint and hut-window amber on a cold mountain night. Light mode is a bright snowfield.

![Yeti Pass: dark and light colors, chat, art and idle scene](../../../docs/cards/yeti-pass.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | YETI CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + IBM Plex Mono | `styles/fonts/` |
| Bot name | YETI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A cold mountain night: a faint snowy ridge rests along the bottom, a small stone cairn with a trail of giant footprints sits in the bottom-right corner, a pale moon hangs in the upper right and two snowflakes glint now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | moonlight finds the snowy peaks of a high rocky pass; a rope-and-plank footbridge spans the gorge; a stone hut's window glows warm amber; a stone cairn marks the trail; giant footprints appear one by one from the bridge; a big fluffy yeti stops and waves; the ghost steps out of the hut with a mug of hot cocoa. Moving: footprints appearing, the yeti's wave, chimney smoke, a few flakes (small band). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A cold mountain night: a faint snowy ridge rests along the bottom, a small stone cairn with a trail of giant footprints sits in the bottom-right corner, a pale moon hangs in the upper right and two snowflakes glint now and then; the middle stays empty. | always on |
| `scene`: moonlight finds the snowy peaks of a high rocky pass; a rope-and-plank footbridge spans the gorge; a stone hut's window glows warm amber; a stone cairn marks the trail; giant footprints appear one by one from the bridge; a big fluffy yeti stops and waves; the ghost steps out of the hut with a mug of hot cocoa. Moving: footprints appearing, the yeti's wave, chimney smoke, a few flakes (small band). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `yeti-pass`.
- **From a zip:** Settings → Display → Install theme → upload `yeti-pass.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
