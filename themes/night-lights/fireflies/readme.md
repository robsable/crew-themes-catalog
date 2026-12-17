# ✨ Fireflies

Lime firefly glow over a dusk meadow. Light mode is pale hay with deep leaf green.

![Fireflies: dark and light colors, chat, art and idle scene](../../../docs/cards/fireflies.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FIREFLIES CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + DM Mono | `styles/fonts/` |
| Bot name | FIREFLIES CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Four faint fireflies hang low along the right edge, each a small glowing dot, and two of them slowly dim and glow again; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a summer meadow at dusk under a low moon, with an old oak, a cattail pond and a split-rail fence in silhouette; nine fireflies hang in the dark air, each a tiny dot inside a still gradient glow; the ghost floats in holding a glass jar with one firefly glowing inside. Glows never fade as a layer; only the dots blink. Moving: 6 of the 9 firefly dots blink (4 px each), the jar's firefly pulses (1), the ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Four faint fireflies hang low along the right edge, each a small glowing dot, and two of them slowly dim and glow again; the middle stays empty. | always on |
| `scene`: a summer meadow at dusk under a low moon, with an old oak, a cattail pond and a split-rail fence in silhouette; nine fireflies hang in the dark air, each a tiny dot inside a still gradient glow; the ghost floats in holding a glass jar with one firefly glowing inside. Glows never fade as a layer; only the dots blink. Moving: 6 of the 9 firefly dots blink (4 px each), the jar's firefly pulses (1), the ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `fireflies`.
- **From a zip:** Settings → Display → Install theme → upload `fireflies.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
