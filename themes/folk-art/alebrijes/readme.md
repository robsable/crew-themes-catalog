# 🦎 Alebrijes

Hot pink, turquoise and lime spots on a deep Oaxaca-night violet. Light mode is pink-washed plaster with deep magenta.

![Alebrijes: dark and light colors, chat, art and idle scene](../../../docs/cards/alebrijes.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ALEBRIJES CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Martian Mono | `styles/fonts/` |
| Bot name | ALEBRIJES CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few faint paint spots, a hot pink swirl and a turquoise zigzag sit in the bottom-right corner over a low pink zigzag border; now and then one spot glows a little and a tiny sparkle twinkles; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a carver's workshop in Oaxaca at dusk; agave hills glow orange through a turquoise window; a warm lamp (static glow) hangs over a long table with paint jars; the creatures get painted one at a time: a lime owl, a hot pink winged beast with turquoise spots, a turquoise beast with lime spots, while a last one waits in bare copal wood; finished pieces line the shelf; a hummingbird visits the window; the ghost dabs on the last spots with its brush. Moving: the ghost (1, float), 1 hummingbird (hover), 3 creatures painted (static steps, one at a time), 3 paint sparkles (opacity only). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A few faint paint spots, a hot pink swirl and a turquoise zigzag sit in the bottom-right corner over a low pink zigzag border; now and then one spot glows a little and a tiny sparkle twinkles; the middle stays empty. | always on |
| `scene`: a carver's workshop in Oaxaca at dusk; agave hills glow orange through a turquoise window; a warm lamp (static glow) hangs over a long table with paint jars; the creatures get painted one at a time: a lime owl, a hot pink winged beast with turquoise spots, a turquoise beast with lime spots, while a last one waits in bare copal wood; finished pieces line the shelf; a hummingbird visits the window; the ghost dabs on the last spots with its brush. Moving: the ghost (1, float), 1 hummingbird (hover), 3 creatures painted (static steps, one at a time), 3 paint sparkles (opacity only). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `alebrijes`.
- **From a zip:** Settings → Display → Install theme → upload `alebrijes.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
