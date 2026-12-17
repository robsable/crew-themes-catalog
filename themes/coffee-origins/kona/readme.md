# 🌺 Kona

Hibiscus pink on deep Pacific blue, with dark lava slopes and glossy coffee leaves. Light mode is sea foam with raspberry.

![Kona: dark and light colors, chat, art and idle scene](../../../docs/cards/kona.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KONA CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Victor Mono | `styles/fonts/` |
| Bot name | KONA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A lanai at the edges: a faint rail line with its posts runs along the bottom, two hibiscus flowers rest in the bottom-right corner, and a pale hibiscus glows softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | sunset over the Pacific with a gold path on the water; the dark slope of a volcano rises on the right and rows of coffee trees with red cherries fill in on it, with a small farmhouse up the hill; a white lanai rail runs along the front with a hibiscus bush in bloom; a glazed mug on the rail fills next to an empty one and a fallen hibiscus; the ghost floats in with a hibiscus on its head and a gold-dust day gecko walks along the rail. Moving: 3 steam puffs (fade in once each), 2 hibiscus blooms opening, 1 gecko, the ghost's bob. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A lanai at the edges: a faint rail line with its posts runs along the bottom, two hibiscus flowers rest in the bottom-right corner, and a pale hibiscus glows softly now and then; the middle stays empty. | always on |
| `scene`: sunset over the Pacific with a gold path on the water; the dark slope of a volcano rises on the right and rows of coffee trees with red cherries fill in on it, with a small farmhouse up the hill; a white lanai rail runs along the front with a hibiscus bush in bloom; a glazed mug on the rail fills next to an empty one and a fallen hibiscus; the ghost floats in with a hibiscus on its head and a gold-dust day gecko walks along the rail. Moving: 3 steam puffs (fade in once each), 2 hibiscus blooms opening, 1 gecko, the ghost's bob. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kona`.
- **From a zip:** Settings → Display → Install theme → upload `kona.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
