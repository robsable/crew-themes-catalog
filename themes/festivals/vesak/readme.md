# 🪷 Vesak

Lotus pink lights on a deep jade full-moon night. Light mode is pale pond mist with lotus rose.

![Vesak: dark and light colors, chat, art and idle scene](../../../docs/cards/vesak.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LOTUS CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + DM Mono | `styles/fonts/` |
| Bot name | LOTUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint lotus candles float on a lily pad in the bottom-right corner; the larger flame glows softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a still pond under the Vesak full moon; jade hills line the far shore; a heart-leafed Bodhi tree on the left bank hangs three paper star lanterns with ribbon tails; lotus-flower candles float among lily pads and reeds; the ghost stands on a stone landing and cups one more lotus light to set on the water. Moving: 3 lotus lights (slow drift), the moon's path on the water (soft shimmer), the star lanterns (gentle sway), the ghost's flame (flicker). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint lotus candles float on a lily pad in the bottom-right corner; the larger flame glows softly now and then; the middle stays empty. | always on |
| `scene`: a still pond under the Vesak full moon; jade hills line the far shore; a heart-leafed Bodhi tree on the left bank hangs three paper star lanterns with ribbon tails; lotus-flower candles float among lily pads and reeds; the ghost stands on a stone landing and cups one more lotus light to set on the water. Moving: 3 lotus lights (slow drift), the moon's path on the water (soft shimmer), the star lanterns (gentle sway), the ghost's flame (flicker). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `vesak`.
- **From a zip:** Settings → Display → Install theme → upload `vesak.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
