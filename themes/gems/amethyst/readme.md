# 🔮 Amethyst

Deep violet crystal in a dark geode. Light mode is a lilac quartz morning.

![Amethyst: dark and light colors, chat, art and idle scene](../../../docs/cards/amethyst.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | AMETHYST CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | catppuccin-mocha (dark), catppuccin-latte (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + DM Mono | `styles/fonts/` |
| Bot name | AMETHYST CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two small clusters of violet crystal points glow faintly in the bottom corners of a dark geode cave, and a few soft violet and pale sparkles twinkle slowly near the edges; the middle stays quiet. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Inside a cave, a big geode slowly cracks open and violet crystals grow point by point; sparkles drift, a little lantern glows. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two small clusters of violet crystal points glow faintly in the bottom corners of a dark geode cave, and a few soft violet and pale sparkles twinkle slowly near the edges; the middle stays quiet. | always on |
| `scene`: Inside a cave, a big geode slowly cracks open and violet crystals grow point by point; sparkles drift, a little lantern glows. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `amethyst`.
- **From a zip:** Settings → Display → Install theme → upload `amethyst.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
