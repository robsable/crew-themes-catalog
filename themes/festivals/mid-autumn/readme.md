# 🥮 Mid-Autumn Festival

Moon cream on a deep blue-green night. Light mode is rice paper with deep night teal.

![Mid-Autumn Festival: dark and light colors, chat, art and idle scene](../../../docs/cards/mid-autumn.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MID-AUTUMN CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + Fira Mono | `styles/fonts/` |
| Bot name | MID-AUTUMN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint full moon rises in the bottom-right corner behind two sprigs of osmanthus in tiny gold flower; now and then one flower drifts down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a courtyard under the full moon; a round moon gate onto bamboo, silk lanterns on the eaves, an osmanthus tree in tiny gold flower; mooncakes and tea on a low table; a white rabbit gazes up. Moving: 2 eave lanterns sway, the ghost's rabbit lantern swings, 3 osmanthus flowers drift, the ghost's bob. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint full moon rises in the bottom-right corner behind two sprigs of osmanthus in tiny gold flower; now and then one flower drifts down; the middle stays empty. | always on |
| `scene`: a courtyard under the full moon; a round moon gate onto bamboo, silk lanterns on the eaves, an osmanthus tree in tiny gold flower; mooncakes and tea on a low table; a white rabbit gazes up. Moving: 2 eave lanterns sway, the ghost's rabbit lantern swings, 3 osmanthus flowers drift, the ghost's bob. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mid-autumn`.
- **From a zip:** Settings → Display → Install theme → upload `mid-autumn.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
