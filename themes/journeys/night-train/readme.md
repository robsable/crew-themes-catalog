# 🚂 Night Train

Moonlit steel blue on a sleeper car at midnight. Light mode is a misty dawn platform.

![Night Train: dark and light colors, chat, art and idle scene](../../../docs/cards/night-train.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | NIGHT TRAIN CREW |
| Text font | Newsreader (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 600; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Newsreader + IBM Plex Mono | `styles/fonts/` |
| Bot name | NIGHT TRAIN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A crescent moon with a few twinkling stars and a slow cloud sits in the upper-right corner below the top bar; a little village of steep-roofed houses with warm windows and a puffing chimney sits in the bottom-left corner, and in the bottom-right the conductor-cap ghost bobs with its ticket beside a telegraph pole where an owl blinks. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A sleeper train crosses a stone viaduct under the moon; carriage windows light up one by one, a village twinkles in the valley, an owl lands on a telegraph pole. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A crescent moon with a few twinkling stars and a slow cloud sits in the upper-right corner below the top bar; a little village of steep-roofed houses with warm windows and a puffing chimney sits in the bottom-left corner, and in the bottom-right the conductor-cap ghost bobs with its ticket beside a telegraph pole where an owl blinks. | always on |
| `scene`: A sleeper train crosses a stone viaduct under the moon; carriage windows light up one by one, a village twinkles in the valley, an owl lands on a telegraph pole. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `night-train`.
- **From a zip:** Settings → Display → Install theme → upload `night-train.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
