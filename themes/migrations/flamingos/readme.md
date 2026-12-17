# 🦩 Flamingos

Flamingo pink and carmine on salt-white soda lakes in the Rift Valley haze. Light mode is pale salt-crust paper with deep flamingo magenta.

![Flamingos: dark and light colors, chat, art and idle scene](../../../docs/cards/flamingos.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FLAMINGO CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Martian Mono | `styles/fonts/` |
| Bot name | FLAMINGO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint flamingos fly low in the bottom-right corner, necks out and legs trailing, and a third flies slowly on ahead of them toward the next lake; now and then a soft glint twinkles; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a hazy morning on an East African soda lake; a rift escarpment and a lone volcano cone stand behind pale brine crusted with salt-white flats; a far shoreline fills in with a pink rim of thousands of flamingos; flocks wade and filter-feed, heads down, with soft reflections; a dotted line draws across the sky and a skein of flamingos flies it toward the next lake; the ghost stands on the salt crust with a woven kiondo basket. Moving: the ghost (1), 1 flamingo joining the skein, 2 heads dipping to feed, 1 wader stepping, 3 glints on the brine. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint flamingos fly low in the bottom-right corner, necks out and legs trailing, and a third flies slowly on ahead of them toward the next lake; now and then a soft glint twinkles; the middle stays empty. | always on |
| `scene`: a hazy morning on an East African soda lake; a rift escarpment and a lone volcano cone stand behind pale brine crusted with salt-white flats; a far shoreline fills in with a pink rim of thousands of flamingos; flocks wade and filter-feed, heads down, with soft reflections; a dotted line draws across the sky and a skein of flamingos flies it toward the next lake; the ghost stands on the salt crust with a woven kiondo basket. Moving: the ghost (1), 1 flamingo joining the skein, 2 heads dipping to feed, 1 wader stepping, 3 glints on the brine. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `flamingos`.
- **From a zip:** Settings → Display → Install theme → upload `flamingos.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
