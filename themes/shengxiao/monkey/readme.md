# 🐒 Monkey

Moon silver and ripe peach on graphite night. Light mode is soft silver-white.

![Monkey: dark and light colors, chat, art and idle scene](../../../docs/cards/monkey.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MONKEY CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Red Hat Mono | `styles/fonts/` |
| Bot name | MONKEY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint silver bough reaches in from the bottom-right corner with a few leaves and two ripe peaches; now and then one peach sways gently on its stem; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a silver moon rises over a night orchard; far trees fade in, then three peach trees grow their crowns and fill with ripe peaches; a basket of peaches appears below; two silver monkeys with peach faces swing in from the boughs and grin; the ghost floats in holding a peach. Moving: one monkey swings on its bough, the other's tail curls, a peach sways. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint silver bough reaches in from the bottom-right corner with a few leaves and two ripe peaches; now and then one peach sways gently on its stem; the middle stays empty. | always on |
| `scene`: a silver moon rises over a night orchard; far trees fade in, then three peach trees grow their crowns and fill with ripe peaches; a basket of peaches appears below; two silver monkeys with peach faces swing in from the boughs and grin; the ghost floats in holding a peach. Moving: one monkey swings on its bough, the other's tail curls, a peach sways. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `monkey`.
- **From a zip:** Settings → Display → Install theme → upload `monkey.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
