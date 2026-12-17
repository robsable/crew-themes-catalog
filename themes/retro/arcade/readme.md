# 🕹️ Arcade

Hot pink and cyan glow on arcade-night black. Light mode is soft pink paper with deep magenta.

![Arcade: dark and light colors, chat, art and idle scene](../../../docs/cards/arcade.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ARCADE CREW |
| Text font | Exo 2 (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Exo 2 + Martian Mono | `styles/fonts/` |
| Bot name | ARCADE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | An arcade carpet corner: a few faint pink, cyan and yellow carpet squiggles, a triangle and dots rest in the bottom-right corner above a thin pink and cyan trim line along the bottom, and one squiggle glows up now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an arcade at night with a busy squiggle carpet and a pink and cyan trim line; two dark cabinets wait on each side; the centre cabinet's marquee lights up and its screen fills with a high-score table; a token changer and a plain sign glow on the right; the ghost floats in wearing a sweatband. Moving: the last initials type in, the cursor blinks, the marquee glow pulses. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: An arcade carpet corner: a few faint pink, cyan and yellow carpet squiggles, a triangle and dots rest in the bottom-right corner above a thin pink and cyan trim line along the bottom, and one squiggle glows up now and then; the middle stays empty. | always on |
| `scene`: an arcade at night with a busy squiggle carpet and a pink and cyan trim line; two dark cabinets wait on each side; the centre cabinet's marquee lights up and its screen fills with a high-score table; a token changer and a plain sign glow on the right; the ghost floats in wearing a sweatband. Moving: the last initials type in, the cursor blinks, the marquee glow pulses. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `arcade`.
- **From a zip:** Settings → Display → Install theme → upload `arcade.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
