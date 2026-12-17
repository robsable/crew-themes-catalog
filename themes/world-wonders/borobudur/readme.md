# 🌄 Borobudur

Grey volcanic stone terraces and bell stupas rising out of morning mist, with volcanoes behind. Light mode is pale mist with deep moss green.

![Borobudur: dark and light colors, chat, art and idle scene](../../../docs/cards/borobudur.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BOROBUDUR CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Atkinson Hyperlegible Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Atkinson Hyperlegible Mono | `styles/fonts/` |
| Bot name | BOROBUDUR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint stepped stone terraces with a row of small bell stupas rise in the bottom-right corner, and a thin wisp of morning mist drifts slowly past their foot; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | at sunrise the great stone temple rises in six square terraces and three round ones ringed by small bell stupas, crowned by one large stupa; two volcanoes stand behind, one with a thin plume; mist lies in bands over the jungle and palms; the ghost, an early visitor on a hill, wears a batik shoulder cloth. Builds up: the sun rises slowly once, the terraces appear from the base, then the stupas ring by ring. Moving: 1 mist band drifts, 3 birds cross. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint stepped stone terraces with a row of small bell stupas rise in the bottom-right corner, and a thin wisp of morning mist drifts slowly past their foot; the middle stays empty. | always on |
| `scene`: at sunrise the great stone temple rises in six square terraces and three round ones ringed by small bell stupas, crowned by one large stupa; two volcanoes stand behind, one with a thin plume; mist lies in bands over the jungle and palms; the ghost, an early visitor on a hill, wears a batik shoulder cloth. Builds up: the sun rises slowly once, the terraces appear from the base, then the stupas ring by ring. Moving: 1 mist band drifts, 3 birds cross. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `borobudur`.
- **From a zip:** Settings → Display → Install theme → upload `borobudur.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
