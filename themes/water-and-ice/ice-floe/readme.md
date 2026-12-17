# 🐧 Ice Floe

Deep sea-green water and white ice. When you step away, penguins come out to play.

![Ice Floe: dark and light colors, chat, art and idle scene](../../../docs/cards/ice-floe.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ICE CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | nord (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Azeret Mono | `styles/fonts/` |
| Bot name | ICE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Gentle waves along the bottom of the window, with a few chunks of ice bobbing. | `overlays/waves.html` |
| While-working scene | — | — |
| Idle scene | After 60 seconds idle the window dims, an ice floe forms along the bottom, and penguins waddle across it and belly-slide. Any input clears it. | `overlays/penguins.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `waves`: Gentle waves along the bottom of the window, with a few chunks of ice bobbing. | always on |
| `penguins`: After 60 seconds idle the window dims, an ice floe forms along the bottom, and penguins waddle across it and belly-slide. Any input clears it. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ice-floe`.
- **From a zip:** Settings → Display → Install theme → upload `ice-floe.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
