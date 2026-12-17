# 🎸 Grunge

Flannel red, faded denim and olive on rain-gray garage charcoal. Light mode is washed-out cotton.

![Grunge: dark and light colors, chat, art and idle scene](../../../docs/cards/grunge.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GRUNGE CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + Courier Prime | `styles/fonts/` |
| Bot name | GRUNGE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint electric guitar leans on its stand at the bottom right, with an amp's small red power light glowing softly beside it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cinder-block garage fills in under a string of warm bulbs; the roll-up door lifts on gray, rainy daylight and a wet driveway; an amp stack, a guitar on its stand and a drum kit on an olive rug set up one by one; the ghost floats in at the mic with a flannel shirt tied round its middle. Moving: the amp lights pulse, a raindrop drips from the door edge, the crash cymbal shimmers. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint electric guitar leans on its stand at the bottom right, with an amp's small red power light glowing softly beside it now and then; the middle stays empty. | always on |
| `scene`: a cinder-block garage fills in under a string of warm bulbs; the roll-up door lifts on gray, rainy daylight and a wet driveway; an amp stack, a guitar on its stand and a drum kit on an olive rug set up one by one; the ghost floats in at the mic with a flannel shirt tied round its middle. Moving: the amp lights pulse, a raindrop drips from the door edge, the crash cymbal shimmers. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `grunge`.
- **From a zip:** Settings → Display → Install theme → upload `grunge.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
