# 🌋 Kīlauea

Lava orange glowing on black basalt. Light mode is pale ash with deep lava red.

![Kīlauea: dark and light colors, chat, art and idle scene](../../../docs/cards/kilauea.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LAVA CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + JetBrains Mono | `styles/fonts/` |
| Bot name | LAVA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint basalt rise along the bottom right with two thin lava cracks, and a small warm glow breathing slowly beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | night over the wide shield of Kīlauea; the summit crater glows with a lava lake and a soft steam plume, black basalt flows fill the foreground with a few small glowing pools and cracks; ʻōhiʻa lehua trees with red blossoms and hāpuʻu ferns grow at the edges; the ghost floats quietly, wearing a flower lei with respect for a place sacred to Native Hawaiians. Moving: 3 small lava pools pulse their glow, 3 small steam puffs drift up, 2 cracks flicker, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint basalt rise along the bottom right with two thin lava cracks, and a small warm glow breathing slowly beside them; the middle stays empty. | always on |
| `scene`: night over the wide shield of Kīlauea; the summit crater glows with a lava lake and a soft steam plume, black basalt flows fill the foreground with a few small glowing pools and cracks; ʻōhiʻa lehua trees with red blossoms and hāpuʻu ferns grow at the edges; the ghost floats quietly, wearing a flower lei with respect for a place sacred to Native Hawaiians. Moving: 3 small lava pools pulse their glow, 3 small steam puffs drift up, 2 cracks flicker, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kilauea`.
- **From a zip:** Settings → Display → Install theme → upload `kilauea.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
