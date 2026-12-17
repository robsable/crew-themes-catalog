# 🌼 Alpine Meadow

Gentian blue wildflowers on a dark high meadow. Light mode is a sunny summer slope. A marmot pops up on a rock to whistle when you step away.

![Alpine Meadow: dark and light colors, chat, art and idle scene](../../../docs/cards/alpine-meadow.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ALPINE MEADOW CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + DM Mono | `styles/fonts/` |
| Bot name | ALPINE MEADOW CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A dark high meadow at the edges of the window: in the bottom-left a little cluster of gentians, edelweiss and buttercups, in the bottom-right a faint grassy slope dotted with the same wildflowers; one gentian in each corner nods slowly in the breeze and three pollen motes twinkle above; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the far ridge appears, wildflowers bloom across the meadow, then a marmot pops up on the rock and gives a little whistle. Moving: the marmot (pop up, a tiny cheek puff), one butterfly, three flowers nodding. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A dark high meadow at the edges of the window: in the bottom-left a little cluster of gentians, edelweiss and buttercups, in the bottom-right a faint grassy slope dotted with the same wildflowers; one gentian in each corner nods slowly in the breeze and three pollen motes twinkle above; the middle stays empty. | always on |
| `scene`: the far ridge appears, wildflowers bloom across the meadow, then a marmot pops up on the rock and gives a little whistle. Moving: the marmot (pop up, a tiny cheek puff), one butterfly, three flowers nodding. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `alpine-meadow`.
- **From a zip:** Settings → Display → Install theme → upload `alpine-meadow.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
