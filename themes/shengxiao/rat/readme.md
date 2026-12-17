# 🐀 Rat

Ink blue night with silver moonlight for the clever Water Rat. Light mode is pale rice-paper blue.

![Rat: dark and light colors, chat, art and idle scene](../../../docs/cards/rat.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RAT CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + JetBrains Mono | `styles/fonts/` |
| Bot name | RAT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The corner of a dark tiled granary roof rests in the bottom-right corner, and one small star twinkles slowly above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | blue hills settle under a silver moon; a little granary on stilts rises beside a still pond; a woven tray appears on its tiled roof and rice grains pile up into a heap; a silver rat climbs onto the ridge holding one grain and smiles; sacks of rice sit by the stilts; the ghost floats in with a coin purse. Moving: the rat's tail curls, a grain drops now and then, the moon's reflection shimmers. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The corner of a dark tiled granary roof rests in the bottom-right corner, and one small star twinkles slowly above it; the middle stays empty. | always on |
| `scene`: blue hills settle under a silver moon; a little granary on stilts rises beside a still pond; a woven tray appears on its tiled roof and rice grains pile up into a heap; a silver rat climbs onto the ridge holding one grain and smiles; sacks of rice sit by the stilts; the ghost floats in with a coin purse. Moving: the rat's tail curls, a grain drops now and then, the moon's reflection shimmers. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rat`.
- **From a zip:** Settings → Display → Install theme → upload `rat.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
