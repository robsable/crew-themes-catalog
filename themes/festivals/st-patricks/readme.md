# ☘️ St. Patrick's Day

Kelly green and gold with Celtic knots. Light mode is a misty green morning.

![St. Patrick's Day: dark and light colors, chat, art and idle scene](../../../docs/cards/st-patricks.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CLOVER CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | everforest-dark (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Red Hat Mono | `styles/fonts/` |
| Bot name | CLOVER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint gold-and-green Celtic knot border runs along the bottom edge while a few shamrocks drift slowly down the left and right edges; a little grassy mound in the bottom-right corner holds the clover-pin ghost softly playing a fiddle, with a shamrock tuft in the bottom-left corner. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Clovers sprout across green hills, a rainbow arcs to a small pot of gold coins, a Celtic knot border draws itself, the ghost plays a fiddle. No drinks, no leprechaun caricature. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint gold-and-green Celtic knot border runs along the bottom edge while a few shamrocks drift slowly down the left and right edges; a little grassy mound in the bottom-right corner holds the clover-pin ghost softly playing a fiddle, with a shamrock tuft in the bottom-left corner. | always on |
| `scene`: Clovers sprout across green hills, a rainbow arcs to a small pot of gold coins, a Celtic knot border draws itself, the ghost plays a fiddle. No drinks, no leprechaun caricature. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `st-patricks`.
- **From a zip:** Settings → Display → Install theme → upload `st-patricks.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
