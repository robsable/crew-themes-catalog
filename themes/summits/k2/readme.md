# ⛰️ K2

Steel blue and ice white as a storm clears off the savage pyramid. Light mode is cold paper with deep glacier blue.

![K2: dark and light colors, chat, art and idle scene](../../../docs/cards/k2.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | K2 CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + JetBrains Mono | `styles/fonts/` |
| Bot name | K2 CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint steel-blue K2 pyramid with its ice-white sunlit face rests in the bottom-right corner, and one star softly shows above it through the clearing storm; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | K2 from Concordia under a clearing storm; a break of light opens over the summit (static glow and three faint rays added one at a time) and Broad Peak lights up on the right; the Baltoro glacier runs toward the mountain with dark moraine stripes; an ibex steps onto a boulder; the ghost hikes the moraine in three steps carrying a plain pennant. Moving: the ghost (1, three steps), the ibex (1, head turn), 4 small storm clouds drifting off, the pennant fluttering (1), 3 stars showing in the gap one at a time. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint steel-blue K2 pyramid with its ice-white sunlit face rests in the bottom-right corner, and one star softly shows above it through the clearing storm; the middle stays empty. | always on |
| `scene`: K2 from Concordia under a clearing storm; a break of light opens over the summit (static glow and three faint rays added one at a time) and Broad Peak lights up on the right; the Baltoro glacier runs toward the mountain with dark moraine stripes; an ibex steps onto a boulder; the ghost hikes the moraine in three steps carrying a plain pennant. Moving: the ghost (1, three steps), the ibex (1, head turn), 4 small storm clouds drifting off, the pennant fluttering (1), 3 stars showing in the gap one at a time. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `k2`.
- **From a zip:** Settings → Display → Install theme → upload `k2.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
