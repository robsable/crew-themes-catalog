# 🌺 Saffron

Golden saffron and crimson threads on crocus-plum night. Light mode is lavender cream with deep saffron.

![Saffron: dark and light colors, chat, art and idle scene](../../../docs/cards/saffron.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SAFFRON CREW |
| Text font | Newsreader (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Newsreader + DM Mono | `styles/fonts/` |
| Bot name | SAFFRON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A night bazaar at the edges: a faint band of turquoise and gold diamond tiles runs along the bottom, three purple crocuses with red saffron threads sway gently in the bottom-right corner beside two tile diamonds, and one golden spark glimmers now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a vaulted Persian bazaar at night with brick arches and a band of turquoise and gold diamond tiles; a pierced brass lantern glows over a carved wooden counter; glass jars of red saffron threads stand on the counter and the side shelves, a brass scale and a tea glass beside them, a basket of purple crocus on the floor; the ghost floats in holding a crocus. Moving: the last jar fills with threads (1), 2 steam wisps rise from the tea glass, 4 golden motes drift in the lantern light, the lantern flame flickers (1, tiny). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A night bazaar at the edges: a faint band of turquoise and gold diamond tiles runs along the bottom, three purple crocuses with red saffron threads sway gently in the bottom-right corner beside two tile diamonds, and one golden spark glimmers now and then; the middle stays empty. | always on |
| `scene`: a vaulted Persian bazaar at night with brick arches and a band of turquoise and gold diamond tiles; a pierced brass lantern glows over a carved wooden counter; glass jars of red saffron threads stand on the counter and the side shelves, a brass scale and a tea glass beside them, a basket of purple crocus on the floor; the ghost floats in holding a crocus. Moving: the last jar fills with threads (1), 2 steam wisps rise from the tea glass, 4 golden motes drift in the lantern light, the lantern flame flickers (1, tiny). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `saffron`.
- **From a zip:** Settings → Display → Install theme → upload `saffron.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
