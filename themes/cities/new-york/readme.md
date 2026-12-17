# 🚕 New York

Taxi yellow on asphalt night. Light mode is a crisp Manhattan morning.

![New York: dark and light colors, chat, art and idle scene](../../../docs/cards/new-york.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | NEW YORK CREW |
| Text font | Inter (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 600; one file per weight) |
| Code colors | vesper (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Inter + IBM Plex Mono | `styles/fonts/` |
| Bot name | NEW YORK CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the bottom-left corner the ghost in its taxi-check scarf holds a hot pretzel and a steaming coffee under a street lamp; in the bottom-right a small block of skyline with a water tower switches its windows on and off slowly; in the upper-right corner a crescent moon and a few stars, with a tiny plane light blinking slowly across. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Skyline windows light up one by one, a yellow taxi passes, steam rises from a street grate, a subway train flashes by underground, a pretzel cart. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the bottom-left corner the ghost in its taxi-check scarf holds a hot pretzel and a steaming coffee under a street lamp; in the bottom-right a small block of skyline with a water tower switches its windows on and off slowly; in the upper-right corner a crescent moon and a few stars, with a tiny plane light blinking slowly across. | always on |
| `scene`: Skyline windows light up one by one, a yellow taxi passes, steam rises from a street grate, a subway train flashes by underground, a pretzel cart. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `new-york`.
- **From a zip:** Settings → Display → Install theme → upload `new-york.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
