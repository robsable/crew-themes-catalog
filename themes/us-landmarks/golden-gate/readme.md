# 🌉 Golden Gate Bridge

International Orange through fog grey. Light mode is soft fog white with deep bridge red.

![Golden Gate Bridge: dark and light colors, chat, art and idle scene](../../../docs/cards/golden-gate.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GOLDEN GATE CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + Red Hat Mono | `styles/fonts/` |
| Bot name | GOLDEN GATE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint International Orange bridge tower with its deck and cables sits in the bottom-right corner, and a small band of fog rolls very slowly past it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a golden-hour sky over the bay with the Marin hills on the left and a low far shore on the right; the two Art Deco towers rise in International Orange, the main cables swing between them and the hangers drop to the deck; the ghost floats in wearing orange earmuffs. Moving: a small fog band rolls under the deck, 1 sailboat glides, 2 gulls drift. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint International Orange bridge tower with its deck and cables sits in the bottom-right corner, and a small band of fog rolls very slowly past it; the middle stays empty. | always on |
| `scene`: a golden-hour sky over the bay with the Marin hills on the left and a low far shore on the right; the two Art Deco towers rise in International Orange, the main cables swing between them and the hangers drop to the deck; the ghost floats in wearing orange earmuffs. Moving: a small fog band rolls under the deck, 1 sailboat glides, 2 gulls drift. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `golden-gate`.
- **From a zip:** Settings → Display → Install theme → upload `golden-gate.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
