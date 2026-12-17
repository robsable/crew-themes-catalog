# 🐟 Madhubani

Leaf green, vermilion and turmeric in bold double lines on handmade paper. Dark mode is a deep indigo night.

![Madhubani: dark and light colors, chat, art and idle scene](../../../docs/cards/madhubani.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MADHUBANI CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + DM Mono | `styles/fonts/` |
| Bot name | MADHUBANI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint Mithila fish in vermilion and turmeric swims slowly over a pink lotus in the bottom-right corner, drawn in double lines; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a mud-plastered courtyard wall in Bihar in warm afternoon light (static glow); a sheet of handmade paper hangs from a bamboo stick and fills in one motif at a time inside its double-line leaf border: the sun, a peacock with its fan tail, a pair of fish over a lotus pond; the tree on the right is still black outline while a bamboo brush colours it in leaf by leaf; clay pots of vermilion, turmeric, green, indigo and soot sit on the floor; a small fish painting hangs beside it and a myna lands on the ledge; the ghost draws along with a bamboo nib pen. Moving: 1 brush (small strokes), 1 myna (lands, then hops), the ghost (1, float); 4 motifs and 10 leaves filled in steps (static swaps). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint Mithila fish in vermilion and turmeric swims slowly over a pink lotus in the bottom-right corner, drawn in double lines; the middle stays empty. | always on |
| `scene`: a mud-plastered courtyard wall in Bihar in warm afternoon light (static glow); a sheet of handmade paper hangs from a bamboo stick and fills in one motif at a time inside its double-line leaf border: the sun, a peacock with its fan tail, a pair of fish over a lotus pond; the tree on the right is still black outline while a bamboo brush colours it in leaf by leaf; clay pots of vermilion, turmeric, green, indigo and soot sit on the floor; a small fish painting hangs beside it and a myna lands on the ledge; the ghost draws along with a bamboo nib pen. Moving: 1 brush (small strokes), 1 myna (lands, then hops), the ghost (1, float); 4 motifs and 10 leaves filled in steps (static swaps). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `madhubani`.
- **From a zip:** Settings → Display → Install theme → upload `madhubani.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
