# 🍦 Vanilla

Orchid cream on cured-pod brown, a warm tropical evening. Light mode is vanilla cream with dark bean brown.

![Vanilla: dark and light colors, chat, art and idle scene](../../../docs/cards/vanilla.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | VANILLA CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + DM Mono | `styles/fonts/` |
| Bot name | VANILLA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint pale vanilla orchids and a leaf rest in the bottom-right corner, with one soft cream firefly glowing above them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | palms and a soft moonlit haze rise over a quiet Madagascar curing yard; a raffia-roofed hut lights its doorway (static glow); vanilla vines climb two slim trunks and their pale orchids open; three raised racks with pale woven mats fill with dark cured pods laid side by side; a crate of tied bundles waits on the right and the ghost floats in holding a raffia-tied bundle of pods. Moving: 32 pods (laid one at a time), 5 orchids (open once), 3 cream fireflies (slow drift and blink). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint pale vanilla orchids and a leaf rest in the bottom-right corner, with one soft cream firefly glowing above them; the middle stays empty. | always on |
| `scene`: palms and a soft moonlit haze rise over a quiet Madagascar curing yard; a raffia-roofed hut lights its doorway (static glow); vanilla vines climb two slim trunks and their pale orchids open; three raised racks with pale woven mats fill with dark cured pods laid side by side; a crate of tied bundles waits on the right and the ghost floats in holding a raffia-tied bundle of pods. Moving: 32 pods (laid one at a time), 5 orchids (open once), 3 cream fireflies (slow drift and blink). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `vanilla`.
- **From a zip:** Settings → Display → Install theme → upload `vanilla.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
