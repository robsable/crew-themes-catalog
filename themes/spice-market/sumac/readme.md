# 🍒 Sumac

Deep berry crimson and warm brass on a dusky stone souk. Light mode is pale limestone with dark sumac red.

![Sumac: dark and light colors, chat, art and idle scene](../../../docs/cards/sumac.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SUMAC CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | SUMAC CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint bunches of dried sumac heads lean in from the bottom-right corner, with one soft rose-red mote glowing above them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a stone wall with three arches rises, the middle one opening onto a dusk sky over low rooftops and a pale moon; two pierced brass lanterns light up in the side arches (static glow) and bunches of dried sumac heads hang in the middle arch; a stall with a crimson cloth sets out brass bowls of sumac, za'atar and a golden spice, and a brass balance; sacks are carried in and their crimson heaps fill up; the ghost floats in with a brass scoop of sumac. Moving: 4 sack heaps (fill one at a time), 3 rose-red dust motes (slow drift), the lanterns' pin-hole lights (tiny flicker), 1 balance pan (gentle tip). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint bunches of dried sumac heads lean in from the bottom-right corner, with one soft rose-red mote glowing above them; the middle stays empty. | always on |
| `scene`: a stone wall with three arches rises, the middle one opening onto a dusk sky over low rooftops and a pale moon; two pierced brass lanterns light up in the side arches (static glow) and bunches of dried sumac heads hang in the middle arch; a stall with a crimson cloth sets out brass bowls of sumac, za'atar and a golden spice, and a brass balance; sacks are carried in and their crimson heaps fill up; the ghost floats in with a brass scoop of sumac. Moving: 4 sack heaps (fill one at a time), 3 rose-red dust motes (slow drift), the lanterns' pin-hole lights (tiny flicker), 1 balance pan (gentle tip). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sumac`.
- **From a zip:** Settings → Display → Install theme → upload `sumac.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
