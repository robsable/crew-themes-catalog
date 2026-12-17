# 🐑 Faroe Islands

A grey-green North Atlantic day: turf-roofed houses on the headland and Múlafossur falling straight into the sea. Light mode is sea-mist white with deep moss.

![Faroe Islands: dark and light colors, chat, art and idle scene](../../../docs/cards/faroe-islands.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FAROE CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Fira Code | `styles/fonts/` |
| Bot name | FAROE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint green headland with a basalt cliff and a thin white waterfall in the bottom-right corner, one small turf-roofed house on top whose window glows warm now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an overcast day above Gásadalur; steep green peaks rise into a static band of mist with Mykines low on the horizon; the stream runs across the headland and Múlafossur pours off the basalt cliff into a white splash on the sea; the turf-roofed houses appear one by one and their windows light up warm, one at a time; sheep graze on the slope; the ghost walks in along the cliff path with a storm lantern. Moving: the ghost (1, steps along the path then lifts the lantern), 1 sheep (head dip to graze), 3 small water glints, 2 small mist wisps drifting, 2 gulls gliding, window lights (6, switch on one at a time). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint green headland with a basalt cliff and a thin white waterfall in the bottom-right corner, one small turf-roofed house on top whose window glows warm now and then; the middle stays empty. | always on |
| `scene`: an overcast day above Gásadalur; steep green peaks rise into a static band of mist with Mykines low on the horizon; the stream runs across the headland and Múlafossur pours off the basalt cliff into a white splash on the sea; the turf-roofed houses appear one by one and their windows light up warm, one at a time; sheep graze on the slope; the ghost walks in along the cliff path with a storm lantern. Moving: the ghost (1, steps along the path then lifts the lantern), 1 sheep (head dip to graze), 3 small water glints, 2 small mist wisps drifting, 2 gulls gliding, window lights (6, switch on one at a time). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `faroe-islands`.
- **From a zip:** Settings → Display → Install theme → upload `faroe-islands.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
