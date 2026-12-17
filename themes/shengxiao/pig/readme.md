# 🐖 Pig

Lotus pink on deep pond navy. Light mode is pale morning water.

![Pig: dark and light colors, chat, art and idle scene](../../../docs/cards/pig.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PIG CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Victor Mono | `styles/fonts/` |
| Bot name | PIG CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint pink lotus opens on a lily pad in the bottom-right corner beside a second pad, with a soft ripple ring on the water around it that slowly brightens and fades; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the moon comes up over a still night pond and lays a silver streak on the water; reeds and the far bank darken in; lily pads float out and lotus buds rise, then open one by one around a happy pink pig bobbing in a round wooden tub; the ghost floats in holding a lotus flower. Moving: lotuses open once and hold, a ripple ring spreads from the tub, a dragonfly hovers. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint pink lotus opens on a lily pad in the bottom-right corner beside a second pad, with a soft ripple ring on the water around it that slowly brightens and fades; the middle stays empty. | always on |
| `scene`: the moon comes up over a still night pond and lays a silver streak on the water; reeds and the far bank darken in; lily pads float out and lotus buds rise, then open one by one around a happy pink pig bobbing in a round wooden tub; the ghost floats in holding a lotus flower. Moving: lotuses open once and hold, a ripple ring spreads from the tub, a dragonfly hovers. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `pig`.
- **From a zip:** Settings → Display → Install theme → upload `pig.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
