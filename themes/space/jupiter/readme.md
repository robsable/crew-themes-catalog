# 🪐 Jupiter

Storm red-orange and cream bands on deep brown-black. Light mode is a warm cream sky.

![Jupiter: dark and light colors, chat, art and idle scene](../../../docs/cards/jupiter.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | JUPITER CREW |
| Text font | Exo 2 (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Exo 2 + Space Mono | `styles/fonts/` |
| Bot name | JUPITER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint banded Jupiter with its Great Red Spot rises out of the bottom-right corner, a tiny yellow moon hangs still beside it, and a few faint stars sit along the right edge, two of them glinting now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | stars come out over the cracked ice of a small moon; giant banded Jupiter rises to fill the sky, the Great Red Spot turning in its belt; a little yellow moon crosses in front, its shadow sliding over the clouds; the ghost lifts a tiny telescope for a look; the ice glints now and then. Moving: the cloud bands (slow drift, small band only), 1 moon transit with its shadow, 5 ice glints (opacity only). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint banded Jupiter with its Great Red Spot rises out of the bottom-right corner, a tiny yellow moon hangs still beside it, and a few faint stars sit along the right edge, two of them glinting now and then; the middle stays empty. | always on |
| `scene`: stars come out over the cracked ice of a small moon; giant banded Jupiter rises to fill the sky, the Great Red Spot turning in its belt; a little yellow moon crosses in front, its shadow sliding over the clouds; the ghost lifts a tiny telescope for a look; the ice glints now and then. Moving: the cloud bands (slow drift, small band only), 1 moon transit with its shadow, 5 ice glints (opacity only). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `jupiter`.
- **From a zip:** Settings → Display → Install theme → upload `jupiter.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
