# 🪸 Coral Reef

Coral, sand and turquoise. Light first; dark mode is the lagoon at dusk. Coral grows in the shallows when you step away.

![Coral Reef: dark and light colors, chat, art and idle scene](../../../docs/cards/coral-reef.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | REEF CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | night-owl (dark), material-theme-lighter (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + Red Hat Mono | `styles/fonts/` |
| Bot name | REEF CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Soft sun caustics ripple across a pale strip of lagoon sand along the bottom edge; a coral clump with swaying sea grass sits in the bottom-left corner where a small clownfish hovers and darts back and forth, and the snorkel-and-sun-hat ghost wades beside a coral head and a starfish in the bottom-right, blowing the odd bubble; in light mode a warm sun glow sits in the upper-right corner, in dark mode (the lagoon at dusk) the water deepens and a few faint stars twinkle in the upper corners. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | LIGHT colors: a sunny shallow lagoon seen from just above the waterline; sun ripples on pale sand, coral heads in turquoise shallows, a clownfish peeks out, a starfish on the sand. Bright and airy, not deep ocean. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Soft sun caustics ripple across a pale strip of lagoon sand along the bottom edge; a coral clump with swaying sea grass sits in the bottom-left corner where a small clownfish hovers and darts back and forth, and the snorkel-and-sun-hat ghost wades beside a coral head and a starfish in the bottom-right, blowing the odd bubble; in light mode a warm sun glow sits in the upper-right corner, in dark mode (the lagoon at dusk) the water deepens and a few faint stars twinkle in the upper corners. | always on |
| `scene`: LIGHT colors: a sunny shallow lagoon seen from just above the waterline; sun ripples on pale sand, coral heads in turquoise shallows, a clownfish peeks out, a starfish on the sand. Bright and airy, not deep ocean. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `coral-reef`.
- **From a zip:** Settings → Display → Install theme → upload `coral-reef.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
