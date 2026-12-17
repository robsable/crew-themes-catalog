# 🦄 Unicorn Glade

Pearl lilac and mint on twilight blue. Light mode is a pale lilac dawn.

![Unicorn Glade: dark and light colors, chat, art and idle scene](../../../docs/cards/unicorn-glade.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | UNICORN CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Red Hat Mono | `styles/fonts/` |
| Bot name | UNICORN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet twilight glade: a faint moon with a soft halo rests in the upper right, a low lavender forest line and glade run along the bottom, a small glowing mint and lilac mushroom patch sits in the bottom-right corner with three fireflies slowly glowing nearby; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the moon rises over a twilight forest and lights a soft beam on the glade; a stream winds along the bottom and glowing mint and lilac mushrooms open along the bank; a white unicorn with a pearly horn steps out of the trees and dips its head to drink, sending ripples out; the ghost floats in holding a flower crown; fireflies drift. Moving: 10 fireflies (glow, opacity only), 1 head dip (slow, every few seconds), 8 stream shimmer strokes (opacity). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet twilight glade: a faint moon with a soft halo rests in the upper right, a low lavender forest line and glade run along the bottom, a small glowing mint and lilac mushroom patch sits in the bottom-right corner with three fireflies slowly glowing nearby; the middle stays empty. | always on |
| `scene`: the moon rises over a twilight forest and lights a soft beam on the glade; a stream winds along the bottom and glowing mint and lilac mushrooms open along the bank; a white unicorn with a pearly horn steps out of the trees and dips its head to drink, sending ripples out; the ghost floats in holding a flower crown; fireflies drift. Moving: 10 fireflies (glow, opacity only), 1 head dip (slow, every few seconds), 8 stream shimmer strokes (opacity). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `unicorn-glade`.
- **From a zip:** Settings → Display → Install theme → upload `unicorn-glade.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
