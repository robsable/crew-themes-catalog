# ☿️ Mercury

Sun-white gold on hot gray-black. Light mode is bleached dayside stone.

![Mercury: dark and light colors, chat, art and idle scene](../../../docs/cards/mercury.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MERCURY CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + Martian Mono | `styles/fonts/` |
| Bot name | MERCURY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A still Mercury dawn: a faint white-gold sun rests half over a low crater rim in the bottom-right corner, a gray plain line with two small boulders and their long shadows runs along the bottom, and one thin heat-shimmer line wavers slowly over the rim; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cratered gray plain lies under a black sky; a huge sun climbs over the far crater rim and floods the horizon with white-gold light; heat shimmer rises over the rocks; every boulder throws a long, sharp shadow away from the sun; the ghost in a sun visor stands on the plain beside its own long shadow while a pebble rolls slowly past. Moving: 3 heat-shimmer lines (gentle waver), the sun's glow (slow pulse, opacity only), 1 pebble roll. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A still Mercury dawn: a faint white-gold sun rests half over a low crater rim in the bottom-right corner, a gray plain line with two small boulders and their long shadows runs along the bottom, and one thin heat-shimmer line wavers slowly over the rim; the middle stays empty. | always on |
| `scene`: a cratered gray plain lies under a black sky; a huge sun climbs over the far crater rim and floods the horizon with white-gold light; heat shimmer rises over the rocks; every boulder throws a long, sharp shadow away from the sun; the ghost in a sun visor stands on the plain beside its own long shadow while a pebble rolls slowly past. Moving: 3 heat-shimmer lines (gentle waver), the sun's glow (slow pulse, opacity only), 1 pebble roll. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mercury`.
- **From a zip:** Settings → Display → Install theme → upload `mercury.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
