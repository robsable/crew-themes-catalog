# 🏰 Alhambra

Carved ivory stucco, lobed arches and star tiles in a palace courtyard at dusk. Light mode is warm plaster with tile cobalt.

![Alhambra: dark and light colors, chat, art and idle scene](../../../docs/cards/alhambra.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ALHAMBRA CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + Victor Mono | `styles/fonts/` |
| Bot name | ALHAMBRA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint carved-stucco lattice fills the bottom-right corner with one lobed arch at its foot, and a small brass lantern glows slowly inside the arch; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | at dusk a palace courtyard, a long arcade of lobed arches on slender columns, carved stucco lattice above, a red-earth tower behind and the snowy Sierra Nevada on both sides; a star-tile band edges the marble floor around a round basin fountain; the ghost, a quiet visitor, holds a pomegranate. Builds up: stars come out one at a time, the star tiles fill in along the band, then the brass lanterns light in turn. Moving: the fountain jets play, 3 swallows cross. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint carved-stucco lattice fills the bottom-right corner with one lobed arch at its foot, and a small brass lantern glows slowly inside the arch; the middle stays empty. | always on |
| `scene`: at dusk a palace courtyard, a long arcade of lobed arches on slender columns, carved stucco lattice above, a red-earth tower behind and the snowy Sierra Nevada on both sides; a star-tile band edges the marble floor around a round basin fountain; the ghost, a quiet visitor, holds a pomegranate. Builds up: stars come out one at a time, the star tiles fill in along the band, then the brass lanterns light in turn. Moving: the fountain jets play, 3 swallows cross. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `alhambra`.
- **From a zip:** Settings → Display → Install theme → upload `alhambra.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
