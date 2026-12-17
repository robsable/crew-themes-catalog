# 🔴 Mars

Butterscotch on deep Martian rust. Light mode is a pale dusty-peach morning.

![Mars: dark and light colors, chat, art and idle scene](../../../docs/cards/mars.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MARS CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Share Tech Mono (400, 400; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Share Tech Mono | `styles/fonts/` |
| Bot name | MARS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A dusky Martian horizon: faint rust dunes rest along the bottom, a small pale sun glows blue low on the right, and the little moon Phobos drifts very slowly across the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the small sun sinks in a blue sunset glow over rust-red mesas; dunes and rocks fill in; a little six-wheeled rover crawls in from the right, leaving wheel tracks; a dust devil spins far off; the ghost floats by a rock with its rock pick, checking a sample. Moving: 1 rover (slow crawl), 1 dust devil (spin and drift), 8 dust motes and 3 streaks (slow drift). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A dusky Martian horizon: faint rust dunes rest along the bottom, a small pale sun glows blue low on the right, and the little moon Phobos drifts very slowly across the upper right; the middle stays empty. | always on |
| `scene`: the small sun sinks in a blue sunset glow over rust-red mesas; dunes and rocks fill in; a little six-wheeled rover crawls in from the right, leaving wheel tracks; a dust devil spins far off; the ghost floats by a rock with its rock pick, checking a sample. Moving: 1 rover (slow crawl), 1 dust devil (spin and drift), 8 dust motes and 3 streaks (slow drift). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mars`.
- **From a zip:** Settings → Display → Install theme → upload `mars.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
