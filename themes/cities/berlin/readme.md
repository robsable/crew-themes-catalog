# 🚇 Berlin

U-Bahn yellow over red brick arches at dusk. Light mode is pale plaster with a deep mustard.

![Berlin: dark and light colors, chat, art and idle scene](../../../docs/cards/berlin.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BERLIN CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + IBM Plex Mono | `styles/fonts/` |
| Bot name | BERLIN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint red-brick viaduct with two round arches rests in the bottom-right corner, and a small warm lamp glow between them brightens and dims slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a dusk of made-up apartment blocks behind a long red-brick viaduct with round arches; a two-car yellow elevated train rolls across the top; one arch holds a warm snack stand with steam rising; a street lamp, linden trees and a parked bike line the street, and the ghost wanders past with a tray of currywurst. Moving: 1 train, 2 steam puffs, 2 sparrows, the lamp glows, windows light one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint red-brick viaduct with two round arches rests in the bottom-right corner, and a small warm lamp glow between them brightens and dims slowly; the middle stays empty. | always on |
| `scene`: a dusk of made-up apartment blocks behind a long red-brick viaduct with round arches; a two-car yellow elevated train rolls across the top; one arch holds a warm snack stand with steam rising; a street lamp, linden trees and a parked bike line the street, and the ghost wanders past with a tray of currywurst. Moving: 1 train, 2 steam puffs, 2 sparrows, the lamp glows, windows light one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `berlin`.
- **From a zip:** Settings → Display → Install theme → upload `berlin.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
