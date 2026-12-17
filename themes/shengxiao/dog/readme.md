# 🐕 Dog

Warm sienna and a teal gate on dark earth brown. Light mode is a sunny courtyard.

![Dog: dark and light colors, chat, art and idle scene](../../../docs/cards/dog.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DOG CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Source Code Pro | `styles/fonts/` |
| Bot name | DOG CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few faint autumn leaves in gold, rust and sienna rest in the bottom-right corner, and every so often one more drifts slowly down to join them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | late-afternoon light warms a long courtyard wall with a dark tile cap; autumn trees behind it turn gold and rust; a gate with teal doors and an up-turned tile roof appears; fallen leaves gather on the paving; a sienna dog with a curled tail trots up, sits by the gate and smiles; the ghost floats in wearing a teal bandana. Moving: 3 leaves fall, the dog's tail wags. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A few faint autumn leaves in gold, rust and sienna rest in the bottom-right corner, and every so often one more drifts slowly down to join them; the middle stays empty. | always on |
| `scene`: late-afternoon light warms a long courtyard wall with a dark tile cap; autumn trees behind it turn gold and rust; a gate with teal doors and an up-turned tile roof appears; fallen leaves gather on the paving; a sienna dog with a curled tail trots up, sits by the gate and smiles; the ghost floats in wearing a teal bandana. Moving: 3 leaves fall, the dog's tail wags. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `dog`.
- **From a zip:** Settings → Display → Install theme → upload `dog.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
