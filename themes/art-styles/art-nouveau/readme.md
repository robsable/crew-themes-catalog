# 🌿 Art Nouveau

Sage vine green with gilded curves. Light mode is a cream poster.

![Art Nouveau: dark and light colors, chat, art and idle scene](../../../docs/cards/art-nouveau.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | NOUVEAU CREW |
| Text font | EB Garamond (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | everforest-dark (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | EB Garamond + DM Mono | `styles/fonts/` |
| Bot name | NOUVEAU CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A peacock feather hangs from the upper-right corner beside a gilded curl and a few gold glints; a curling vine with two swaying lilies grows from the bottom-left corner, and in the bottom-right the lily-crowned ghost bobs beside a lily while a dragonfly hovers. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Curving vines climb an arched frame, lilies open one by one, a peacock feather unfurls, a dragonfly settles on a leaf. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A peacock feather hangs from the upper-right corner beside a gilded curl and a few gold glints; a curling vine with two swaying lilies grows from the bottom-left corner, and in the bottom-right the lily-crowned ghost bobs beside a lily while a dragonfly hovers. | always on |
| `scene`: Curving vines climb an arched frame, lilies open one by one, a peacock feather unfurls, a dragonfly settles on a leaf. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `art-nouveau`.
- **From a zip:** Settings → Display → Install theme → upload `art-nouveau.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
