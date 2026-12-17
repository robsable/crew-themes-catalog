# 🕌 Taj Mahal

White marble warming from dawn pink to gold over a long blue pool. Light mode is soft marble with deep pool blue.

![Taj Mahal: dark and light colors, chat, art and idle scene](../../../docs/cards/taj-mahal.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TAJ CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + Source Code Pro | `styles/fonts/` |
| Bot name | TAJ CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint marble dome between two slim minarets sits low at the bottom right, with a soft dawn glow behind it; one small bird crosses very slowly above; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | at dawn the white marble tomb, its dome, small kiosks and two minarets stand on a raised platform, flanked by red sandstone halls; the long pool runs toward us between rows of cypress and holds a soft reflection; the ghost, a quiet visitor, wears a marigold garland. Moving: a small warm glow on the dome grows from pink to gold (1, small), 3 fountain jets play, 3 birds cross the sky, the reflection ripples (small band). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint marble dome between two slim minarets sits low at the bottom right, with a soft dawn glow behind it; one small bird crosses very slowly above; the middle stays empty. | always on |
| `scene`: at dawn the white marble tomb, its dome, small kiosks and two minarets stand on a raised platform, flanked by red sandstone halls; the long pool runs toward us between rows of cypress and holds a soft reflection; the ghost, a quiet visitor, wears a marigold garland. Moving: a small warm glow on the dome grows from pink to gold (1, small), 3 fountain jets play, 3 birds cross the sky, the reflection ripples (small band). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `taj-mahal`.
- **From a zip:** Settings → Display → Install theme → upload `taj-mahal.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
