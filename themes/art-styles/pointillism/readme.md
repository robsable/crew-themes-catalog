# 🔴 Pointillism

Peach dots on a dusk park. Light mode is a sunny riverside afternoon.

![Pointillism: dark and light colors, chat, art and idle scene](../../../docs/cards/pointillism.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DOT CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Atkinson Hyperlegible Mono (400, 600; variable font, one file) |
| Code colors | rose-pine (dark), rose-pine-dawn (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Atkinson Hyperlegible Mono | `styles/fonts/` |
| Bot name | DOT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A soft dotted sun glows and twinkles in the upper-right corner; a dotted tree sways gently over a strip of dotted grass in the bottom-left corner, and in the bottom-right the ghost bobs under its small parasol beside dotted water where a tiny sailboat drifts. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A riverside park appears dot by dot: grass, then trees, then people with parasols, a dog, and boats on the water as the light warms. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A soft dotted sun glows and twinkles in the upper-right corner; a dotted tree sways gently over a strip of dotted grass in the bottom-left corner, and in the bottom-right the ghost bobs under its small parasol beside dotted water where a tiny sailboat drifts. | always on |
| `scene`: A riverside park appears dot by dot: grass, then trees, then people with parasols, a dog, and boats on the water as the light warms. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `pointillism`.
- **From a zip:** Settings → Display → Install theme → upload `pointillism.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
