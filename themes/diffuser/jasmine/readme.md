# 🌸 Jasmine

Blush pink jasmine buds and pale star flowers on a rosy moonlit night. Light mode is petal pink with deep raspberry.

![Jasmine: dark and light colors, chat, art and idle scene](../../../docs/cards/jasmine.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | JASMINE CREW |
| Text font | EB Garamond (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | EB Garamond + DM Mono | `styles/fonts/` |
| Bot name | JASMINE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint spray of white jasmine with pink buds leans in from the bottom-right corner, with a few soft blush mist puffs above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a rosy moonlit bedroom; an arched window frames the full moon and a pink jasmine vine climbs the frame, blush buds opening into pale star flowers along it; a sheer curtain, the corner of the bed, and on the nightstand a dish of picked flowers, a dropper bottle and the Spheres-style glass diffuser; soft blush-pink mist rises and slowly fills the room while the ghost floats in wearing a jasmine crown. Cheap mist: about 70 small soft puffs, each its own element that fades in once and drifts up a few px, then stays. Moving: ~70 mist puffs (one fade-in each), 3 petals drift down past the window, 2 stars twinkle, 1 diffuser LED ring pulses, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint spray of white jasmine with pink buds leans in from the bottom-right corner, with a few soft blush mist puffs above it; the middle stays empty. | always on |
| `scene`: a rosy moonlit bedroom; an arched window frames the full moon and a pink jasmine vine climbs the frame, blush buds opening into pale star flowers along it; a sheer curtain, the corner of the bed, and on the nightstand a dish of picked flowers, a dropper bottle and the Spheres-style glass diffuser; soft blush-pink mist rises and slowly fills the room while the ghost floats in wearing a jasmine crown. Cheap mist: about 70 small soft puffs, each its own element that fades in once and drifts up a few px, then stays. Moving: ~70 mist puffs (one fade-in each), 3 petals drift down past the window, 2 stars twinkle, 1 diffuser LED ring pulses, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `jasmine`.
- **From a zip:** Settings → Display → Install theme → upload `jasmine.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
