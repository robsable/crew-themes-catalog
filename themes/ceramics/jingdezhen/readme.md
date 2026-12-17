# 🏺 Jingdezhen

Deep indigo cobalt and soft periwinkle washes on kiln-town night. Light mode is warm ivory porcelain with indigo.

![Jingdezhen: dark and light colors, chat, art and idle scene](../../../docs/cards/jingdezhen.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | JINGDEZHEN CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + IBM Plex Mono | `styles/fonts/` |
| Bot name | JINGDEZHEN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Along the bottom-right edge a faint lotus scroll in periwinkle wash runs off the corner; a small cloud wisp drifts very slowly above it. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a kiln town at night; workshop windows light up, the long kiln's firebox glows and its chimney smokes; saggars stack up; bowls appear on the drying rack; a plum vase with a lotus scroll stands by; the ghost brings a blue-and-white bowl. Moving: 3 smoke wisps, 2 embers (tiny flicker), 10 bowls appearing one at a time (opacity), 1 sparkle; fire glow is static. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Along the bottom-right edge a faint lotus scroll in periwinkle wash runs off the corner; a small cloud wisp drifts very slowly above it. The middle stays empty. | always on |
| `scene`: a kiln town at night; workshop windows light up, the long kiln's firebox glows and its chimney smokes; saggars stack up; bowls appear on the drying rack; a plum vase with a lotus scroll stands by; the ghost brings a blue-and-white bowl. Moving: 3 smoke wisps, 2 embers (tiny flicker), 10 bowls appearing one at a time (opacity), 1 sparkle; fire glow is static. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `jingdezhen`.
- **From a zip:** Settings → Display → Install theme → upload `jingdezhen.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
