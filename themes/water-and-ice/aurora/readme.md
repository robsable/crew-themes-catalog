# 🛶 Aurora

Green and violet aurora over a dark lake. Light mode is misty lakeside dawn. The ghost drifts in a canoe when you step away.

![Aurora: dark and light colors, chat, art and idle scene](../../../docs/cards/aurora.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | AURORA CREW |
| Text font | Inter (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Inter + JetBrains Mono | `styles/fonts/` |
| Bot name | AURORA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint green and violet aurora ribbons wave slowly across the upper area just below the top bar, while a dark pine shoreline runs along the bottom edge above a calm lake strip with a soft mirrored reflection and slow water glints; the paddle ghost drifts in a tiny cedar canoe near the bottom-right corner. Light mode is a misty lakeside dawn with pale ribbons and a drifting mist band. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Aurora ribbons wave over a calm lake and reflect in the water; a pine shoreline, a loon glides, the ghost drifts in a canoe with a paddle. No snow, no tent. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint green and violet aurora ribbons wave slowly across the upper area just below the top bar, while a dark pine shoreline runs along the bottom edge above a calm lake strip with a soft mirrored reflection and slow water glints; the paddle ghost drifts in a tiny cedar canoe near the bottom-right corner. Light mode is a misty lakeside dawn with pale ribbons and a drifting mist band. | always on |
| `scene`: Aurora ribbons wave over a calm lake and reflect in the water; a pine shoreline, a loon glides, the ghost drifts in a canoe with a paddle. No snow, no tent. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `aurora`.
- **From a zip:** Settings → Display → Install theme → upload `aurora.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
