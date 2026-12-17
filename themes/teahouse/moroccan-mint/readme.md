# 🌿 Moroccan Mint

Fresh mint and polished silver on a riad night. Light mode is pale mint plaster with deep zellige green.

![Moroccan Mint: dark and light colors, chat, art and idle scene](../../../docs/cards/moroccan-mint.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MINT CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Azeret Mono | `styles/fonts/` |
| Bot name | MINT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A riad at the edges: a painted tea glass with a mint sprig, a smaller glass and two little zellige stars rest in the bottom-right corner, and one curl of steam rises and fades over the glass now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a Marrakech riad courtyard open to the night sky; three horseshoe arches with carved plaster frames stand over a green and blue zellige dado; brass star lanterns glow and a little tiled fountain trickles; an orange tree grows in a clay pot; on a round brass tray the ghost raises a silver teapot high and pours a long stream into small painted glasses, each topped with a mint sprig; a ginger cat curls on a red cushion. Moving: 1 pouring stream, 3 glasses fill (one at a time), 3 steam puffs (each fades in once), the fountain ripple (1 small ring), the cat's tail (1 slow flick). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A riad at the edges: a painted tea glass with a mint sprig, a smaller glass and two little zellige stars rest in the bottom-right corner, and one curl of steam rises and fades over the glass now and then; the middle stays empty. | always on |
| `scene`: a Marrakech riad courtyard open to the night sky; three horseshoe arches with carved plaster frames stand over a green and blue zellige dado; brass star lanterns glow and a little tiled fountain trickles; an orange tree grows in a clay pot; on a round brass tray the ghost raises a silver teapot high and pours a long stream into small painted glasses, each topped with a mint sprig; a ginger cat curls on a red cushion. Moving: 1 pouring stream, 3 glasses fill (one at a time), 3 steam puffs (each fades in once), the fountain ripple (1 small ring), the cat's tail (1 slow flick). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `moroccan-mint`.
- **From a zip:** Settings → Display → Install theme → upload `moroccan-mint.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
