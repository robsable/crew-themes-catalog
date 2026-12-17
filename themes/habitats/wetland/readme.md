# 🪷 Wetland

Duckweed chartreuse on dark peat. Light mode is a bright reedy morning. A heron wades in among the cattails and lily pads when you step away.

![Wetland: dark and light colors, chat, art and idle scene](../../../docs/cards/wetland.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | WETLAND CREW |
| Text font | Exo 2 (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Exo 2 + Source Code Pro | `styles/fonts/` |
| Bot name | WETLAND CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Marsh edge at dusk: faint cattails stand in the bottom corners, two lily pads with a pink lily float near the bottom right, a ripple ring slowly fades on the water by the pads and a few duckweed glints twinkle; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | mist settles, cattails rise along the banks, lily pads open and two lilies bloom, then a heron wades in and stands still with its reflection. Moving: the heron (wade, then one slow head turn), one dragonfly, one ripple ring. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Marsh edge at dusk: faint cattails stand in the bottom corners, two lily pads with a pink lily float near the bottom right, a ripple ring slowly fades on the water by the pads and a few duckweed glints twinkle; the middle stays empty. | always on |
| `scene`: mist settles, cattails rise along the banks, lily pads open and two lilies bloom, then a heron wades in and stands still with its reflection. Moving: the heron (wade, then one slow head turn), one dragonfly, one ripple ring. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `wetland`.
- **From a zip:** Settings → Display → Install theme → upload `wetland.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
