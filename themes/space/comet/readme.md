# ☄️ Comet

Ice blue and a soft green glow on ice night. Light mode is a frosty morning sky.

![Comet: dark and light colors, chat, art and idle scene](../../../docs/cards/comet.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | COMET CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Space Mono | `styles/fonts/` |
| Bot name | COMET CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet ice-night sky: a few faint stars along the upper right, a small far comet with a blue ion tail and a green dust tail resting in the bottom-right corner by a tiny sun, and two stars that twinkle slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | stars come out and a small far sun glows at the edge; a soft green coma blooms around an icy nucleus; a straight blue ion tail and a curved green dust tail stream away from the sun; the ghost rides the comet like a surfboard, holding on with a little rope. Moving: 2 jets pulse, a shimmer runs along the tail streamers (in a band), 8 ice flecks twinkle. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet ice-night sky: a few faint stars along the upper right, a small far comet with a blue ion tail and a green dust tail resting in the bottom-right corner by a tiny sun, and two stars that twinkle slowly; the middle stays empty. | always on |
| `scene`: stars come out and a small far sun glows at the edge; a soft green coma blooms around an icy nucleus; a straight blue ion tail and a curved green dust tail stream away from the sun; the ghost rides the comet like a surfboard, holding on with a little rope. Moving: 2 jets pulse, a shimmer runs along the tail streamers (in a band), 8 ice flecks twinkle. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `comet`.
- **From a zip:** Settings → Display → Install theme → upload `comet.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
