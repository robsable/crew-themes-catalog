# 🥄 Khokhloma

Gold and cinnabar berry swirls on black lacquered wood. Light mode is warm linden-wood cream with deep old gold.

![Khokhloma: dark and light colors, chat, art and idle scene](../../../docs/cards/khokhloma.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KHOKHLOMA CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + IBM Plex Mono | `styles/fonts/` |
| Bot name | KHOKHLOMA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint Khokhloma berry sprays in gold and cinnabar curl up from the bottom-right corner, and a small gold glint by them comes and goes; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a log-walled village workshop on a winter evening; a hanging lamp casts a warm static glow; a big black dish with a gold rim and a berry rosette stands in the middle; finished bowls and spoons line the left of the table and a shelf; on the right the pieces wait as bare linden wood, then turn black, then get their gold and red swirls one at a time as a fine brush paints them; outside the carved window a bullfinch lands on the snowy sill by the birches; the ghost shows off a painted spoon. Moving: 1 brush (small strokes), 1 bullfinch (lands, then hops), the ghost (1, float); 3 bowls go from bare wood to black to painted in steps (static swaps), 4 gold glints (still). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint Khokhloma berry sprays in gold and cinnabar curl up from the bottom-right corner, and a small gold glint by them comes and goes; the middle stays empty. | always on |
| `scene`: a log-walled village workshop on a winter evening; a hanging lamp casts a warm static glow; a big black dish with a gold rim and a berry rosette stands in the middle; finished bowls and spoons line the left of the table and a shelf; on the right the pieces wait as bare linden wood, then turn black, then get their gold and red swirls one at a time as a fine brush paints them; outside the carved window a bullfinch lands on the snowy sill by the birches; the ghost shows off a painted spoon. Moving: 1 brush (small strokes), 1 bullfinch (lands, then hops), the ghost (1, float); 3 bowls go from bare wood to black to painted in steps (static swaps), 4 gold glints (still). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `khokhloma`.
- **From a zip:** Settings → Display → Install theme → upload `khokhloma.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
