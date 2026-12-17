# 🚄 Tokyo

Neon vermilion on indigo night. Light mode is a bright station morning.

![Tokyo: dark and light colors, chat, art and idle scene](../../../docs/cards/tokyo.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TOKYO CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + JetBrains Mono | `styles/fonts/` |
| Bot name | TOKYO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two small neon signs glow and pulse softly in the upper-right corner under a light drifting rain, low rooftops with a few lit windows sit in the bottom-left corner, and in the bottom-right the ghost lifts ramen noodles beside a softly humming vending machine. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A bullet train zips past, a busy crossing fills with umbrellas, neon signs glow, a vending machine hums, a snowy mountain far away. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two small neon signs glow and pulse softly in the upper-right corner under a light drifting rain, low rooftops with a few lit windows sit in the bottom-left corner, and in the bottom-right the ghost lifts ramen noodles beside a softly humming vending machine. | always on |
| `scene`: A bullet train zips past, a busy crossing fills with umbrellas, neon signs glow, a vending machine hums, a snowy mountain far away. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `tokyo`.
- **From a zip:** Settings → Display → Install theme → upload `tokyo.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
