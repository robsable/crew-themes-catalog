# 🏠 Matterhorn

Switzerland and Italy at dusk: alpenglow orange on the hooked peak over plum shadows. Light mode is warm snow-white with deep ember.

![Matterhorn: dark and light colors, chat, art and idle scene](../../../docs/cards/matterhorn.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MATTERHORN CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + DM Mono | `styles/fonts/` |
| Bot name | MATTERHORN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The faint hooked outline of the Matterhorn rises in the bottom-right corner in alpenglow orange, with one soft warm star glowing above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the Matterhorn's hooked peak catches the last orange alpenglow while plum shadow climbs its east face; far ridges and pines fill in; a chalet's windows light up one by one; a stone-cairn trail zigzags up and the ghost climbs it a step at a time with an ice axe; an ibex stands on the right and the first stars come out. Moving: ghost (1, steps up the trail in 4 hops), chalet windows (4, light one at a time), stars (3, appear one by one then twinkle), chimney smoke puffs (2, small), bird (1, glides across). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The faint hooked outline of the Matterhorn rises in the bottom-right corner in alpenglow orange, with one soft warm star glowing above it; the middle stays empty. | always on |
| `scene`: the Matterhorn's hooked peak catches the last orange alpenglow while plum shadow climbs its east face; far ridges and pines fill in; a chalet's windows light up one by one; a stone-cairn trail zigzags up and the ghost climbs it a step at a time with an ice axe; an ibex stands on the right and the first stars come out. Moving: ghost (1, steps up the trail in 4 hops), chalet windows (4, light one at a time), stars (3, appear one by one then twinkle), chimney smoke puffs (2, small), bird (1, glides across). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `matterhorn`.
- **From a zip:** Settings → Display → Install theme → upload `matterhorn.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
