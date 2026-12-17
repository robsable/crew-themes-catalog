# 🦩 Salt Flats

Flamingo pink on a dusky lavender mirror of salt. Light mode is bright white salt crust. Flamingos wade in and stand on one leg when you step away.

![Salt Flats: dark and light colors, chat, art and idle scene](../../../docs/cards/salt-flats.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SALT FLATS CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Source Code Pro | `styles/fonts/` |
| Bot name | SALT FLATS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint white salt crust of flat hexagons lines the bottom of the window, a small pink flamingo stands in the bottom-right corner over its own reflection, a soft ripple ring spreads at its feet now and then, and a few salt glints twinkle slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the sky warms at the horizon, salt crust lines draw in, then two flamingos wade in with their reflections and one tucks up a leg. Moving: two flamingos (a step, a neck dip), one ripple ring. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint white salt crust of flat hexagons lines the bottom of the window, a small pink flamingo stands in the bottom-right corner over its own reflection, a soft ripple ring spreads at its feet now and then, and a few salt glints twinkle slowly; the middle stays empty. | always on |
| `scene`: the sky warms at the horizon, salt crust lines draw in, then two flamingos wade in with their reflections and one tucks up a leg. Moving: two flamingos (a step, a neck dip), one ripple ring. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `salt-flats`.
- **From a zip:** Settings → Display → Install theme → upload `salt-flats.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
