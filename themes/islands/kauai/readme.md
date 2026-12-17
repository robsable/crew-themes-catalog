# 🌈 Kaua‘i

Nā Pali green with turquoise surf and a morning rainbow in the waterfall mist. Light mode is mist-white with deep valley green.

![Kaua‘i: dark and light colors, chat, art and idle scene](../../../docs/cards/kauai.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KAUA‘I CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Fira Code | `styles/fonts/` |
| Bot name | KAUA‘I CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint morning rainbow arcs in the bottom-right corner over a small green Na Pali ridge, and one white glint softly shows above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | morning on the Nā Pali Coast; three ridges of green fluted cliffs step back into the haze, their sawtooth crests catching the light; a thin waterfall drops into the valley and a rainbow forms in its mist (static); turquoise surf rolls onto a gold crescent of sand; the ghost paddles in, pulls the kayak up the beach and stands holding the paddle while shells appear on the sand. Moving: the ghost (1, lands then two steps), 1 waterfall shimmer line, 1 tropicbird gliding, 3 small glints on the water, 2 surf lines. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint morning rainbow arcs in the bottom-right corner over a small green Na Pali ridge, and one white glint softly shows above it; the middle stays empty. | always on |
| `scene`: morning on the Nā Pali Coast; three ridges of green fluted cliffs step back into the haze, their sawtooth crests catching the light; a thin waterfall drops into the valley and a rainbow forms in its mist (static); turquoise surf rolls onto a gold crescent of sand; the ghost paddles in, pulls the kayak up the beach and stands holding the paddle while shells appear on the sand. Moving: the ghost (1, lands then two steps), 1 waterfall shimmer line, 1 tropicbird gliding, 3 small glints on the water, 2 surf lines. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kauai`.
- **From a zip:** Settings → Display → Install theme → upload `kauai.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
