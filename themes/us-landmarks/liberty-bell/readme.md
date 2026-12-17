# 🔔 Liberty Bell

Bronze on Philadelphia brick-red night. Light mode is warm parchment with deep brick red.

![Liberty Bell: dark and light colors, chat, art and idle scene](../../../docs/cards/liberty-bell.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BELL CREW |
| Text font | Crimson Pro (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Crimson Pro + Courier Prime | `styles/fonts/` |
| Bot name | BELL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint Liberty Bell hangs on its yoke in the lower right corner, crack and all, with a small warm lamp glow beside it that brightens and dims very slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | evening on a brick sidewalk in Philadelphia; Independence Hall's brick front and white clock tower stand behind, the cracked Liberty Bell hangs on its wooden yoke in a softly lit glass pavilion, colonial lamps line the walk and pigeons peck the bricks; the ghost floats in wearing a tricorn hat. Moving: 4 street lamps come on one by one (2 lit so far), 3 pigeons peck and hop, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint Liberty Bell hangs on its yoke in the lower right corner, crack and all, with a small warm lamp glow beside it that brightens and dims very slowly; the middle stays empty. | always on |
| `scene`: evening on a brick sidewalk in Philadelphia; Independence Hall's brick front and white clock tower stand behind, the cracked Liberty Bell hangs on its wooden yoke in a softly lit glass pavilion, colonial lamps line the walk and pigeons peck the bricks; the ghost floats in wearing a tricorn hat. Moving: 4 street lamps come on one by one (2 lit so far), 3 pigeons peck and hop, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `liberty-bell`.
- **From a zip:** Settings → Display → Install theme → upload `liberty-bell.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
