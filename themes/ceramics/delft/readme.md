# 🫖 Delft

Soft cobalt brushwork on milky tin glaze, windmills and tulips. Dark mode is a canal-house evening in deep navy.

![Delft: dark and light colors, chat, art and idle scene](../../../docs/cards/delft.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DELFT CREW |
| Text font | EB Garamond (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | EB Garamond + IBM Plex Mono | `styles/fonts/` |
| Bot name | DELFT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint cobalt windmill and tulip, brushed like a Delft tile motif, stand in the bottom-right corner, and one small cobalt dot glows and fades beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a Dutch canal-house workshop at dusk; through the leaded window a windmill stands on the polder by a canal; a plate rail fills with blue-and-white plates, a ginger jar and a tiered tulip vase; the wainscot fills with windmill, boat and tulip tiles (the last few are still bare bisque); a brick kiln glows on the right; the ghost floats by the painting table with a brush. Moving: the windmill sails turn slowly (1), 3 dust motes drift in the window light, the kiln spy-hole flickers (1), the newest tile fades in (1), the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint cobalt windmill and tulip, brushed like a Delft tile motif, stand in the bottom-right corner, and one small cobalt dot glows and fades beside them; the middle stays empty. | always on |
| `scene`: a Dutch canal-house workshop at dusk; through the leaded window a windmill stands on the polder by a canal; a plate rail fills with blue-and-white plates, a ginger jar and a tiered tulip vase; the wainscot fills with windmill, boat and tulip tiles (the last few are still bare bisque); a brick kiln glows on the right; the ghost floats by the painting table with a brush. Moving: the windmill sails turn slowly (1), 3 dust motes drift in the window light, the kiln spy-hole flickers (1), the newest tile fades in (1), the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `delft`.
- **From a zip:** Settings → Display → Install theme → upload `delft.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
