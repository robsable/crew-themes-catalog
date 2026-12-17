# 🌙 Warm Night

For evenings and late work: ember browns and warm peach text with almost no blue light. Light mode is lamplit parchment.

![Warm Night: dark and light colors, chat, art and idle scene](../../../docs/cards/warm-night.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | WARM NIGHT CREW |
| Text font | Merriweather Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Merriweather Sans + Inconsolata | `styles/fonts/` |
| Bot name | WARM NIGHT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint warm crescent moon hangs in the upper-right corner and a tiny cluster of rooftops sits in the bottom-right corner with one lamplit window; the middle stays quiet and there is no blue anywhere. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Very gentle: across the town, lit windows go dark one at a time (a slow two-second dim each) until only three stay lit; the ghost rests in its shawl by the lamp. Nothing slides or travels. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint warm crescent moon hangs in the upper-right corner and a tiny cluster of rooftops sits in the bottom-right corner with one lamplit window; the middle stays quiet and there is no blue anywhere. | always on |
| `scene`: Very gentle: across the town, lit windows go dark one at a time (a slow two-second dim each) until only three stay lit; the ghost rests in its shawl by the lamp. Nothing slides or travels. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `warm-night`.
- **From a zip:** Settings → Display → Install theme → upload `warm-night.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
