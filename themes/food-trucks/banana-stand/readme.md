# 🍌 Banana Stand

Banana yellow on rainy plaza green. Light mode is a sunny morning peel.

![Banana Stand: dark and light colors, chat, art and idle scene](../../../docs/cards/banana-stand.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BANANA CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Red Hat Mono | `styles/fonts/` |
| Bot name | BANANA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A rainy evening plaza: a faint city skyline rests along the bottom, a small pyramid of banana crates sits in the bottom-right corner with a pigeon that hops now and then, and a soft street-lamp glow in the top-right lets a few drops of drizzle fall; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | on a rainy city plaza corner a small green stand opens under its striped awning; banana bunches pile up crate by crate, on the shelves and in a little pyramid beside the cart; the ghost at the window hands a bunch to each passerby, who takes one and waves on the way out; a pigeon hops along the paving while drizzle falls only in the lamp light. Moving: a bunch handed over, the awning flutter, a pigeon hop. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A rainy evening plaza: a faint city skyline rests along the bottom, a small pyramid of banana crates sits in the bottom-right corner with a pigeon that hops now and then, and a soft street-lamp glow in the top-right lets a few drops of drizzle fall; the middle stays empty. | always on |
| `scene`: on a rainy city plaza corner a small green stand opens under its striped awning; banana bunches pile up crate by crate, on the shelves and in a little pyramid beside the cart; the ghost at the window hands a bunch to each passerby, who takes one and waves on the way out; a pigeon hops along the paving while drizzle falls only in the lamp light. Moving: a bunch handed over, the awning flutter, a pigeon hop. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `banana-stand`.
- **From a zip:** Settings → Display → Install theme → upload `banana-stand.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
