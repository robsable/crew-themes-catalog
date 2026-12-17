# 🪔 Diwali

Saffron, marigold and gold on deep plum. Light mode is warm festival cream. A rangoli grows dot by dot when you step away.

![Diwali: dark and light colors, chat, art and idle scene](../../../docs/cards/diwali.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DIYA CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | rose-pine (dark), rose-pine-dawn (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + Martian Mono | `styles/fonts/` |
| Bot name | DIYA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A short row of clay diyas glows in each bottom corner, their flames flickering softly over warm pools of light, while a faint marigold-and-mango-leaf garland swags across the upper-right corner just below the top bar, swaying a hair; in light mode the glow turns to soft festival-cream warmth. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A rangoli pattern draws itself dot by dot in marigold, pink and teal; a row of diya lamps lights up one by one; a marigold garland hangs at the top; soft sparkles. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A short row of clay diyas glows in each bottom corner, their flames flickering softly over warm pools of light, while a faint marigold-and-mango-leaf garland swags across the upper-right corner just below the top bar, swaying a hair; in light mode the glow turns to soft festival-cream warmth. | always on |
| `scene`: A rangoli pattern draws itself dot by dot in marigold, pink and teal; a row of diya lamps lights up one by one; a marigold garland hangs at the top; soft sparkles. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `diwali`.
- **From a zip:** Settings → Display → Install theme → upload `diwali.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
