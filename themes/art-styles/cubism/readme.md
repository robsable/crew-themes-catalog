# 🔷 Cubism

Slate blue facets with ochre shadows. Light mode is a gallery wall.

![Cubism: dark and light colors, chat, art and idle scene](../../../docs/cards/cubism.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CUBE CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | vesper (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Source Code Pro | `styles/fonts/` |
| Bot name | CUBE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A small faceted window sits in the upper-right corner with a two-tone sun that softly pulses and a faceted cloud drifting past; in the bottom-left a corner of the ochre table holds a blue jug and a fruit bowl, and in the bottom-right the faceted ghost in its diamond collar bobs beside a shimmering cube. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A cafe table still life builds itself from flat facets: a jug, a fruit bowl, a window view, each shape sliding into place. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A small faceted window sits in the upper-right corner with a two-tone sun that softly pulses and a faceted cloud drifting past; in the bottom-left a corner of the ochre table holds a blue jug and a fruit bowl, and in the bottom-right the faceted ghost in its diamond collar bobs beside a shimmering cube. | always on |
| `scene`: A cafe table still life builds itself from flat facets: a jug, a fruit bowl, a window view, each shape sliding into place. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cubism`.
- **From a zip:** Settings → Display → Install theme → upload `cubism.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
