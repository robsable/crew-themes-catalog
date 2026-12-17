# 💙 Lapis

Gold flecks on deep ultramarine. Light mode is a sky-blue pigment day.

![Lapis: dark and light colors, chat, art and idle scene](../../../docs/cards/lapis.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LAPIS CREW |
| Text font | EB Garamond (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | EB Garamond + Inconsolata | `styles/fonts/` |
| Bot name | LAPIS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Gold flecks on deep blue: in the bottom-left corner a faint lapis stone with gold specks rests on a soft blue glow while one gold fleck twinkles beside it, and in the upper-right a small gold star hangs among three slowly twinkling gold flecks; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A deep blue stone is ground into paint; the blue spreads up a wall into a starry night sky with gold flecks shining one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Gold flecks on deep blue: in the bottom-left corner a faint lapis stone with gold specks rests on a soft blue glow while one gold fleck twinkles beside it, and in the upper-right a small gold star hangs among three slowly twinkling gold flecks; the middle stays empty. | always on |
| `scene`: A deep blue stone is ground into paint; the blue spreads up a wall into a starry night sky with gold flecks shining one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `lapis`.
- **From a zip:** Settings → Display → Install theme → upload `lapis.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
