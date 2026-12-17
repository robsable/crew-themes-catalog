# 🪟 Stained Glass

Glowing violet glass with lead lines. Light mode is a sunlit window.

![Stained Glass: dark and light colors, chat, art and idle scene](../../../docs/cards/stained-glass.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GLASS CREW |
| Text font | Crimson Pro (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | catppuccin-mocha (dark), catppuccin-latte (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Crimson Pro + Inconsolata | `styles/fonts/` |
| Bot name | GLASS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A small glowing rose window breathes in the upper-right corner below the top bar while a faint sunbeam slowly swings beside it; stripes of colored window light pool on the floor in the bottom-left corner next to a swaying glass leaf, and in the bottom-right the ghost bobs holding a small prism that casts a gently pulsing rainbow. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A tall arched window of colored glass lights up pane by pane as the sun moves; colored light spills across the floor, a bird lands on the sill. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A small glowing rose window breathes in the upper-right corner below the top bar while a faint sunbeam slowly swings beside it; stripes of colored window light pool on the floor in the bottom-left corner next to a swaying glass leaf, and in the bottom-right the ghost bobs holding a small prism that casts a gently pulsing rainbow. | always on |
| `scene`: A tall arched window of colored glass lights up pane by pane as the sun moves; colored light spills across the floor, a bird lands on the sill. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `stained-glass`.
- **From a zip:** Settings → Display → Install theme → upload `stained-glass.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
