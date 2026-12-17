# 🐂 Ox

Ochre and warm clay on dark earth for the steady Earth Ox. Light mode is sunlit straw paper.

![Ox: dark and light colors, chat, art and idle scene](../../../docs/cards/ox.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | OX CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + DM Mono | `styles/fonts/` |
| Bot name | OX CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Four faint clay rice terraces step down into the bottom-right corner, each with a thin line of water, and one small bird glides very slowly above them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | clay hills glow under a low evening sun; five rice terraces step down the slope; a friendly ox walks along the top dike and, terrace by terrace, water spills in and fills the paddies with sky; rice seedlings poke up; the ghost floats by in a straw hat. Moving: the ox's legs step slowly, a trickle of water runs over the dike, two birds glide. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Four faint clay rice terraces step down into the bottom-right corner, each with a thin line of water, and one small bird glides very slowly above them; the middle stays empty. | always on |
| `scene`: clay hills glow under a low evening sun; five rice terraces step down the slope; a friendly ox walks along the top dike and, terrace by terrace, water spills in and fills the paddies with sky; rice seedlings poke up; the ghost floats by in a straw hat. Moving: the ox's legs step slowly, a trickle of water runs over the dike, two birds glide. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ox`.
- **From a zip:** Settings → Display → Install theme → upload `ox.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
