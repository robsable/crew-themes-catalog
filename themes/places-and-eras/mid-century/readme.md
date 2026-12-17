# 🪑 Mid-Century

Walnut, mustard, teal and orange. Light mode is a sunny 1960s room. A starburst clock ticks when you step away.

![Mid-Century: dark and light colors, chat, art and idle scene](../../../docs/cards/mid-century.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MOD CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | gruvbox-dark-soft (dark), solarized-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Space Mono | `styles/fonts/` |
| Bot name | MOD CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Atomic starbursts in mustard, teal, burnt orange and lilac twinkle and spin slowly in the four corners while a faint boomerang pattern drifts along a walnut strip at the bottom edge, where the ghost lounges in its little burnt-orange egg chair in the corner. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A starburst clock ticks on the wall, atomic stars spin slowly, a lava-style lamp glows; the ghost lounges in a mod egg chair. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Atomic starbursts in mustard, teal, burnt orange and lilac twinkle and spin slowly in the four corners while a faint boomerang pattern drifts along a walnut strip at the bottom edge, where the ghost lounges in its little burnt-orange egg chair in the corner. | always on |
| `scene`: A starburst clock ticks on the wall, atomic stars spin slowly, a lava-style lamp glows; the ghost lounges in a mod egg chair. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mid-century`.
- **From a zip:** Settings → Display → Install theme → upload `mid-century.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
