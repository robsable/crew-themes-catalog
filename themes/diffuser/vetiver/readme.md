# 🌾 Vetiver

Straw gold and smoky root brown, cool shade on a hot day. Light mode is warm linen with deep root brown.

![Vetiver: dark and light colors, chat, art and idle scene](../../../docs/cards/vetiver.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | VETIVER CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + Courier Prime | `styles/fonts/` |
| Bot name | VETIVER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint tuft of vetiver roots and grass rests in the bottom-right corner, with a few soft straw-coloured mist puffs above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cool, shaded room on a hot afternoon; woven khus (vetiver root) screens hang in the doorway and half-rolled at the window, with bright heat glowing through; a pot of tall vetiver grass, a clay water pot, and on the bench a jar of roots, a dropper bottle and the Spheres-style glass diffuser; smoky straw-colored mist rises and slowly fills the room while the ghost floats in with a bundle of roots. Cheap mist: about 70 small soft puffs, each its own element that fades in once and drifts up a few px, then stays. Moving: ~70 mist puffs (one fade-in each), 1 small wind chime sways, 1 diffuser LED ring pulses, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint tuft of vetiver roots and grass rests in the bottom-right corner, with a few soft straw-coloured mist puffs above it; the middle stays empty. | always on |
| `scene`: a cool, shaded room on a hot afternoon; woven khus (vetiver root) screens hang in the doorway and half-rolled at the window, with bright heat glowing through; a pot of tall vetiver grass, a clay water pot, and on the bench a jar of roots, a dropper bottle and the Spheres-style glass diffuser; smoky straw-colored mist rises and slowly fills the room while the ghost floats in with a bundle of roots. Cheap mist: about 70 small soft puffs, each its own element that fades in once and drifts up a few px, then stays. Moving: ~70 mist puffs (one fade-in each), 1 small wind chime sways, 1 diffuser LED ring pulses, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `vetiver`.
- **From a zip:** Settings → Display → Install theme → upload `vetiver.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
