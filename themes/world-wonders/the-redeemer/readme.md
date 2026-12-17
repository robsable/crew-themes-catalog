# ⛰️ The Redeemer

Soapstone white and Guanabara bay green under a golden sky. Light mode is pale sea-glass with deep bay green.

![The Redeemer: dark and light colors, chat, art and idle scene](../../../docs/cards/the-redeemer.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | REDEEMER CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Red Hat Mono | `styles/fonts/` |
| Bot name | REDEEMER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint green peak with the small statue on top rests in the bottom-right corner, and one pale cloud drifts very slowly past it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the statue stands small and calm on the forested peak above the bay; a soft halo of light behind it; the rounded rock across the water has a cable car line; white sailboats and a strip of town line the shore; the ghost, in a green sun visor, enjoys the view from a lookout. Moving: 2 clouds drift past the peak, the cable car glides up its wire (1), 1 sailboat sways, the water glints (small band). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint green peak with the small statue on top rests in the bottom-right corner, and one pale cloud drifts very slowly past it; the middle stays empty. | always on |
| `scene`: the statue stands small and calm on the forested peak above the bay; a soft halo of light behind it; the rounded rock across the water has a cable car line; white sailboats and a strip of town line the shore; the ghost, in a green sun visor, enjoys the view from a lookout. Moving: 2 clouds drift past the peak, the cable car glides up its wire (1), 1 sailboat sways, the water glints (small band). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `the-redeemer`.
- **From a zip:** Settings → Display → Install theme → upload `the-redeemer.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
