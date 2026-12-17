# 🎄 Christmas

Pine green, cranberry and cream. Light mode is a cozy morning by the window.

![Christmas: dark and light colors, chat, art and idle scene](../../../docs/cards/christmas.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | COZY CREW |
| Text font | Merriweather Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | gruvbox-dark-medium (dark), gruvbox-light-medium (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Merriweather Sans + Courier Prime | `styles/fonts/` |
| Bot name | COZY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A short swag of warm string lights hangs in the upper-right corner just below the top bar and twinkles slowly bulb by bulb; along the bottom edge a low wooden shelf holds a little lit pine in a cranberry pot in the bottom-left corner and, in the bottom-right, the knit-scarf ghost beside a gently steaming mug of cocoa. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | String lights twinkle on one by one over a small tree, a gingerbread house builds piece by piece, a mug of cocoa steams; the ghost wears a knit scarf. No religious figures; cozy and secular-friendly. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A short swag of warm string lights hangs in the upper-right corner just below the top bar and twinkles slowly bulb by bulb; along the bottom edge a low wooden shelf holds a little lit pine in a cranberry pot in the bottom-left corner and, in the bottom-right, the knit-scarf ghost beside a gently steaming mug of cocoa. | always on |
| `scene`: String lights twinkle on one by one over a small tree, a gingerbread house builds piece by piece, a mug of cocoa steams; the ghost wears a knit scarf. No religious figures; cozy and secular-friendly. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `christmas`.
- **From a zip:** Settings → Display → Install theme → upload `christmas.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
