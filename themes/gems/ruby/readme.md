# ❤️ Ruby

Rich ruby red on velvet night. Light mode is a jeweler’s white tray.

![Ruby: dark and light colors, chat, art and idle scene](../../../docs/cards/ruby.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RUBY CREW |
| Text font | Crimson Pro (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | dracula (dark), one-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Crimson Pro + Victor Mono | `styles/fonts/` |
| Bot name | RUBY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Very quiet velvet glints: in the bottom-right corner a faint cut ruby rests on a soft red glow with two small sparkles twinkling around it, a tiny ruby and a gold glint sit in the bottom-left, and two faint red sparkles twinkle slowly in the upper-right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A jewel box opens and rubies are set into a ring one by one; facets catch the light, little red sparkles dance on velvet. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Very quiet velvet glints: in the bottom-right corner a faint cut ruby rests on a soft red glow with two small sparkles twinkling around it, a tiny ruby and a gold glint sit in the bottom-left, and two faint red sparkles twinkle slowly in the upper-right; the middle stays empty. | always on |
| `scene`: A jewel box opens and rubies are set into a ring one by one; facets catch the light, little red sparkles dance on velvet. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ruby`.
- **From a zip:** Settings → Display → Install theme → upload `ruby.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
