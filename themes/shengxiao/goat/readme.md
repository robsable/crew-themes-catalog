# 🐐 Goat

Wool cream and hillside moss on dark loam. Light mode is a pale misty morning.

![Goat: dark and light colors, chat, art and idle scene](../../../docs/cards/goat.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GOAT CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Fira Mono | `styles/fonts/` |
| Bot name | GOAT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint moss-green hill curves up into the bottom-right corner with a soft band of morning mist resting on it, a low ridge line runs along the bottom, and the mist drifts very slowly back and forth; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dawn light grows behind a misty terraced hill; far ridges fade in, mist settles in soft bands and a dry-stone wall appears along the slope; two small goats graze on the hillside; a fluffy cream goat with curled horns trots onto the near meadow and smiles; the ghost floats beside it in a knitted wool scarf. Moving: a grazing goat's head bobs, two mist puffs drift slowly, the scarf fringe sways. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint moss-green hill curves up into the bottom-right corner with a soft band of morning mist resting on it, a low ridge line runs along the bottom, and the mist drifts very slowly back and forth; the middle stays empty. | always on |
| `scene`: dawn light grows behind a misty terraced hill; far ridges fade in, mist settles in soft bands and a dry-stone wall appears along the slope; two small goats graze on the hillside; a fluffy cream goat with curled horns trots onto the near meadow and smiles; the ghost floats beside it in a knitted wool scarf. Moving: a grazing goat's head bobs, two mist puffs drift slowly, the scarf fringe sways. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `goat`.
- **From a zip:** Settings → Display → Install theme → upload `goat.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
