# 🧺 Laundromat

Bubblegum pink and soft fluorescent mint in a late-night laundromat, dryers tumbling. Light mode is clean tile white with soap blue.

![Laundromat: dark and light colors, chat, art and idle scene](../../../docs/cards/laundromat.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LAUNDROMAT CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Share Tech Mono (400, 400; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Share Tech Mono | `styles/fonts/` |
| Bot name | LAUNDROMAT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint round dryer window (a mint ring with a pink dashed inner ring) rests in the bottom-right corner with three small soap bubbles; the dashed ring turns very slowly and now and then one bubble drifts up; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a tiled laundromat after midnight; two fluorescent tubes flick on and wash the wall in soft mint light (static glow); four front-load dryers appear one at a time, each round window filling with tumbling pink, mint, lemon and lilac clothes; then the front window with a quiet street, a crescent moon and one warm street lamp; the pink bench, the folding table with a towel stack and a detergent jug, and a lost sock arrive; the ghost sits on the bench holding its laundry basket. Moving: the clothes in 1 dryer window slowly tumbling, the ghost's slow bob (1), 1 soap bubble drifting up now and then. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint round dryer window (a mint ring with a pink dashed inner ring) rests in the bottom-right corner with three small soap bubbles; the dashed ring turns very slowly and now and then one bubble drifts up; the middle stays empty. | always on |
| `scene`: a tiled laundromat after midnight; two fluorescent tubes flick on and wash the wall in soft mint light (static glow); four front-load dryers appear one at a time, each round window filling with tumbling pink, mint, lemon and lilac clothes; then the front window with a quiet street, a crescent moon and one warm street lamp; the pink bench, the folding table with a towel stack and a detergent jug, and a lost sock arrive; the ghost sits on the bench holding its laundry basket. Moving: the clothes in 1 dryer window slowly tumbling, the ghost's slow bob (1), 1 soap bubble drifting up now and then. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `laundromat`.
- **From a zip:** Settings → Display → Install theme → upload `laundromat.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
