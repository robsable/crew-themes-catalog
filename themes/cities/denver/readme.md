# 🏔️ Denver

Aspen gold under a mile-high sky. Light mode is bright mountain sun.

![Denver: dark and light colors, chat, art and idle scene](../../../docs/cards/denver.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DENVER CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Red Hat Mono | `styles/fonts/` |
| Bot name | DENVER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A little grove of golden aspens sways in the bottom-left corner and lets a gold leaf flutter down now and then, a small snowy peak with a low orange sun sits in the bottom-right beside the beanie ghost waving an aspen leaf, and a faint sunset glow with a few twinkling stars warms the upper-right corner. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Snowy peaks behind the city, aspen leaves turn gold and flutter down, a train rolls across the plain, the sun sets in orange. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A little grove of golden aspens sways in the bottom-left corner and lets a gold leaf flutter down now and then, a small snowy peak with a low orange sun sits in the bottom-right beside the beanie ghost waving an aspen leaf, and a faint sunset glow with a few twinkling stars warms the upper-right corner. | always on |
| `scene`: Snowy peaks behind the city, aspen leaves turn gold and flutter down, a train rolls across the plain, the sun sets in orange. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `denver`.
- **From a zip:** Settings → Display → Install theme → upload `denver.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
