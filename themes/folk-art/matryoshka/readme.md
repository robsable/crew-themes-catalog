# 🪆 Matryoshka

Honey wood and poppy red on a warm walnut night. Light mode is pale linden wood with deep honey.

![Matryoshka: dark and light colors, chat, art and idle scene](../../../docs/cards/matryoshka.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MATRYOSHKA CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Courier Prime | `styles/fonts/` |
| Bot name | MATRYOSHKA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint painted matryoshka dolls stand in the bottom-right corner on a soft table line; now and then the little one gives a small wobble and a tiny sparkle twinkles; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a log-walled workshop on a winter night; a warm lamp glow (static) lights the table; the big doll opens at the waist and the next doll steps out, then the next, until six painted dolls stand in a row, each with a shawl and a rose apron; bare linden blanks and paint pots wait on the shelf; snow and dark firs outside the lace-curtained window; a cat naps on the sill by a red geranium; the ghost holds up the tiniest doll. Moving: the ghost (1, float), 6 dolls (appear one at a time, a small wobble), 1 cat (tail flick), 3 sparkles (opacity only). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint painted matryoshka dolls stand in the bottom-right corner on a soft table line; now and then the little one gives a small wobble and a tiny sparkle twinkles; the middle stays empty. | always on |
| `scene`: a log-walled workshop on a winter night; a warm lamp glow (static) lights the table; the big doll opens at the waist and the next doll steps out, then the next, until six painted dolls stand in a row, each with a shawl and a rose apron; bare linden blanks and paint pots wait on the shelf; snow and dark firs outside the lace-curtained window; a cat naps on the sill by a red geranium; the ghost holds up the tiniest doll. Moving: the ghost (1, float), 6 dolls (appear one at a time, a small wobble), 1 cat (tail flick), 3 sparkles (opacity only). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `matryoshka`.
- **From a zip:** Settings → Display → Install theme → upload `matryoshka.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
