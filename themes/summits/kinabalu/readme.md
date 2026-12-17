# 🌳 Kinabalu

Rainforest green and wet granite on deep jungle shade. Light mode is morning mist with leaf-green ink.

![Kinabalu: dark and light colors, chat, art and idle scene](../../../docs/cards/kinabalu.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KINABALU CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + DM Mono | `styles/fonts/` |
| Bot name | KINABALU CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Kinabalu's jagged granite summit sits faint in the bottom-right corner over a tree fern, and one small mist puff drifts slowly past the spires; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Mount Kinabalu's jagged granite summit plateau rises over a misty cloud forest on a green Borneo morning; pitcher plants and tree ferns fill the foreground; a dotted trail with stone cairns climbs to Low's Peak; the ghost walks it with a trekking pole in three steps, cairn to cairn; small sun glows light the spires one at a time. Moving: the ghost (1, steps up the trail), 1 sunbird hovering by the pitchers, 2 small mist puffs drifting, 3 sparkles on the peaks appearing one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Kinabalu's jagged granite summit sits faint in the bottom-right corner over a tree fern, and one small mist puff drifts slowly past the spires; the middle stays empty. | always on |
| `scene`: Mount Kinabalu's jagged granite summit plateau rises over a misty cloud forest on a green Borneo morning; pitcher plants and tree ferns fill the foreground; a dotted trail with stone cairns climbs to Low's Peak; the ghost walks it with a trekking pole in three steps, cairn to cairn; small sun glows light the spires one at a time. Moving: the ghost (1, steps up the trail), 1 sunbird hovering by the pitchers, 2 small mist puffs drifting, 3 sparkles on the peaks appearing one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kinabalu`.
- **From a zip:** Settings → Display → Install theme → upload `kinabalu.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
