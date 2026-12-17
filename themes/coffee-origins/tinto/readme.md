# 🍒 Tinto

Cloud-forest green and ripe coffee-cherry red on an Andes dawn. Light mode is morning mist with deep cherry.

![Tinto: dark and light colors, chat, art and idle scene](../../../docs/cards/tinto.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TINTO CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + DM Mono | `styles/fonts/` |
| Bot name | TINTO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | An Andes coffee farm at the edges: a faint row of coffee bushes runs along the bottom, a sprig of ripe cherries rests in the bottom-right corner, and one more cherry glows softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dawn over the Andes; misty blue ridges, tall wax palms and a white finca with blue and yellow trim on the hill; rows of coffee bushes fill in on the slope and their cherries turn red; a Willys jeep loaded with sacks waits on the farm road; on a blue rail an enamel cup of tinto fills next to an empty one and a basket of cherries; the ghost floats in with its picking basket and a saffron finch hops onto the rail. Moving: 3 steam puffs (fade in once each), 1 finch hopping, the jeep rolling a short way once, the ghost's bob. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: An Andes coffee farm at the edges: a faint row of coffee bushes runs along the bottom, a sprig of ripe cherries rests in the bottom-right corner, and one more cherry glows softly now and then; the middle stays empty. | always on |
| `scene`: dawn over the Andes; misty blue ridges, tall wax palms and a white finca with blue and yellow trim on the hill; rows of coffee bushes fill in on the slope and their cherries turn red; a Willys jeep loaded with sacks waits on the farm road; on a blue rail an enamel cup of tinto fills next to an empty one and a basket of cherries; the ghost floats in with its picking basket and a saffron finch hops onto the rail. Moving: 3 steam puffs (fade in once each), 1 finch hopping, the jeep rolling a short way once, the ghost's bob. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `tinto`.
- **From a zip:** Settings → Display → Install theme → upload `tinto.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
