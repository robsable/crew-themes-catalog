# 🐊 Everglades

Sawgrass gold and mangrove green over a slow river. Light mode is sunlit sand with deep mangrove green.

![Everglades: dark and light colors, chat, art and idle scene](../../../docs/cards/everglades.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GLADES CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Fira Mono | `styles/fonts/` |
| Bot name | GLADES CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint fringe of gold sawgrass along the bottom right edge, and one small dragonfly that drifts slowly back and forth above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | late afternoon on the river of grass; gold sawgrass fills the flat wetland, tree islands and a cypress dome sit on the horizon, mangroves stand on their arching roots; an airboat skims down the channel, an alligator rests with just its eyes up, a great blue heron comes in to land; the ghost floats near the grass holding a canoe paddle. Moving: the airboat glides and its fan spins, the heron lands, 1 dragonfly darts, 2 water glints drift, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint fringe of gold sawgrass along the bottom right edge, and one small dragonfly that drifts slowly back and forth above it; the middle stays empty. | always on |
| `scene`: late afternoon on the river of grass; gold sawgrass fills the flat wetland, tree islands and a cypress dome sit on the horizon, mangroves stand on their arching roots; an airboat skims down the channel, an alligator rests with just its eyes up, a great blue heron comes in to land; the ghost floats near the grass holding a canoe paddle. Moving: the airboat glides and its fan spins, the heron lands, 1 dragonfly darts, 2 water glints drift, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `everglades`.
- **From a zip:** Settings → Display → Install theme → upload `everglades.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
