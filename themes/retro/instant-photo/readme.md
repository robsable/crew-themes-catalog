# 📸 Instant Photo

Faded-sky blue on a warm corkboard evening, photos still developing. Light mode is photo-frame cream with dusty denim blue.

![Instant Photo: dark and light colors, chat, art and idle scene](../../../docs/cards/instant-photo.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | INSTANT PHOTO CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Courier Prime | `styles/fonts/` |
| Bot name | INSTANT PHOTO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint instant prints lie in the bottom-right corner; the front one slowly develops from murky brown to colour and back; a small pale sparkle glints now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cork pinboard in a wood frame over an oak desk at dusk; instant photos (a sunset, pine hills, a dog, a ferris wheel, flowers) are pinned up with coloured pushpins, two more dry on a string with wooden pegs, a sticky note beside them; a window shows a violet-to-peach evening with a potted plant on the sill; on the desk a generic instant camera (no brand marks or stripe) is ejecting a print, next to a film pack, loose prints and a pen mug. The ghost fans a fresh photo. Builds up: photos get pinned one by one and each one develops from murky brown to full colour. Moving: the ghost's photo (small fanning wiggle), the print sliding out of the camera once. Ambient: two faint prints developing in the chat corner. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint instant prints lie in the bottom-right corner; the front one slowly develops from murky brown to colour and back; a small pale sparkle glints now and then; the middle stays empty. | always on |
| `scene`: a cork pinboard in a wood frame over an oak desk at dusk; instant photos (a sunset, pine hills, a dog, a ferris wheel, flowers) are pinned up with coloured pushpins, two more dry on a string with wooden pegs, a sticky note beside them; a window shows a violet-to-peach evening with a potted plant on the sill; on the desk a generic instant camera (no brand marks or stripe) is ejecting a print, next to a film pack, loose prints and a pen mug. The ghost fans a fresh photo. Builds up: photos get pinned one by one and each one develops from murky brown to full colour. Moving: the ghost's photo (small fanning wiggle), the print sliding out of the camera once. Ambient: two faint prints developing in the chat corner. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `instant-photo`.
- **From a zip:** Settings → Display → Install theme → upload `instant-photo.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
