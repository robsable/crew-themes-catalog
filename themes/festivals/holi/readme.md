# 🎨 Holi

Bright powder pink, yellow, teal and violet. Light mode is a sunny spring morning.

![Holi: dark and light colors, chat, art and idle scene](../../../docs/cards/holi.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | HOLI CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | catppuccin-mocha (dark), catppuccin-latte (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + DM Mono | `styles/fonts/` |
| Bot name | HOLI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Soft clouds of pink, yellow, teal and violet powder puff up faintly from the bottom corners and drift slowly upward before fading, a few specks of color sift down, and a thin band of settled color dust lines the bottom edge; a brass plate of powder heaps sits bottom-left and the color-dusted ghost holds its bowl of powder on a sunlit ledge bottom-right, with a faint warm sun glow in the top-right corner. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | DAYTIME, bright and sunny: a sunlit courtyard with a blue sky; soft clouds of colored powder (pink, yellow, teal, violet) puff up one by one and drift, then settle as colorful dust on the ground; water splashes arc in the sunlight; the ghost is happily dusted in color. Bright and cheerful, never dark or stormy. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Soft clouds of pink, yellow, teal and violet powder puff up faintly from the bottom corners and drift slowly upward before fading, a few specks of color sift down, and a thin band of settled color dust lines the bottom edge; a brass plate of powder heaps sits bottom-left and the color-dusted ghost holds its bowl of powder on a sunlit ledge bottom-right, with a faint warm sun glow in the top-right corner. | always on |
| `scene`: DAYTIME, bright and sunny: a sunlit courtyard with a blue sky; soft clouds of colored powder (pink, yellow, teal, violet) puff up one by one and drift, then settle as colorful dust on the ground; water splashes arc in the sunlight; the ghost is happily dusted in color. Bright and cheerful, never dark or stormy. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `holi`.
- **From a zip:** Settings → Display → Install theme → upload `holi.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
