# 🪷 Angkor Wat

Lotus-bud towers dark against a peach sunrise, doubled in a still lotus pond. Light mode is blush stone with deep lotus pink.

![Angkor Wat: dark and light colors, chat, art and idle scene](../../../docs/cards/angkor-wat.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ANGKOR CREW |
| Text font | Merriweather Sans (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Merriweather Sans + JetBrains Mono | `styles/fonts/` |
| Bot name | ANGKOR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint lotus-bud towers stand in the bottom-right corner above a soft pond line, and a small pink lotus at the big tower's foot glows slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Before dawn the five lotus-bud towers rise over the terraces and long galleries; the sun comes up right behind the central tower and the pond doubles the whole temple; lotus pads and pink flowers fill the edges, sugar palms and jungle frame both sides; the ghost walks along the bank holding a lotus. Moving: the sun rises once behind the main tower as the scene builds, 2 lotus buds open, 3 ripple lines drift, 3 birds cross the sky. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint lotus-bud towers stand in the bottom-right corner above a soft pond line, and a small pink lotus at the big tower's foot glows slowly; the middle stays empty. | always on |
| `scene`: Before dawn the five lotus-bud towers rise over the terraces and long galleries; the sun comes up right behind the central tower and the pond doubles the whole temple; lotus pads and pink flowers fill the edges, sugar palms and jungle frame both sides; the ghost walks along the bank holding a lotus. Moving: the sun rises once behind the main tower as the scene builds, 2 lotus buds open, 3 ripple lines drift, 3 birds cross the sky. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `angkor-wat`.
- **From a zip:** Settings → Display → Install theme → upload `angkor-wat.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
