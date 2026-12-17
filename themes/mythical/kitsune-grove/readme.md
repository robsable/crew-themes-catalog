# 🦊 Kitsune Grove

Fox-fire orange and soft blue wisps on night red-brown. Light mode is warm paper.

![Kitsune Grove: dark and light colors, chat, art and idle scene](../../../docs/cards/kitsune-grove.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KITSUNE CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Fira Code | `styles/fonts/` |
| Bot name | KITSUNE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet night grove at the edges: a few faint bamboo stalks rise along the bottom right with a small stone lantern glowing softly at their foot, a low mist rests along the bottom, and one soft blue fox-fire wisp drifts slowly beside the stalks; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | bamboo stalks rise out of the mist along a night grove path; two stone lanterns light up one after the other; a small wooden gate with a shingle roof appears at the end of the stepping stones; a white fox with five fluffy tails settles beside it and smiles; three blue fox-fire wisps drift up; the ghost floats in holding a glowing paper lantern. Moving: the fox's tails sway, 3 wisps float, the lantern glow pulses. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet night grove at the edges: a few faint bamboo stalks rise along the bottom right with a small stone lantern glowing softly at their foot, a low mist rests along the bottom, and one soft blue fox-fire wisp drifts slowly beside the stalks; the middle stays empty. | always on |
| `scene`: bamboo stalks rise out of the mist along a night grove path; two stone lanterns light up one after the other; a small wooden gate with a shingle roof appears at the end of the stepping stones; a white fox with five fluffy tails settles beside it and smiles; three blue fox-fire wisps drift up; the ghost floats in holding a glowing paper lantern. Moving: the fox's tails sway, 3 wisps float, the lantern glow pulses. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kitsune-grove`.
- **From a zip:** Settings → Display → Install theme → upload `kitsune-grove.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
