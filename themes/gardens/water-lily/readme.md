# 🪷 Water Lily

Lilac blooms and pad green on a moonlit pond blue. Light mode is pale water white with deep violet.

![Water Lily: dark and light colors, chat, art and idle scene](../../../docs/cards/water-lily.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | WATER LILY CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Victor Mono | `styles/fonts/` |
| Bot name | WATER LILY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint lily pad rests in the bottom-right corner in a few still rings of water, one more ring now and then spreads slowly from it and fades, and a small pale water lily on its pad sits low on the left; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a garden pond at night under a small moon with a soft path of light on the water; lily pads spread across the surface, pale, pink and lilac water lilies open one by one; reeds and cattails stand at both ends of the far bank, two stepping stones sit on the left; the ghost floats in wearing a lily pad as a hat. Moving: 3 ripple rings spread, 1 dragonfly hovers, 2 reed tips sway. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint lily pad rests in the bottom-right corner in a few still rings of water, one more ring now and then spreads slowly from it and fades, and a small pale water lily on its pad sits low on the left; the middle stays empty. | always on |
| `scene`: a garden pond at night under a small moon with a soft path of light on the water; lily pads spread across the surface, pale, pink and lilac water lilies open one by one; reeds and cattails stand at both ends of the far bank, two stepping stones sit on the left; the ghost floats in wearing a lily pad as a hat. Moving: 3 ripple rings spread, 1 dragonfly hovers, 2 reed tips sway. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `water-lily`.
- **From a zip:** Settings → Display → Install theme → upload `water-lily.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
