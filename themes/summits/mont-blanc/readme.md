# 🚡 Mont Blanc

France and Italy at bright midday: glacier blue on the great white dome. Light mode is crisp snow with deep alpine blue.

![Mont Blanc: dark and light colors, chat, art and idle scene](../../../docs/cards/mont-blanc.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MONT BLANC CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + JetBrains Mono | `styles/fonts/` |
| Bot name | MONT BLANC CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The faint long dome of Mont Blanc rests in the bottom-right corner in glacier blue, with one soft white glint above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Mont Blanc's long white dome stands in full sun with blue shadow on its Maudit shoulders; a glacier tongue with crevasses pours down the middle; the Aiguille du Midi needles rise on the right with a red cable car on its line; red trail markers lead up the snow and the ghost climbs them a step at a time with its camera; an alpine chough perches on the right. Moving: ghost (1, steps up the trail in 4 hops), cable car (1, glides up the cable), ice glints (3, appear one by one), clouds (2, small, drift), chough (1, hops and turns its head). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The faint long dome of Mont Blanc rests in the bottom-right corner in glacier blue, with one soft white glint above it; the middle stays empty. | always on |
| `scene`: Mont Blanc's long white dome stands in full sun with blue shadow on its Maudit shoulders; a glacier tongue with crevasses pours down the middle; the Aiguille du Midi needles rise on the right with a red cable car on its line; red trail markers lead up the snow and the ghost climbs them a step at a time with its camera; an alpine chough perches on the right. Moving: ghost (1, steps up the trail in 4 hops), cable car (1, glides up the cable), ice glints (3, appear one by one), clouds (2, small, drift), chough (1, hops and turns its head). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mont-blanc`.
- **From a zip:** Settings → Display → Install theme → upload `mont-blanc.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
