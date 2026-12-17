# 🌺 Singapore

Orchid purple over a deep garden green. Light mode is fresh shophouse white with a rich orchid.

![Singapore: dark and light colors, chat, art and idle scene](../../../docs/cards/singapore.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SINGAPORE CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + Red Hat Mono | `styles/fonts/` |
| Bot name | SINGAPORE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint orchid sprig with three purple blooms rises from the bottom-right corner beside two still leaves, and sways a little now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a warm night over made-up towers with green roof gardens; on the left a river edged with rain trees and a palm, where an old wooden bumboat glides by; a row of pastel shophouses with louvred shutters and orchid window boxes lights up along the five-foot way; a hawker stall glows on the right and the ghost visits with kaya toast. Moving: 1 bumboat, 2 steam puffs from the kopi, 2 birds, 3 river glints, shop windows light one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint orchid sprig with three purple blooms rises from the bottom-right corner beside two still leaves, and sways a little now and then; the middle stays empty. | always on |
| `scene`: a warm night over made-up towers with green roof gardens; on the left a river edged with rain trees and a palm, where an old wooden bumboat glides by; a row of pastel shophouses with louvred shutters and orchid window boxes lights up along the five-foot way; a hawker stall glows on the right and the ghost visits with kaya toast. Moving: 1 bumboat, 2 steam puffs from the kopi, 2 birds, 3 river glints, shop windows light one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `singapore`.
- **From a zip:** Settings → Display → Install theme → upload `singapore.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
