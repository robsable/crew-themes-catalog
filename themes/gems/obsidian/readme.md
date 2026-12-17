# ⚫ Obsidian

Black volcanic glass with a teal sheen. Light mode is a smoky grey glass.

![Obsidian: dark and light colors, chat, art and idle scene](../../../docs/cards/obsidian.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | OBSIDIAN CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | vesper (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + JetBrains Mono | `styles/fonts/` |
| Bot name | OBSIDIAN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A shard of shiny black volcanic glass with a teal edge stands in each bottom corner, and a few teal glints and pale stars twinkle slowly near the edges; the middle stays quiet. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A quiet volcano cools at night; glowing lava turns to shiny black glass, sheen ripples across it, stars come out above. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A shard of shiny black volcanic glass with a teal edge stands in each bottom corner, and a few teal glints and pale stars twinkle slowly near the edges; the middle stays quiet. | always on |
| `scene`: A quiet volcano cools at night; glowing lava turns to shiny black glass, sheen ripples across it, stars come out above. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `obsidian`.
- **From a zip:** Settings → Display → Install theme → upload `obsidian.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
