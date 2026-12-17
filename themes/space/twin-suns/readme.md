# 🌅 Twin Suns

Desert peach-gold on dusk violet. Light mode is a warm sand-white noon.

![Twin Suns: dark and light colors, chat, art and idle scene](../../../docs/cards/twin-suns.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TWIN SUN CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Red Hat Mono | `styles/fonts/` |
| Bot name | TWIN SUN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A dusk desert in the bottom-right corner: two faint suns, one big and gold and one small and orange, sit low behind a soft dune line beside a little balanced hoodoo, their glow breathing very slowly; a faint sand ridge runs along the bottom; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | two suns, a big gold one and a smaller orange one, set together into a violet dusk; odd mesas fill in (a balanced hoodoo, a wind-cut arch, a tilted slab) and every rock throws two shadows; the ghost floats over the sand checking its little compass, with two shadows of its own. Moving: 2 sun glows (slow opacity pulse), 5 heat-shimmer lines (gentle sway), 1 sand swirl (slow spin), 5 dust motes (drift). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A dusk desert in the bottom-right corner: two faint suns, one big and gold and one small and orange, sit low behind a soft dune line beside a little balanced hoodoo, their glow breathing very slowly; a faint sand ridge runs along the bottom; the middle stays empty. | always on |
| `scene`: two suns, a big gold one and a smaller orange one, set together into a violet dusk; odd mesas fill in (a balanced hoodoo, a wind-cut arch, a tilted slab) and every rock throws two shadows; the ghost floats over the sand checking its little compass, with two shadows of its own. Moving: 2 sun glows (slow opacity pulse), 5 heat-shimmer lines (gentle sway), 1 sand swirl (slow spin), 5 dust motes (drift). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `twin-suns`.
- **From a zip:** Settings → Display → Install theme → upload `twin-suns.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
