# 📿 Hyderabad

Pearl white and biryani saffron in an old-city bazaar. Light mode is a pearly, sunlit morning.

![Hyderabad: dark and light colors, chat, art and idle scene](../../../docs/cards/hyderabad.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | HYDERABAD CREW |
| Text font | Newsreader (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Newsreader + IBM Plex Mono | `styles/fonts/` |
| Bot name | HYDERABAD CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint stack of four coloured bangles rests in the bottom-right corner and one small sparkle glints on it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dusk in the old city; made-up glass tech towers light up across the lake while low old houses sit on the left; a long row of pointed stone arches (generic, not any monument) frames the lane and bunting strings across; a bangle stall fills with colored stacks and pearl strands; a sealed biryani pot steams on its coal fire; the ghost floats in wearing a pearl necklace. Moving: 1 sailboat crosses the lake, biryani steam (2) curls, 3 bangle sparkles twinkle, 2 pigeons glide. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint stack of four coloured bangles rests in the bottom-right corner and one small sparkle glints on it now and then; the middle stays empty. | always on |
| `scene`: dusk in the old city; made-up glass tech towers light up across the lake while low old houses sit on the left; a long row of pointed stone arches (generic, not any monument) frames the lane and bunting strings across; a bangle stall fills with colored stacks and pearl strands; a sealed biryani pot steams on its coal fire; the ghost floats in wearing a pearl necklace. Moving: 1 sailboat crosses the lake, biryani steam (2) curls, 3 bangle sparkles twinkle, 2 pigeons glide. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `hyderabad`.
- **From a zip:** Settings → Display → Install theme → upload `hyderabad.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
