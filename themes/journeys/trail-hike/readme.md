# 🥾 Trail Hike

Olive ochre trail map on forest dusk. Light mode is a paper map in the sun.

![Trail Hike: dark and light colors, chat, art and idle scene](../../../docs/cards/trail-hike.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TRAIL CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | gruvbox-dark-medium (dark), gruvbox-light-medium (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + Martian Mono | `styles/fonts/` |
| Bot name | TRAIL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A low dusk sun glows in the upper-right corner with a few twinkling stars and two birds gliding past; in the bottom-left the deer stands among pines on a green hill with a trail marker; in the bottom-right a tent is pitched beside a flickering campfire with drifting fireflies while the small ghost, backpack on and walking stick in hand, bobs gently beside it. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A switchback trail climbs green hills; trail markers pop up, a tent is pitched, a campfire glows, a deer looks on as the sun goes down. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A low dusk sun glows in the upper-right corner with a few twinkling stars and two birds gliding past; in the bottom-left the deer stands among pines on a green hill with a trail marker; in the bottom-right a tent is pitched beside a flickering campfire with drifting fireflies while the small ghost, backpack on and walking stick in hand, bobs gently beside it. | always on |
| `scene`: A switchback trail climbs green hills; trail markers pop up, a tent is pitched, a campfire glows, a deer looks on as the sun goes down. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `trail-hike`.
- **From a zip:** Settings → Display → Install theme → upload `trail-hike.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
