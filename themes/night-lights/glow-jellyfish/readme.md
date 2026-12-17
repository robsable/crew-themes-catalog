# 🪼 Glow Jellyfish

Aqua and lilac bioluminescence in the deep-sea dark. Light mode is pale sea-glass with deep teal.

![Glow Jellyfish: dark and light colors, chat, art and idle scene](../../../docs/cards/glow-jellyfish.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GLOW JELLYFISH CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + JetBrains Mono | `styles/fonts/` |
| Bot name | GLOW JELLYFISH CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | One faint aqua jellyfish glows low in the bottom-right corner and drifts very slowly up and down, and a single speck of marine snow glints above it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | deep water fading to black, with three faint light shafts from far above; a large aqua jellyfish and two small lilac ones hang in the dark beside a rainbow-striped comb jelly, all lit by still gradient halos; glowing tube worms and kelp sit on the sea floor; the ghost floats in wearing an angler-fish lure on a headband. The big jellyfish never moves. Moving: the 2 small jellyfish drift a few pixels up and down, the lure bulb pulses (1), 6 specks of marine snow sink in a thin band at the top, the ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: One faint aqua jellyfish glows low in the bottom-right corner and drifts very slowly up and down, and a single speck of marine snow glints above it now and then; the middle stays empty. | always on |
| `scene`: deep water fading to black, with three faint light shafts from far above; a large aqua jellyfish and two small lilac ones hang in the dark beside a rainbow-striped comb jelly, all lit by still gradient halos; glowing tube worms and kelp sit on the sea floor; the ghost floats in wearing an angler-fish lure on a headband. The big jellyfish never moves. Moving: the 2 small jellyfish drift a few pixels up and down, the lure bulb pulses (1), 6 specks of marine snow sink in a thin band at the top, the ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `glow-jellyfish`.
- **From a zip:** Settings → Display → Install theme → upload `glow-jellyfish.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
