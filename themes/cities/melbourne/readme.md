# 🚋 Melbourne

Tram green and laneway coffee. Light mode is four seasons in one day.

![Melbourne: dark and light colors, chat, art and idle scene](../../../docs/cards/melbourne.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MELBOURNE CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | everforest-dark (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Azeret Mono | `styles/fonts/` |
| Bot name | MELBOURNE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the upper-right corner the weather slowly flips between a soft sun and a small rain cloud with a light shower, a little patch of laneway brick with a painted flower and heart sits in the bottom-left corner, and in the bottom-right the ghost stands with its paint can beside a gently steaming flat white. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A green-and-cream tram glides past, a laneway wall fills with bright street art, a flat white steams on a cafe table, the weather flips from sun to rain and back. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the upper-right corner the weather slowly flips between a soft sun and a small rain cloud with a light shower, a little patch of laneway brick with a painted flower and heart sits in the bottom-left corner, and in the bottom-right the ghost stands with its paint can beside a gently steaming flat white. | always on |
| `scene`: A green-and-cream tram glides past, a laneway wall fills with bright street art, a flat white steams on a cafe table, the weather flips from sun to rain and back. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `melbourne`.
- **From a zip:** Settings → Display → Install theme → upload `melbourne.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
