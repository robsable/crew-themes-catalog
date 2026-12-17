# 🍜 Ramen Cart

Lantern red on a deep night-market indigo. Light mode is warm rice paper.

![Ramen Cart: dark and light colors, chat, art and idle scene](../../../docs/cards/ramen-cart.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RAMEN CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + JetBrains Mono | `styles/fonts/` |
| Bot name | RAMEN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet night market: a low line of faint rooftops with a few warm windows rests along the bottom, a thin crescent moon sits in the upper right, and two small red paper lanterns hang at the right edge, swaying very slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the town's windows and a string of small lanterns come on; a little night ramen cart rolls in and its plain noren curtain drops; the two big paper lanterns light up; the pot starts to bubble; a bowl with a soft egg, nori and scallions lands on the counter; the ghost peeks under the noren and lifts noodles with chopsticks. Moving: steam from the pot and bowl, 2 lanterns swaying, the noodle lift. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet night market: a low line of faint rooftops with a few warm windows rests along the bottom, a thin crescent moon sits in the upper right, and two small red paper lanterns hang at the right edge, swaying very slowly; the middle stays empty. | always on |
| `scene`: the town's windows and a string of small lanterns come on; a little night ramen cart rolls in and its plain noren curtain drops; the two big paper lanterns light up; the pot starts to bubble; a bowl with a soft egg, nori and scallions lands on the counter; the ghost peeks under the noren and lifts noodles with chopsticks. Moving: steam from the pot and bowl, 2 lanterns swaying, the noodle lift. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ramen-cart`.
- **From a zip:** Settings → Display → Install theme → upload `ramen-cart.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
