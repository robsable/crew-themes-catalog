# 🦞 Lobster Shack

Lobster red on harbor navy. Light mode is a bright, salty morning.

![Lobster Shack: dark and light colors, chat, art and idle scene](../../../docs/cards/lobster-shack.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LOBSTER CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + IBM Plex Mono | `styles/fonts/` |
| Bot name | LOBSTER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet harbor at dusk: faint lobster-red ripple lines rest along the bottom, a small distant lighthouse sits low in the bottom-right corner with its lamp glowing softly, and three foam buoys bob gently beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the sun sinks into the harbor and lays a gold path on the water; a distant lighthouse lamp comes on; the weathered shack's red shutter props open, the window lights up, the pot starts to steam, and the ghost leans out holding a lobster roll in a paper boat, with stacked traps and hanging buoys on the dock. Moving: 1 water ripple band (slow drift, opacity only), 1 gull glide (slow arc across the sky), 3 floating buoys (gentle bob). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet harbor at dusk: faint lobster-red ripple lines rest along the bottom, a small distant lighthouse sits low in the bottom-right corner with its lamp glowing softly, and three foam buoys bob gently beside it; the middle stays empty. | always on |
| `scene`: the sun sinks into the harbor and lays a gold path on the water; a distant lighthouse lamp comes on; the weathered shack's red shutter props open, the window lights up, the pot starts to steam, and the ghost leans out holding a lobster roll in a paper boat, with stacked traps and hanging buoys on the dock. Moving: 1 water ripple band (slow drift, opacity only), 1 gull glide (slow arc across the sky), 3 floating buoys (gentle bob). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `lobster-shack`.
- **From a zip:** Settings → Display → Install theme → upload `lobster-shack.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
