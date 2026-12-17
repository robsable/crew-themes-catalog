# 🛹 Skate Park

Windbreaker teal and sunny yellow on dusk-blue concrete, with a hot-pink pop. Light mode is chalk-white concrete with teal buttons.

![Skate Park: dark and light colors, chat, art and idle scene](../../../docs/cards/skate-park.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SKATE CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Space Mono | `styles/fonts/` |
| Bot name | SKATE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A skate park at dusk around the edges: a faint city skyline runs along the bottom, a yellow skateboard leans in the bottom-right corner beside a cone, and a streetlight at the top right glows softly up and down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a low sunset glows over a city skyline and two palms; a chain-link fence and a streetlight go up; a concrete half-pipe with decks and railings sets down, a boombox and cones on the side; the ghost drops in on a yellow skateboard with its cap on backwards. Moving: the ghost rides the half-pipe back and forth, the streetlight flickers on. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A skate park at dusk around the edges: a faint city skyline runs along the bottom, a yellow skateboard leans in the bottom-right corner beside a cone, and a streetlight at the top right glows softly up and down; the middle stays empty. | always on |
| `scene`: a low sunset glows over a city skyline and two palms; a chain-link fence and a streetlight go up; a concrete half-pipe with decks and railings sets down, a boombox and cones on the side; the ghost drops in on a yellow skateboard with its cap on backwards. Moving: the ghost rides the half-pipe back and forth, the streetlight flickers on. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `skate-park`.
- **From a zip:** Settings → Display → Install theme → upload `skate-park.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
