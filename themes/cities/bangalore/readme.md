# 🌳 Bangalore

Jacaranda purple in a garden city. Light mode is a leafy morning.

![Bangalore: dark and light colors, chat, art and idle scene](../../../docs/cards/bangalore.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BANGALORE CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | IBM Plex Mono (400, 600; one file per weight) |
| Code colors | everforest-dark (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + IBM Plex Mono | `styles/fonts/` |
| Bot name | BANGALORE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A blooming jacaranda branch reaches into the upper-right corner below the top bar and lets a few purple petals drift down; in the bottom-left a steel tumbler of filter coffee steams on a little ledge, and in the bottom-right the ghost holds its own steaming cup beside a drift of petals. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A leafy avenue: jacaranda petals drift down, an auto-rickshaw zips past, a steel cup of filter coffee steams, monsoon clouds roll by. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A blooming jacaranda branch reaches into the upper-right corner below the top bar and lets a few purple petals drift down; in the bottom-left a steel tumbler of filter coffee steams on a little ledge, and in the bottom-right the ghost holds its own steaming cup beside a drift of petals. | always on |
| `scene`: A leafy avenue: jacaranda petals drift down, an auto-rickshaw zips past, a steel cup of filter coffee steams, monsoon clouds roll by. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `bangalore`.
- **From a zip:** Settings → Display → Install theme → upload `bangalore.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
