# 🍊 Sweet Orange

Bright peel orange and leaf green on warm cinnamon brown. Light mode is creamy pith with deep tangerine.

![Sweet Orange: dark and light colors, chat, art and idle scene](../../../docs/cards/sweet-orange.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SWEET ORANGE CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Red Hat Mono | `styles/fonts/` |
| Bot name | SWEET ORANGE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint sprig of sweet oranges with glossy leaves rests in the bottom-right corner, with a few soft peach mist puffs above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a warm kitchen in late-morning sun; an orange-tree branch heavy with fruit fills the window, a sunbeam falls on the tiled counter; a bowl of oranges, two dropper bottles, a cutting board with a cut half and a peel curl, a little potted orange tree, and the Spheres-style glass diffuser; peach-orange mist rises and slowly fills the kitchen while the ghost floats in holding an orange half. Cheap mist: about 70 small soft puffs, each its own element that fades in once and drifts up a few px, then stays. Moving: ~70 mist puffs (one fade-in each), 3 sun glints twinkle, 1 diffuser LED ring pulses, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint sprig of sweet oranges with glossy leaves rests in the bottom-right corner, with a few soft peach mist puffs above it; the middle stays empty. | always on |
| `scene`: a warm kitchen in late-morning sun; an orange-tree branch heavy with fruit fills the window, a sunbeam falls on the tiled counter; a bowl of oranges, two dropper bottles, a cutting board with a cut half and a peel curl, a little potted orange tree, and the Spheres-style glass diffuser; peach-orange mist rises and slowly fills the kitchen while the ghost floats in holding an orange half. Cheap mist: about 70 small soft puffs, each its own element that fades in once and drifts up a few px, then stays. Moving: ~70 mist puffs (one fade-in each), 3 sun glints twinkle, 1 diffuser LED ring pulses, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sweet-orange`.
- **From a zip:** Settings → Display → Install theme → upload `sweet-orange.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
