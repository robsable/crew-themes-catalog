# 🏮 Night Market

Fuchsia neon and lantern gold. Light mode is paper-lantern pink. Lanterns light up when you step away.

![Night Market: dark and light colors, chat, art and idle scene](../../../docs/cards/night-market.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MARKET CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | synthwave-84 (dark), rose-pine-dawn (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Azeret Mono | `styles/fonts/` |
| Bot name | MARKET CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Short strings of paper lanterns hang just below the top bar in the upper-left and upper-right corners, glowing warm and swaying gently; along the bottom edge a low market skyline with a few gold windows sits in a soft fuchsia neon glow that breathes and flickers now and then, while a few faint embers drift up from the corners. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A string of lanterns lights up one by one, a food cart rolls in with steam rising, the ghost slurps noodles. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Short strings of paper lanterns hang just below the top bar in the upper-left and upper-right corners, glowing warm and swaying gently; along the bottom edge a low market skyline with a few gold windows sits in a soft fuchsia neon glow that breathes and flickers now and then, while a few faint embers drift up from the corners. | always on |
| `scene`: A string of lanterns lights up one by one, a food cart rolls in with steam rising, the ghost slurps noodles. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `night-market`.
- **From a zip:** Settings → Display → Install theme → upload `night-market.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
