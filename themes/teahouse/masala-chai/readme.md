# ☕ Masala Chai

Milky spiced caramel on a warm Mumbai dusk. Light mode is cream with deep cinnamon brown.

![Masala Chai: dark and light colors, chat, art and idle scene](../../../docs/cards/masala-chai.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CHAI CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | CHAI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A chai stall at the edges: two clay kulhads and a cutting-chai glass rest in the bottom-right corner, and one curl of steam rises and fades over the full cup now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a Mumbai street corner at dusk; apartment blocks with balconies light up window by window behind a coconut palm and overhead wires; a little chai stall with a striped awning, a string of bulbs and glass jars of rusks stands in the middle; a big pot of milky chai bubbles on the stove; the ghost tips a small steel pan and pours chai into a row of clay kulhads; a cutting-chai glass waits for the next customer; a crow waits on the bench beside a cup left for it. Moving: 1 pouring stream, 4 kulhads fill (one at a time), 5 steam puffs (each fades in once), 4 bulbs (gentle flicker), the crow (1 hop). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A chai stall at the edges: two clay kulhads and a cutting-chai glass rest in the bottom-right corner, and one curl of steam rises and fades over the full cup now and then; the middle stays empty. | always on |
| `scene`: a Mumbai street corner at dusk; apartment blocks with balconies light up window by window behind a coconut palm and overhead wires; a little chai stall with a striped awning, a string of bulbs and glass jars of rusks stands in the middle; a big pot of milky chai bubbles on the stove; the ghost tips a small steel pan and pours chai into a row of clay kulhads; a cutting-chai glass waits for the next customer; a crow waits on the bench beside a cup left for it. Moving: 1 pouring stream, 4 kulhads fill (one at a time), 5 steam puffs (each fades in once), 4 bulbs (gentle flicker), the crow (1 hop). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `masala-chai`.
- **From a zip:** Settings → Display → Install theme → upload `masala-chai.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
