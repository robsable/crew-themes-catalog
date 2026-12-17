# 🎣 Lofoten

Norway at midnight in June: the sun never sets, gilding sharp peaks and red rorbuer on a still fjord. Light mode is warm paper with rorbu red.

![Lofoten: dark and light colors, chat, art and idle scene](../../../docs/cards/lofoten.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LOFOTEN CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + JetBrains Mono | `styles/fonts/` |
| Bot name | LOFOTEN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint Reine peak with a gold rim of midnight sun in the bottom-right corner, a small red rorbu at its foot, and one gold glint softly fading on the water beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | midnight in June at Reine; the sun hangs low over the fjord and never sets, with a static gold glow and a column of light on the water; the sharp peaks fill in with gold rim light on their sun side and a faint mirror below; the red rorbuer appear one by one on their stilts and their windows warm up; stockfish fill the drying rack; a gull lands on a post; the ghost rows out in a small boat and casts a line. Moving: the ghost and boat (1, row in then a gentle bob), the float (1, small bob), the gull (1, lands then preens), 4 small glints on the water, 1 distant bird. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint Reine peak with a gold rim of midnight sun in the bottom-right corner, a small red rorbu at its foot, and one gold glint softly fading on the water beside it; the middle stays empty. | always on |
| `scene`: midnight in June at Reine; the sun hangs low over the fjord and never sets, with a static gold glow and a column of light on the water; the sharp peaks fill in with gold rim light on their sun side and a faint mirror below; the red rorbuer appear one by one on their stilts and their windows warm up; stockfish fill the drying rack; a gull lands on a post; the ghost rows out in a small boat and casts a line. Moving: the ghost and boat (1, row in then a gentle bob), the float (1, small bob), the gull (1, lands then preens), 4 small glints on the water, 1 distant bird. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `lofoten`.
- **From a zip:** Settings → Display → Install theme → upload `lofoten.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
