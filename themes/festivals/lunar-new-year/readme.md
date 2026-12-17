# 🧧 Lunar New Year

Paper-cut red and gold. Light first: red paper on cream; dark mode is a lantern-lit night.

![Lunar New Year: dark and light colors, chat, art and idle scene](../../../docs/cards/lunar-new-year.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LUNAR CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | vesper (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + DM Mono | `styles/fonts/` |
| Bot name | LUNAR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two red paper-cut window flowers hang on thin gold threads in the upper-left corner and a red paper lantern hangs in the upper-right, all swaying gently just below the top bar; a faint paper-cut scallop border runs along the bottom edge with a slowly rocking paper-cut flower in the lower-left corner and the red-envelope ghost beside a plum sprig and gold coins in the lower-right. Light first (cream paper tints); in dark mode the lantern glows softly like a lantern-lit night. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | LIGHT colors: red paper-cut window flowers unfold one by one on a cream wall, plum blossoms open on a branch, a few gold coins sparkle. Paper-cut style, flat red shapes. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two red paper-cut window flowers hang on thin gold threads in the upper-left corner and a red paper lantern hangs in the upper-right, all swaying gently just below the top bar; a faint paper-cut scallop border runs along the bottom edge with a slowly rocking paper-cut flower in the lower-left corner and the red-envelope ghost beside a plum sprig and gold coins in the lower-right. Light first (cream paper tints); in dark mode the lantern glows softly like a lantern-lit night. | always on |
| `scene`: LIGHT colors: red paper-cut window flowers unfold one by one on a cream wall, plum blossoms open on a branch, a few gold coins sparkle. Paper-cut style, flat red shapes. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `lunar-new-year`.
- **From a zip:** Settings → Display → Install theme → upload `lunar-new-year.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
