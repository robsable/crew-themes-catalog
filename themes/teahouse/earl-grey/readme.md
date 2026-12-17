# 🫖 Earl Grey

Bergamot yellow-green on parlour blue-grey. Light mode is soft dove grey with slate blue.

![Earl Grey: dark and light colors, chat, art and idle scene](../../../docs/cards/earl-grey.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | EARL GREY CREW |
| Text font | Newsreader (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Newsreader + IBM Plex Mono | `styles/fonts/` |
| Bot name | EARL GREY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A parlour at the edges: a faint row of wainscot panels runs along the bottom, three bergamot oranges rest in the bottom-right corner, and one small curl of steam rises beside them now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an English parlour on a drizzly evening, striped blue-grey wallpaper and panelled wainscot; the fire catches under a stone mantel with a clock and a candle; a china teapot, a cup and saucer and a bergamot wait on the side table and the cup fills; a grey tabby asleep in the wingback chair wakes for a slow stretch; the standing lamp glows; the ghost floats in with a cup and saucer. Moving: 2 fire flames (small flicker), 1 candle flame (flicker), 3 steam puffs (fade in once), 1 cup fill, 1 cat (one stretch), clock hand. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A parlour at the edges: a faint row of wainscot panels runs along the bottom, three bergamot oranges rest in the bottom-right corner, and one small curl of steam rises beside them now and then; the middle stays empty. | always on |
| `scene`: an English parlour on a drizzly evening, striped blue-grey wallpaper and panelled wainscot; the fire catches under a stone mantel with a clock and a candle; a china teapot, a cup and saucer and a bergamot wait on the side table and the cup fills; a grey tabby asleep in the wingback chair wakes for a slow stretch; the standing lamp glows; the ghost floats in with a cup and saucer. Moving: 2 fire flames (small flicker), 1 candle flame (flicker), 3 steam puffs (fade in once), 1 cup fill, 1 cat (one stretch), clock hand. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `earl-grey`.
- **From a zip:** Settings → Display → Install theme → upload `earl-grey.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
