# 🎶 Nashville

Neon rose on denim blue. Light mode is a bright Broadway afternoon.

![Nashville: dark and light colors, chat, art and idle scene](../../../docs/cards/nashville.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | NASHVILLE CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | synthwave-84 (dark), one-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Courier Prime | `styles/fonts/` |
| Bot name | NASHVILLE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the bottom-left corner the ghost in pink cowboy boots fiddles beside a glowing street lamp as little music notes float up; in the bottom-right a cluster of small neon signs (star, boot, note, guitar) glows and flickers now and then; a few soft stars twinkle in the upper-right corner below the top bar. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Neon music signs flicker on along a street, a guitar strums, boots tap, a paddle-wheel riverboat drifts by under the stars. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the bottom-left corner the ghost in pink cowboy boots fiddles beside a glowing street lamp as little music notes float up; in the bottom-right a cluster of small neon signs (star, boot, note, guitar) glows and flickers now and then; a few soft stars twinkle in the upper-right corner below the top bar. | always on |
| `scene`: Neon music signs flicker on along a street, a guitar strums, boots tap, a paddle-wheel riverboat drifts by under the stars. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `nashville`.
- **From a zip:** Settings → Display → Install theme → upload `nashville.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
