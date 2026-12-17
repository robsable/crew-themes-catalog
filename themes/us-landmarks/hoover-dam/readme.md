# 💧 Hoover Dam

Lake blue and Art Deco bronze on canyon-night concrete. Light mode is pale concrete with deep lake blue.

![Hoover Dam: dark and light colors, chat, art and idle scene](../../../docs/cards/hoover-dam.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DAM CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Space Mono | `styles/fonts/` |
| Bot name | DAM CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The faint corner of the curved dam face at the bottom right, with its bronze fins and one crest lamp that glows and fades slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dusk in Black Canyon; the curved concrete dam wedges between red rock walls with a slice of lake blue above its crest, two Art Deco towers stand on top, the powerhouse wings glow at the foot and the river runs out green below; the ghost floats in with a 1930s lunch pail. Moving: 12 crest lamps come on one by one (8 lit so far), 2 outlet jets spill and splash, powerhouse windows light, 1 river glint drifts, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The faint corner of the curved dam face at the bottom right, with its bronze fins and one crest lamp that glows and fades slowly; the middle stays empty. | always on |
| `scene`: dusk in Black Canyon; the curved concrete dam wedges between red rock walls with a slice of lake blue above its crest, two Art Deco towers stand on top, the powerhouse wings glow at the foot and the river runs out green below; the ghost floats in with a 1930s lunch pail. Moving: 12 crest lamps come on one by one (8 lit so far), 2 outlet jets spill and splash, powerhouse windows light, 1 river glint drifts, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `hoover-dam`.
- **From a zip:** Settings → Display → Install theme → upload `hoover-dam.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
