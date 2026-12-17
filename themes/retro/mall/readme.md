# 🛍️ Mall

Mint and peach under chrome on evening teal. Light mode is peach paper with deep mint.

![Mall: dark and light colors, chat, art and idle scene](../../../docs/cards/mall.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MALL CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Red Hat Mono | `styles/fonts/` |
| Bot name | MALL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet mall corner: a faint chrome fountain with a peach basin rests in the bottom-right corner, and one small water sparkle glints above it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a two-level mall atrium under a chrome skylight at sunset; shop windows glow warm on both floors; neon picture signs with no words switch on one by one; an escalator climbs on the right; palms in peach planters flank a chrome fountain on the diamond-tile floor; the ghost floats in with a shopping bag. Moving: the fountain jets shimmer, the last two signs, a tape and a star, turn on, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet mall corner: a faint chrome fountain with a peach basin rests in the bottom-right corner, and one small water sparkle glints above it now and then; the middle stays empty. | always on |
| `scene`: a two-level mall atrium under a chrome skylight at sunset; shop windows glow warm on both floors; neon picture signs with no words switch on one by one; an escalator climbs on the right; palms in peach planters flank a chrome fountain on the diamond-tile floor; the ghost floats in with a shopping bag. Moving: the fountain jets shimmer, the last two signs, a tape and a star, turn on, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `mall`.
- **From a zip:** Settings → Display → Install theme → upload `mall.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
