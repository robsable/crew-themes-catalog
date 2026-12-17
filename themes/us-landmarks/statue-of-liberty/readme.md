# 🗽 Statue of Liberty

Copper verdigris green over a harbor at dawn. Light mode is morning-cream paper with deep patina green.

![Statue of Liberty: dark and light colors, chat, art and idle scene](../../../docs/cards/statue-of-liberty.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LIBERTY CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + IBM Plex Mono | `styles/fonts/` |
| Bot name | LIBERTY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint verdigris statue with its torch glowing stands on its little island in the bottom-right corner over a few soft harbor ripples, and two gulls glide very slowly above; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dawn breaks over the harbor and the sun rises low on the right with a gold path on the water; a made-up low skyline sits far off; Liberty Island fills in with its star-shaped fort and trees, then the verdigris statue on its pedestal with the torch lit; the ghost floats in wearing a green foam crown. Moving: 2 ferries cross the harbor, 3 gulls drift, the torch flame flickers (small). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint verdigris statue with its torch glowing stands on its little island in the bottom-right corner over a few soft harbor ripples, and two gulls glide very slowly above; the middle stays empty. | always on |
| `scene`: dawn breaks over the harbor and the sun rises low on the right with a gold path on the water; a made-up low skyline sits far off; Liberty Island fills in with its star-shaped fort and trees, then the verdigris statue on its pedestal with the torch lit; the ghost floats in wearing a green foam crown. Moving: 2 ferries cross the harbor, 3 gulls drift, the torch flame flickers (small). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `statue-of-liberty`.
- **From a zip:** Settings → Display → Install theme → upload `statue-of-liberty.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
