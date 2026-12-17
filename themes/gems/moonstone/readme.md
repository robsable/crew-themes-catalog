# 🌙 Moonstone

Soft blue glow on misty grey. Light mode is a pale shimmering stone.

![Moonstone: dark and light colors, chat, art and idle scene](../../../docs/cards/moonstone.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MOONSTONE CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | night-owl (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | MOONSTONE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Soft moonlight: in the upper-right corner a faint crescent moon hangs in a pale blue glow with three small stars twinkling slowly around it, and in the bottom-left a faint moonstone rests on a soft blue glow while a blue glint shimmers beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A calm sea at night: the moon rises, a moonstone on the shore glows soft blue, the shine spreads across the waves. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Soft moonlight: in the upper-right corner a faint crescent moon hangs in a pale blue glow with three small stars twinkling slowly around it, and in the bottom-left a faint moonstone rests on a soft blue glow while a blue glint shimmers beside it; the middle stays empty. | always on |
| `scene`: A calm sea at night: the moon rises, a moonstone on the shore glows soft blue, the shine spreads across the waves. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `moonstone`.
- **From a zip:** Settings → Display → Install theme → upload `moonstone.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
