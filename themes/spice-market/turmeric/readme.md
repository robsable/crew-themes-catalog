# 🟡 Turmeric

Bright turmeric yellow and marigold on warm earth-dark. Light mode is pale haldi cream with deep golden ochre.

![Turmeric: dark and light colors, chat, art and idle scene](../../../docs/cards/turmeric.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TURMERIC CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Red Hat Mono | `styles/fonts/` |
| Bot name | TURMERIC CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A market stall at dusk at the edges: a faint marigold garland line runs along the bottom, three fresh turmeric roots and two marigold flowers rest in the bottom-right corner, and one marigold petal drifts slowly down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a South Indian market stall at dusk under a palm-leaf awning, coconut palms behind, a woven mat wall and two marigold garlands; cone heaps of turmeric powder sit in round brass platters on a wooden platform, a basket of fresh roots and jute sacks of powder on the ground, a brass oil lamp glows on the right; the ghost floats in with a brass scoop. Moving: the small fourth heap grows (1), 3 yellow motes drift, 1 marigold petal drifts down, the lamp flame flickers (1, tiny). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A market stall at dusk at the edges: a faint marigold garland line runs along the bottom, three fresh turmeric roots and two marigold flowers rest in the bottom-right corner, and one marigold petal drifts slowly down; the middle stays empty. | always on |
| `scene`: a South Indian market stall at dusk under a palm-leaf awning, coconut palms behind, a woven mat wall and two marigold garlands; cone heaps of turmeric powder sit in round brass platters on a wooden platform, a basket of fresh roots and jute sacks of powder on the ground, a brass oil lamp glows on the right; the ghost floats in with a brass scoop. Moving: the small fourth heap grows (1), 3 yellow motes drift, 1 marigold petal drifts down, the lamp flame flickers (1, tiny). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `turmeric`.
- **From a zip:** Settings → Display → Install theme → upload `turmeric.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
