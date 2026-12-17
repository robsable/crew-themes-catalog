# 🌵 Mesa

Desert dusk: terracotta and turquoise over violet sky; light mode is warm sand.

![Mesa: dark and light colors, chat, art and idle scene](../../../docs/cards/mesa.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MESA CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | gruvbox-dark-medium (dark), gruvbox-light-medium (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Space Mono | `styles/fonts/` |
| Bot name | MESA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A low mesa silhouette runs along the bottom edge with the sun-hat ghost sitting on top beside a tiny cactus; in dark mode stars twinkle slowly in the upper corners with a rare shooting star, in light mode a soft heat shimmer hangs over the horizon while a hawk circles far off. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | The sun sinks behind red mesas, a cactus blooms, a tumbleweed rolls by; stars come out if you stay away long. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A low mesa silhouette runs along the bottom edge with the sun-hat ghost sitting on top beside a tiny cactus; in dark mode stars twinkle slowly in the upper corners with a rare shooting star, in light mode a soft heat shimmer hangs over the horizon while a hawk circles far off. | always on |
| `scene`: The sun sinks behind red mesas, a cactus blooms, a tumbleweed rolls by; stars come out if you stay away long. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mesa`.
- **From a zip:** Settings → Display → Install theme → upload `mesa.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
