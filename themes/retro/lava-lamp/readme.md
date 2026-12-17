# 🫧 Lava Lamp

Molten tangerine wax rising through a dim walnut-panelled den. Light mode is warm cream with burnt-orange.

![Lava Lamp: dark and light colors, chat, art and idle scene](../../../docs/cards/lava-lamp.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LAVA LAMP CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Inconsolata | `styles/fonts/` |
| Bot name | LAVA LAMP CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three faint tangerine wax blobs rest in the bottom-right corner; one slowly rises a little and sinks back, and a small droplet above them glows and fades; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a 70s den at night with walnut panelling and a burnt-orange shag rug; a sunburst mirror on the wall, a globe pendant glowing tangerine, a record console with a lava lamp on top and LPs on the rug, a corduroy beanbag, a macrame plant hanger and a second lamp on a side table. The ghost holds a small lava lamp of its own. Builds up: the lamps warm from dark to glowing one by one, wax blobs gather at each base, then the room glow fills in. Moving: one wax blob rises and sinks slowly in each lamp, at different speeds. Ambient: three faint wax blobs rest in the chat corner; one slowly rises and sinks back, and a small droplet glows and fades. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three faint tangerine wax blobs rest in the bottom-right corner; one slowly rises a little and sinks back, and a small droplet above them glows and fades; the middle stays empty. | always on |
| `scene`: a 70s den at night with walnut panelling and a burnt-orange shag rug; a sunburst mirror on the wall, a globe pendant glowing tangerine, a record console with a lava lamp on top and LPs on the rug, a corduroy beanbag, a macrame plant hanger and a second lamp on a side table. The ghost holds a small lava lamp of its own. Builds up: the lamps warm from dark to glowing one by one, wax blobs gather at each base, then the room glow fills in. Moving: one wax blob rises and sinks slowly in each lamp, at different speeds. Ambient: three faint wax blobs rest in the chat corner; one slowly rises and sinks back, and a small droplet glows and fades. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `lava-lamp`.
- **From a zip:** Settings → Display → Install theme → upload `lava-lamp.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
