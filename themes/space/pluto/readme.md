# 🤍 Pluto

Pink-tan ice on dusky far-out night. Light mode is a pale frost morning.

![Pluto: dark and light colors, chat, art and idle scene](../../../docs/cards/pluto.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PLUTO CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Martian Mono | `styles/fonts/` |
| Bot name | PLUTO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A dusky far-out horizon on Pluto: faint pink-tan hills with two blocky ice peaks rest along the bottom, thin blue haze lines cross a small, still Charon low on the right, and a tiny Sun glints in the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | far-out dusk on Pluto; a tiny bright Sun pricks the sky; soft pink-tan hills and blocky ice peaks rise under thin blue haze layers; a smooth heart-shaped plain of pale ice spreads across the ground; the ghost stands on the ice and plants a little plain flag. Moving: Charon rises once behind the hills (slow, then rests), a small probe glides across and blinks (one pass, opacity blink), the flag flutters (gentle wave). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A dusky far-out horizon on Pluto: faint pink-tan hills with two blocky ice peaks rest along the bottom, thin blue haze lines cross a small, still Charon low on the right, and a tiny Sun glints in the upper right; the middle stays empty. | always on |
| `scene`: far-out dusk on Pluto; a tiny bright Sun pricks the sky; soft pink-tan hills and blocky ice peaks rise under thin blue haze layers; a smooth heart-shaped plain of pale ice spreads across the ground; the ghost stands on the ice and plants a little plain flag. Moving: Charon rises once behind the hills (slow, then rests), a small probe glides across and blinks (one pass, opacity blink), the flag flutters (gentle wave). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `pluto`.
- **From a zip:** Settings → Display → Install theme → upload `pluto.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
