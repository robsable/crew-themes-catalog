# 🧡 Thai Tea

Bright Thai tea orange on a deep teal Bangkok night. Light mode is creamy milk tea.

![Thai Tea: dark and light colors, chat, art and idle scene](../../../docs/cards/thai-tea.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | THAI TEA CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + JetBrains Mono | `styles/fonts/` |
| Bot name | THAI TEA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A soi at night at the edges: a faint overhead wire runs along the bottom, a short string of warm bulbs hangs in the bottom-right corner, and one more bulb glows softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | night on a Bangkok soi, shophouse windows light up under a tangle of wires; a steel tea cart under a striped umbrella brews tea in a tall pot and strains it through a cloth sock filter; tall glasses of ice fill one by one with bright orange tea and a milk float; plastic stools wait on the pavement; a house gecko creeps across a wall; the ghost floats in holding a tall glass. Moving: 4 glasses (fill one at a time), 3 steam puffs (fade in once), 3 string bulbs (small twinkle), 1 gecko (short crawl). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A soi at night at the edges: a faint overhead wire runs along the bottom, a short string of warm bulbs hangs in the bottom-right corner, and one more bulb glows softly now and then; the middle stays empty. | always on |
| `scene`: night on a Bangkok soi, shophouse windows light up under a tangle of wires; a steel tea cart under a striped umbrella brews tea in a tall pot and strains it through a cloth sock filter; tall glasses of ice fill one by one with bright orange tea and a milk float; plastic stools wait on the pavement; a house gecko creeps across a wall; the ghost floats in holding a tall glass. Moving: 4 glasses (fill one at a time), 3 steam puffs (fade in once), 3 string bulbs (small twinkle), 1 gecko (short crawl). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `thai-tea`.
- **From a zip:** Settings → Display → Install theme → upload `thai-tea.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
