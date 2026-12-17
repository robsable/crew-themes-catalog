# 🚋 Lisbon

Tram yellow on azulejo navy, with terracotta roofs. Light mode is warm limestone with a deep tile-blue accent.

![Lisbon: dark and light colors, chat, art and idle scene](../../../docs/cards/lisbon.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LISBON CREW |
| Text font | Merriweather Sans (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Merriweather Sans + DM Mono | `styles/fonts/` |
| Bot name | LISBON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint little yellow tram climbs a gentle slope in the bottom-right corner; its headlamp slowly glows brighter and dims; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | golden hour over the wide river, where a sailboat drifts below the far bank; terracotta rooftops tumble down to the water on the left; on the right a steep street climbs past townhouses faced in blue, green and yellow azulejo tiles and painted plaster, with stone corners, iron balconies, green shutters and laundry lines, up to old castle walls and cypresses on the hilltop; the yellow tram grinds uphill under its wire over black-and-white wave cobbles, a lamp glows, and the ghost waits on the pavement with a pastel de nata. Moving: the tram climbs the hill and stops, the sailboat drifts, river glints shimmer, windows and first stars light one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint little yellow tram climbs a gentle slope in the bottom-right corner; its headlamp slowly glows brighter and dims; the middle stays empty. | always on |
| `scene`: golden hour over the wide river, where a sailboat drifts below the far bank; terracotta rooftops tumble down to the water on the left; on the right a steep street climbs past townhouses faced in blue, green and yellow azulejo tiles and painted plaster, with stone corners, iron balconies, green shutters and laundry lines, up to old castle walls and cypresses on the hilltop; the yellow tram grinds uphill under its wire over black-and-white wave cobbles, a lamp glows, and the ghost waits on the pavement with a pastel de nata. Moving: the tram climbs the hill and stops, the sailboat drifts, river glints shimmer, windows and first stars light one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `lisbon`.
- **From a zip:** Settings → Display → Install theme → upload `lisbon.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
