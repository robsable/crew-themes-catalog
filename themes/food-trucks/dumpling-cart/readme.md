# 🥟 Dumpling Cart

Jade on deep red lacquer. Light mode is fresh rice-paper mint.

![Dumpling Cart: dark and light colors, chat, art and idle scene](../../../docs/cards/dumpling-cart.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DUMPLING CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Fira Code | `styles/fonts/` |
| Bot name | DUMPLING CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet lantern-lit lane at the edges: a faint row of upturned rooftops with a few warm windows runs along the bottom, a string of small paper lanterns hangs in the top-right corner with one soft glow, and a little bamboo steamer sits in the bottom-right corner sending up a slow wisp of steam; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the lattice windows along a quiet lane glow and a string of small lanterns comes on; a jade-lacquered dumpling cart rolls in and its striped awning drops; the round lantern lights; the stove warms and four bamboo steamers stack up, puffing; the top lid lifts to show dumplings; a celadon dish of soy and chili oil lands on the counter; the ghost leans into the serving window holding a little steamer basket. Moving: steam puffs, the lid lifting and settling, the lantern sway. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet lantern-lit lane at the edges: a faint row of upturned rooftops with a few warm windows runs along the bottom, a string of small paper lanterns hangs in the top-right corner with one soft glow, and a little bamboo steamer sits in the bottom-right corner sending up a slow wisp of steam; the middle stays empty. | always on |
| `scene`: the lattice windows along a quiet lane glow and a string of small lanterns comes on; a jade-lacquered dumpling cart rolls in and its striped awning drops; the round lantern lights; the stove warms and four bamboo steamers stack up, puffing; the top lid lifts to show dumplings; a celadon dish of soy and chili oil lands on the counter; the ghost leans into the serving window holding a little steamer basket. Moving: steam puffs, the lid lifting and settling, the lantern sway. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `dumpling-cart`.
- **From a zip:** Settings → Display → Install theme → upload `dumpling-cart.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
