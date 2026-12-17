# 🚗 Flying Car

Sunset orange over a dusk-plum sky road. Light mode is warm apricot paper with burnt orange.

![Flying Car: dark and light colors, chat, art and idle scene](../../../docs/cards/flying-car.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FLYING CAR CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Azeret Mono | `styles/fonts/` |
| Bot name | FLYING CAR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint striped sunset sun sits half-set on a low plum skyline in the bottom-right corner, a soft sky road line arches along the bottom edge, and now and then a little bubble-top car glides slowly across the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a striped sunset sun sinks behind a low city as the sky turns plum to orange (static glow); round towers with ring decks and saucer tops rise one by one and their window bands light up a few at a time; a sky road arches between them on slim pylons and its edge lights come on; the ghost in driving goggles cruises along in a finned bubble-top car on two soft hover jets. Moving: the car (1, drives in, then glides across and back, its 2 hover-jet glows pulse), 1 tower beacon (slow blink), 1 sparkle (opacity only); the stars, road edge lights and window bands light in still steps. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint striped sunset sun sits half-set on a low plum skyline in the bottom-right corner, a soft sky road line arches along the bottom edge, and now and then a little bubble-top car glides slowly across the upper right; the middle stays empty. | always on |
| `scene`: a striped sunset sun sinks behind a low city as the sky turns plum to orange (static glow); round towers with ring decks and saucer tops rise one by one and their window bands light up a few at a time; a sky road arches between them on slim pylons and its edge lights come on; the ghost in driving goggles cruises along in a finned bubble-top car on two soft hover jets. Moving: the car (1, drives in, then glides across and back, its 2 hover-jet glows pulse), 1 tower beacon (slow blink), 1 sparkle (opacity only); the stars, road edge lights and window bands light in still steps. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `flying-car`.
- **From a zip:** Settings → Display → Install theme → upload `flying-car.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
