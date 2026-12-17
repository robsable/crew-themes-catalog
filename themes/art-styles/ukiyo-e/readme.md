# 🎴 Ukiyo-e

Beni vermilion on warm sumi brown, like a printer's red block. Light mode is cream washi with deep beni red.

![Ukiyo-e: dark and light colors, chat, art and idle scene](../../../docs/cards/ukiyo-e.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | UKIYO-E CREW |
| Text font | Newsreader (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Newsreader + IBM Plex Mono | `styles/fonts/` |
| Bot name | UKIYO-E CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint indigo wave crests curl low in the bottom-right corner over soft ripples and rise very gently; now and then a small beni sparkle twinkles; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an Edo-style print workshop at dusk; a paper lantern glows (static); a framed sea-and-peak print hangs on the left; prints are pegged on the line one at a time and each gains its colour blocks in turn: keyline, then indigo, then beni and yellow, then the graded sky; a carved cherry block, gouges and ink bowls wait on the bench; the ghost presses with a baren. Moving: the ghost (1, float), 4 prints (pegged up, colour layers as static steps), 2 cranes in the frame (slow glide), 3 sparkles (opacity only). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint indigo wave crests curl low in the bottom-right corner over soft ripples and rise very gently; now and then a small beni sparkle twinkles; the middle stays empty. | always on |
| `scene`: an Edo-style print workshop at dusk; a paper lantern glows (static); a framed sea-and-peak print hangs on the left; prints are pegged on the line one at a time and each gains its colour blocks in turn: keyline, then indigo, then beni and yellow, then the graded sky; a carved cherry block, gouges and ink bowls wait on the bench; the ghost presses with a baren. Moving: the ghost (1, float), 4 prints (pegged up, colour layers as static steps), 2 cranes in the frame (slow glide), 3 sparkles (opacity only). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ukiyo-e`.
- **From a zip:** Settings → Display → Install theme → upload `ukiyo-e.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
