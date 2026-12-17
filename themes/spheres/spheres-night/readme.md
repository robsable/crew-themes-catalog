# 🌙 Spheres at Night

Lamp-lit periwinkle on a deep downtown night, with glowing white glass. Light mode is a pale blue dusk.

![Spheres at Night: dark and light colors, chat, art and idle scene](../../../docs/cards/spheres-night.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | NIGHT DOME CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + JetBrains Mono | `styles/fonts/` |
| Bot name | NIGHT DOME CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint periwinkle dome frame of the Spheres rises from the bottom-right corner on a thin ground line, with one star twinkling above and a warm light glowing softly inside the dome; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | night at 7th and Lenora. Office towers fill in window by window (a dark striped tower on the right); the three spheres light up from inside, white steel glowing over lit trees and plants; bare street trees wrapped in warm-white lights line the sidewalk; a street lamp and a green signal come on; the ghost floats in wearing a strand of fairy lights. Moving: 1 car drives past, 6 tree lights twinkle, 1 signal changes colour. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint periwinkle dome frame of the Spheres rises from the bottom-right corner on a thin ground line, with one star twinkling above and a warm light glowing softly inside the dome; the middle stays empty. | always on |
| `scene`: night at 7th and Lenora. Office towers fill in window by window (a dark striped tower on the right); the three spheres light up from inside, white steel glowing over lit trees and plants; bare street trees wrapped in warm-white lights line the sidewalk; a street lamp and a green signal come on; the ghost floats in wearing a strand of fairy lights. Moving: 1 car drives past, 6 tree lights twinkle, 1 signal changes colour. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `spheres-night`.
- **From a zip:** Settings → Display → Install theme → upload `spheres-night.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
