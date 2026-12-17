# 📚 Reading Room

Mahogany shelves and banker's-lamp green in gaslight; light mode is parchment with library green.

![Reading Room: dark and light colors, chat, art and idle scene](../../../docs/cards/reading-room.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | READING ROOM CREW |
| Text font | EB Garamond (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | EB Garamond + Courier Prime | `styles/fonts/` |
| Bot name | READING ROOM CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet library corner: a faint green banker's lamp glows in the bottom-right corner, its warm light breathing very slowly, over a low shelf of book spines along the bottom edge, and now and then a single dust mote drifts up through the lamplight; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an 1890s library at night, tall mahogany bookcases of gilt-banded spines on a brass rail, an arched window with a moon between two gas sconces; the green banker's lamps light one by one along the long reading table; two stray books slide home into gaps on the shelves; a tawny owl flies in and settles on the rolling ladder; a brass-ringed globe and a buttoned green chair wait; the ghost floats in wearing round reading spectacles. Moving: 3 lamps (light up once each), 2 books (slide in once), 1 owl (arrives and settles), 2 gas flames (small flicker). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet library corner: a faint green banker's lamp glows in the bottom-right corner, its warm light breathing very slowly, over a low shelf of book spines along the bottom edge, and now and then a single dust mote drifts up through the lamplight; the middle stays empty. | always on |
| `scene`: an 1890s library at night, tall mahogany bookcases of gilt-banded spines on a brass rail, an arched window with a moon between two gas sconces; the green banker's lamps light one by one along the long reading table; two stray books slide home into gaps on the shelves; a tawny owl flies in and settles on the rolling ladder; a brass-ringed globe and a buttoned green chair wait; the ghost floats in wearing round reading spectacles. Moving: 3 lamps (light up once each), 2 books (slide in once), 1 owl (arrives and settles), 2 gas flames (small flicker). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `reading-room`.
- **From a zip:** Settings → Display → Install theme → upload `reading-room.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
