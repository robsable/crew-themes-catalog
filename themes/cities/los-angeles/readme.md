# 🌴 Los Angeles

Palm sunset pink and freeway gold on a warm violet dusk. Light mode is sun-bleached sand with a deep pink.

![Los Angeles: dark and light colors, chat, art and idle scene](../../../docs/cards/los-angeles.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LOS ANGELES CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Azeret Mono | `styles/fonts/` |
| Bot name | LOS ANGELES CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A warm dusk at the edges: faint pink hills rest along the bottom, a striped sunset sun sits low on the right behind two palm silhouettes that sway gently, and a small plane with a blinking light drifts across the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a pink and gold sunset over layered hills and a small cluster of made-up downtown towers; the sun sinks in banded stripes; a raised freeway with a curving ramp crosses the scene, its lanes dotted with gold headlights and red tail lights; tall palms stand in silhouette and the ghost floats in wearing sunglasses. Moving: 4 cars glide along the freeway, 1 plane with a blinking light, the sun sinks slowly. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A warm dusk at the edges: faint pink hills rest along the bottom, a striped sunset sun sits low on the right behind two palm silhouettes that sway gently, and a small plane with a blinking light drifts across the upper right; the middle stays empty. | always on |
| `scene`: a pink and gold sunset over layered hills and a small cluster of made-up downtown towers; the sun sinks in banded stripes; a raised freeway with a curving ramp crosses the scene, its lanes dotted with gold headlights and red tail lights; tall palms stand in silhouette and the ghost floats in wearing sunglasses. Moving: 4 cars glide along the freeway, 1 plane with a blinking light, the sun sinks slowly. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `los-angeles`.
- **From a zip:** Settings → Display → Install theme → upload `los-angeles.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
