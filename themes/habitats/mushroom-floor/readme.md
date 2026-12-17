# 🍄 Mushroom Floor

Toadstool red and cream on dark forest loam. Light mode is a sunny clearing. Mushrooms pop up and a hedgehog trundles in when you step away.

![Mushroom Floor: dark and light colors, chat, art and idle scene](../../../docs/cards/mushroom-floor.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MUSHROOM FLOOR CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Fira Mono | `styles/fonts/` |
| Bot name | MUSHROOM FLOOR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet forest floor at the edges: in the bottom-right a little cluster of red spotted toadstools, tan mushrooms and a fern, in the bottom-left a fern and a tan mushroom, and three fireflies blink slowly above them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | ferns unfurl, toadstools and tan mushrooms pop up one by one, fireflies come out, then a hedgehog trundles in and sniffs a mushroom. Moving: the hedgehog (walk, then a nose twitch), four fireflies blinking. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet forest floor at the edges: in the bottom-right a little cluster of red spotted toadstools, tan mushrooms and a fern, in the bottom-left a fern and a tan mushroom, and three fireflies blink slowly above them; the middle stays empty. | always on |
| `scene`: ferns unfurl, toadstools and tan mushrooms pop up one by one, fireflies come out, then a hedgehog trundles in and sniffs a mushroom. Moving: the hedgehog (walk, then a nose twitch), four fireflies blinking. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mushroom-floor`.
- **From a zip:** Settings → Display → Install theme → upload `mushroom-floor.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
