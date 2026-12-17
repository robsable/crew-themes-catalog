# 🦇 Glow Cave

Glow-worm cyan on warm limestone dark. Light mode is a sunlit cave mouth. Glow worms light up and a little bat hangs by when you step away.

![Glow Cave: dark and light colors, chat, art and idle scene](../../../docs/cards/glow-cave.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GLOW CAVE CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + Inconsolata | `styles/fonts/` |
| Bot name | GLOW CAVE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet cave roof in the upper-right corner where a few glow-worm threads hang with soft cyan lights (three of them pulse slowly), limestone rocks and little stalagmites in both bottom corners, and in the bottom-right the headlamp ghost sits by a tiny dark pool that holds the glow-worms' reflections; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the ceiling darkens, glow-worm threads drop and light up one by one, the pool fills with their reflections, then a small bat flutters in and hangs upside down. Moving: the bat (arrive, then a slow blink), four glow-worm lights pulsing. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet cave roof in the upper-right corner where a few glow-worm threads hang with soft cyan lights (three of them pulse slowly), limestone rocks and little stalagmites in both bottom corners, and in the bottom-right the headlamp ghost sits by a tiny dark pool that holds the glow-worms' reflections; the middle stays empty. | always on |
| `scene`: the ceiling darkens, glow-worm threads drop and light up one by one, the pool fills with their reflections, then a small bat flutters in and hangs upside down. Moving: the bat (arrive, then a slow blink), four glow-worm lights pulsing. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `glow-cave`.
- **From a zip:** Settings → Display → Install theme → upload `glow-cave.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
