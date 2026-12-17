# 🦅 Griffin Cliffs

Sky gold and slate blue on dusk violet. Light mode is sunlit cloud.

![Griffin Cliffs: dark and light colors, chat, art and idle scene](../../../docs/cards/griffin-cliffs.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GRIFFIN CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Red Hat Mono | `styles/fonts/` |
| Bot name | GRIFFIN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A dusk sea-cliff edge: a faint cliff wall with a small ledge rests at the bottom right above a soft band of clouds, two loose gold feathers lie near it (one sways very slowly), and a few faint stars sit in the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | stars and a low gold sun come up behind a band of clouds; two tall sea cliffs rise through them; a woven nest with a gold egg and a pale egg settles on the wide ledge; a friendly griffin, eagle in front and lion behind, glides in and lands beside it; the ghost, aviator goggles pushed up on its head, waits by the cliff wall. Moving: the griffin's wings fold down along its back, the cloud band drifts, a loose feather floats down. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A dusk sea-cliff edge: a faint cliff wall with a small ledge rests at the bottom right above a soft band of clouds, two loose gold feathers lie near it (one sways very slowly), and a few faint stars sit in the upper right; the middle stays empty. | always on |
| `scene`: stars and a low gold sun come up behind a band of clouds; two tall sea cliffs rise through them; a woven nest with a gold egg and a pale egg settles on the wide ledge; a friendly griffin, eagle in front and lion behind, glides in and lands beside it; the ghost, aviator goggles pushed up on its head, waits by the cliff wall. Moving: the griffin's wings fold down along its back, the cloud band drifts, a loose feather floats down. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `griffin-cliffs`.
- **From a zip:** Settings → Display → Install theme → upload `griffin-cliffs.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
