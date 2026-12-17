# 🏜️ Grand Canyon

Layered rock bands in sunlit orange with violet shadow. Light mode is pale sandstone with deep canyon red.

![Grand Canyon: dark and light colors, chat, art and idle scene](../../../docs/cards/grand-canyon.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CANYON CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Space Mono | `styles/fonts/` |
| Bot name | CANYON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint stepped butte in layered red, orange and cream rock bands rests in the bottom-right corner, and one raven soars very slowly above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a late-sun sky over the far North Rim haze; three stepped buttes rise in layered bands of red, orange and cream with violet shadow faces; the near canyon walls close in on both sides and the green river winds through the gorge below; the ghost floats in with a canteen on a strap. Moving: 2 ravens circle, a band of sunlight slides along one ledge, the river glints (small). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint stepped butte in layered red, orange and cream rock bands rests in the bottom-right corner, and one raven soars very slowly above it; the middle stays empty. | always on |
| `scene`: a late-sun sky over the far North Rim haze; three stepped buttes rise in layered bands of red, orange and cream with violet shadow faces; the near canyon walls close in on both sides and the green river winds through the gorge below; the ghost floats in with a canteen on a strap. Moving: 2 ravens circle, a band of sunlight slides along one ledge, the river glints (small). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `grand-canyon`.
- **From a zip:** Settings → Display → Install theme → upload `grand-canyon.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
