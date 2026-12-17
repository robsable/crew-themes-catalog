# 🌷 Tulip Field

Tulip red with yellow and violet rows on a spring-dusk indigo. Light mode is morning sky white with brick red.

![Tulip Field: dark and light colors, chat, art and idle scene](../../../docs/cards/tulip-field.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TULIP FIELD CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + DM Mono | `styles/fonts/` |
| Bot name | TULIP FIELD CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint tulip stripes in red, yellow, violet, pink and white fill the bottom-right corner under a small still windmill, and one star twinkles slowly above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | tulip fields at spring dusk run to the horizon in red, yellow, violet, pink and white stripes; a warm glow sits low on the left, two windmills stand on the right horizon; a front row of tall tulips fills in one by one; the ghost floats in holding a single red tulip. Moving: 4 front-row tulips sway, the near windmill's sails turn slowly, 1 lit window flickers. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint tulip stripes in red, yellow, violet, pink and white fill the bottom-right corner under a small still windmill, and one star twinkles slowly above it; the middle stays empty. | always on |
| `scene`: tulip fields at spring dusk run to the horizon in red, yellow, violet, pink and white stripes; a warm glow sits low on the left, two windmills stand on the right horizon; a front row of tall tulips fills in one by one; the ghost floats in holding a single red tulip. Moving: 4 front-row tulips sway, the near windmill's sails turn slowly, 1 lit window flickers. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `tulip-field`.
- **From a zip:** Settings → Display → Install theme → upload `tulip-field.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
