# 🍂 Patchouli

Dusky plum-mauve on dark earth, with leafy green and a lilac bloom. Light mode is soft rose-clay paper with deep plum.

![Patchouli: dark and light colors, chat, art and idle scene](../../../docs/cards/patchouli.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PATCHOULI CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Victor Mono | `styles/fonts/` |
| Bot name | PATCHOULI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint patchouli sprig with a lilac flower spike leans in from the bottom-right corner, with a few soft dusky-mauve mist puffs drifting above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cozy plum-toned den at dusk with a striped 70s wall, a macrame hanging and a bushy potted patchouli in lilac bloom; on the low table a candle glows next to two amber dropper bottles and the Spheres-style glass diffuser; the room starts clear, then dusky mauve mist rises from the diffuser and slowly fills the ceiling and corners while the ghost floats in holding a sprig. Cheap mist: about 70 small soft puffs, each its own element that fades in once and drifts up a few px, then stays (no full-screen layer moves). Moving: ~70 mist puffs (one fade-in each), 1 candle flame flickers, 1 diffuser LED ring pulses, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint patchouli sprig with a lilac flower spike leans in from the bottom-right corner, with a few soft dusky-mauve mist puffs drifting above it; the middle stays empty. | always on |
| `scene`: a cozy plum-toned den at dusk with a striped 70s wall, a macrame hanging and a bushy potted patchouli in lilac bloom; on the low table a candle glows next to two amber dropper bottles and the Spheres-style glass diffuser; the room starts clear, then dusky mauve mist rises from the diffuser and slowly fills the ceiling and corners while the ghost floats in holding a sprig. Cheap mist: about 70 small soft puffs, each its own element that fades in once and drifts up a few px, then stays (no full-screen layer moves). Moving: ~70 mist puffs (one fade-in each), 1 candle flame flickers, 1 diffuser LED ring pulses, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `patchouli`.
- **From a zip:** Settings → Display → Install theme → upload `patchouli.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
