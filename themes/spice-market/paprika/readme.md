# 🌶️ Paprika

Bright pepper red on a farmhouse porch at harvest dusk. Light mode is whitewash with deep chili red.

![Paprika: dark and light colors, chat, art and idle scene](../../../docs/cards/paprika.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PAPRIKA CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Inconsolata | `styles/fonts/` |
| Bot name | PAPRIKA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint strings of dried red peppers hang in the bottom-right corner, with one soft warm mote glowing above them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the sun sinks over a pepper field and a row of poplars; a whitewashed farmhouse porch with wooden columns, a painted flower border and blue shutters around a warm-lit window fades in; six pepper strings fill up under the beam from the top down; a table with an embroidered cloth sets out two clay bowls heaped with paprika and a few loose pods; the ghost floats in over the field holding a long red pepper. Moving: 6 pepper strings (fill top-down, one string at a time), 3 warm dust motes (slow drift), the pepper strings (tiny sway, 2 at a time). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint strings of dried red peppers hang in the bottom-right corner, with one soft warm mote glowing above them; the middle stays empty. | always on |
| `scene`: the sun sinks over a pepper field and a row of poplars; a whitewashed farmhouse porch with wooden columns, a painted flower border and blue shutters around a warm-lit window fades in; six pepper strings fill up under the beam from the top down; a table with an embroidered cloth sets out two clay bowls heaped with paprika and a few loose pods; the ghost floats in over the field holding a long red pepper. Moving: 6 pepper strings (fill top-down, one string at a time), 3 warm dust motes (slow drift), the pepper strings (tiny sway, 2 at a time). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `paprika`.
- **From a zip:** Settings → Display → Install theme → upload `paprika.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
