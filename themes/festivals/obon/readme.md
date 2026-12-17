# 🏮 Obon

Lantern red on a deep summer-night indigo. Light mode is washi paper with vermilion and ink navy.

![Obon: dark and light colors, chat, art and idle scene](../../../docs/cards/obon.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | OBON CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Inconsolata | `styles/fonts/` |
| Bot name | OBON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three faint paper lanterns, one red and two white, hang from a cord in the bottom-right corner; the red one glows softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a riverside summer night in Japan; a wooden yagura tower with a red-and-white skirt and a taiko drum stands on the festival ground; strings of plain red and white paper lanterns run out from its roof; a night stall offers a goldfish tub and paper balloons; the ghost fans itself with a goldfish uchiwa while floating paper lanterns drift on the river below, under a soft summer moon. Moving: the floating lanterns (slow drift left to right), the lantern strings (one soft glow pulse), the ghost's fan (small flutter), the ghost's bob. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three faint paper lanterns, one red and two white, hang from a cord in the bottom-right corner; the red one glows softly now and then; the middle stays empty. | always on |
| `scene`: a riverside summer night in Japan; a wooden yagura tower with a red-and-white skirt and a taiko drum stands on the festival ground; strings of plain red and white paper lanterns run out from its roof; a night stall offers a goldfish tub and paper balloons; the ghost fans itself with a goldfish uchiwa while floating paper lanterns drift on the river below, under a soft summer moon. Moving: the floating lanterns (slow drift left to right), the lantern strings (one soft glow pulse), the ghost's fan (small flutter), the ghost's bob. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `obon`.
- **From a zip:** Settings → Display → Install theme → upload `obon.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
