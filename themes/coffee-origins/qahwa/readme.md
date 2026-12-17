# 🌙 Qahwa

Polished brass and saffron-pale coffee under a violet desert dusk. Light mode is warm sand with deep dusk violet.

![Qahwa: dark and light colors, chat, art and idle scene](../../../docs/cards/qahwa.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | QAHWA CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Red Hat Mono | `styles/fonts/` |
| Bot name | QAHWA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Desert dusk at the edges: a faint row of Sadu diamonds runs along the bottom, a low dune with two small stars rests in the bottom-right corner, and one more star glows softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dusk over three rows of dunes with date palms on the horizon; the first stars come out one by one; a red, black and white Sadu-style rug edge lies at the front with a brass tray: a dallah over a small brazier of glowing coals, finjan cups filling with pale qahwa, and a plate of dates; the ghost floats in holding a dallah and a sand cat walks in and sits. Moving: 3 steam puffs (fade in once each), 6 stars (fade in once each), 2 finjans filling, 1 sand cat, the coals' small flicker, the ghost's bob. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Desert dusk at the edges: a faint row of Sadu diamonds runs along the bottom, a low dune with two small stars rests in the bottom-right corner, and one more star glows softly now and then; the middle stays empty. | always on |
| `scene`: dusk over three rows of dunes with date palms on the horizon; the first stars come out one by one; a red, black and white Sadu-style rug edge lies at the front with a brass tray: a dallah over a small brazier of glowing coals, finjan cups filling with pale qahwa, and a plate of dates; the ghost floats in holding a dallah and a sand cat walks in and sits. Moving: 3 steam puffs (fade in once each), 6 stars (fade in once each), 2 finjans filling, 1 sand cat, the coals' small flicker, the ghost's bob. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `qahwa`.
- **From a zip:** Settings → Display → Install theme → upload `qahwa.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
