# 🗼 Lighthouse

A warm lamp-yellow beam over a deep night sea. Light mode is sea-mist white with harbour blue.

![Lighthouse: dark and light colors, chat, art and idle scene](../../../docs/cards/lighthouse.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LIGHTHOUSE CREW |
| Text font | Merriweather Sans (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Merriweather Sans + IBM Plex Mono | `styles/fonts/` |
| Bot name | LIGHTHOUSE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint striped lighthouse on its rock in the bottom-right corner throws a still, soft gold beam to the left, a low sea line with a few ripples runs along the bottom, and the lamp blinks slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a striped lighthouse stands on dark rocks with the keeper's cottage lit beside it; its beam is a still gradient wedge across the stars and a gold streak on the sea; a small sailboat waits on the water, two gulls hang in the sky, and the ghost floats in wearing a yellow sou'wester. Only six small things move. Moving: the lamp's bright core pulses (1, 10 px), 3 short gold glints shimmer on the sea, the boat bobs (1), the ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint striped lighthouse on its rock in the bottom-right corner throws a still, soft gold beam to the left, a low sea line with a few ripples runs along the bottom, and the lamp blinks slowly; the middle stays empty. | always on |
| `scene`: a striped lighthouse stands on dark rocks with the keeper's cottage lit beside it; its beam is a still gradient wedge across the stars and a gold streak on the sea; a small sailboat waits on the water, two gulls hang in the sky, and the ghost floats in wearing a yellow sou'wester. Only six small things move. Moving: the lamp's bright core pulses (1, 10 px), 3 short gold glints shimmer on the sea, the boat bobs (1), the ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `lighthouse`.
- **From a zip:** Settings → Display → Install theme → upload `lighthouse.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
