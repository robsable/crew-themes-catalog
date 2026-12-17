# 🖨️ Linocut

Cobalt ink on black. Light mode is cream paper with one bold ink.

![Linocut: dark and light colors, chat, art and idle scene](../../../docs/cards/linocut.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LINOCUT CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | vesper (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Courier Prime | `styles/fonts/` |
| Bot name | LINOCUT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A carved, ringed sun slowly turns in the upper-right corner while a few cream gulls glide by; in the bottom-left three rows of carved cobalt waves drift with a small sailboat rocking on them, and in the bottom-right the ghost bobs on the end of a pier holding its ink roller. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A harbor print is pressed one ink layer at a time: first sky, then waves, then boats and gulls, each layer stamped down by the roller. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A carved, ringed sun slowly turns in the upper-right corner while a few cream gulls glide by; in the bottom-left three rows of carved cobalt waves drift with a small sailboat rocking on them, and in the bottom-right the ghost bobs on the end of a pier holding its ink roller. | always on |
| `scene`: A harbor print is pressed one ink layer at a time: first sky, then waves, then boats and gulls, each layer stamped down by the roller. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `linocut`.
- **From a zip:** Settings → Display → Install theme → upload `linocut.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
