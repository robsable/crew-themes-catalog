# 🌛 Ramadan

Turquoise lantern glass on a deep plum dusk. Light mode is soft date-palm cream with lantern teal.

![Ramadan: dark and light colors, chat, art and idle scene](../../../docs/cards/ramadan.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RAMADAN CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | RAMADAN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint cord of three coloured-glass lanterns hangs in the top-right corner, below the top bar; the middle lantern's warm glow slowly brightens and dims; the middle of the window stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the sun has just set over flat rooftops and a few domes; a thin crescent hangs in the plum sky; a cord of coloured-glass lanterns is strung between two roofs and lights up one by one; below, a copper iftar tray waits with water and bread; the ghost brings a bowl of dates to break the fast. Moving: the lanterns (light in turn, gentle sway), the dusk glow (slow fade to night), the stars (twinkle). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint cord of three coloured-glass lanterns hangs in the top-right corner, below the top bar; the middle lantern's warm glow slowly brightens and dims; the middle of the window stays empty. | always on |
| `scene`: the sun has just set over flat rooftops and a few domes; a thin crescent hangs in the plum sky; a cord of coloured-glass lanterns is strung between two roofs and lights up one by one; below, a copper iftar tray waits with water and bread; the ghost brings a bowl of dates to break the fast. Moving: the lanterns (light in turn, gentle sway), the dusk glow (slow fade to night), the stars (twinkle). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ramadan`.
- **From a zip:** Settings → Display → Install theme → upload `ramadan.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
