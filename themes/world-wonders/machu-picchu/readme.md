# 🦙 Machu Picchu

Terrace emerald and cloud white high in the Andes. Light mode is morning-mist white with deep emerald.

![Machu Picchu: dark and light colors, chat, art and idle scene](../../../docs/cards/machu-picchu.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PICCHU CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Fira Code | `styles/fonts/` |
| Bot name | PICCHU CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint stepped terrace lines climb into the bottom-right corner and one pale cloud drifts very slowly above them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | blue Andes peaks behind the tall green peak; stone houses, some thatched, sit around a grass plaza on the saddle, with stepped terraces down both slopes and a river far below; the ghost, in a woven hat with tassels, stands on a near terrace. Moving: 2 clouds lift slowly off the peak, a llama walks along a terrace (1), the hat's tassels sway (2, small). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint stepped terrace lines climb into the bottom-right corner and one pale cloud drifts very slowly above them; the middle stays empty. | always on |
| `scene`: blue Andes peaks behind the tall green peak; stone houses, some thatched, sit around a grass plaza on the saddle, with stepped terraces down both slopes and a river far below; the ghost, in a woven hat with tassels, stands on a near terrace. Moving: 2 clouds lift slowly off the peak, a llama walks along a terrace (1), the hat's tassels sway (2, small). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `machu-picchu`.
- **From a zip:** Settings → Display → Install theme → upload `machu-picchu.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
