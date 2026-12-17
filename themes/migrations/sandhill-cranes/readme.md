# 🪶 Sandhill Cranes

Prairie rose and gold as the cranes lift off the Platte at dawn. Light mode is soft rose paper with deep crane-crown red.

![Sandhill Cranes: dark and light colors, chat, art and idle scene](../../../docs/cards/sandhill-cranes.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SANDHILL CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + DM Mono | `styles/fonts/` |
| Bot name | SANDHILL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A dawn river roost: a faint sandbar lined with tiny roosting cranes runs along the bottom edge, a soft rose-gold sun glow sits low in the bottom-right corner, and now and then a small skein of four cranes glides slowly across the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dawn on the Platte River in Nebraska; the sun lifts over a cottonwood bank and warms the sky from violet to rose and gold (static glows); the braided river fills with sandbars and thousands of cranes packed shoulder to shoulder; skeins of cranes stream across the sky; three cranes call and feed on the near bar; the ghost walks the mown path through prairie grass with a folded river map. Moving: the ghost (1), 2 cranes gliding in to land (one at a time), 1 small skein drifting across, 1 calling crane (head bob), 3 glints on the water. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A dawn river roost: a faint sandbar lined with tiny roosting cranes runs along the bottom edge, a soft rose-gold sun glow sits low in the bottom-right corner, and now and then a small skein of four cranes glides slowly across the upper right; the middle stays empty. | always on |
| `scene`: dawn on the Platte River in Nebraska; the sun lifts over a cottonwood bank and warms the sky from violet to rose and gold (static glows); the braided river fills with sandbars and thousands of cranes packed shoulder to shoulder; skeins of cranes stream across the sky; three cranes call and feed on the near bar; the ghost walks the mown path through prairie grass with a folded river map. Moving: the ghost (1), 2 cranes gliding in to land (one at a time), 1 small skein drifting across, 1 calling crane (head bob), 3 glints on the water. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sandhill-cranes`.
- **From a zip:** Settings → Display → Install theme → upload `sandhill-cranes.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
