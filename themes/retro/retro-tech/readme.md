# 💾 Retro Tech

Beige and putty plastic with teal keys on warm charcoal. Light mode is putty-coloured paper.

![Retro Tech: dark and light colors, chat, art and idle scene](../../../docs/cards/retro-tech.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TECH CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Space Mono | `styles/fonts/` |
| Bot name | TECH CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet desk corner: two faint floppy disks rest in the bottom-right corner on a faint wooden desk edge along the bottom, with one small teal sparkle that glints now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a warm home office at sunset; a cork board and a window with half-drawn blinds; a beige desktop computer and keyboard settle on the wooden desk next to a pencil mug, a desk lamp and a plant; a floppy disk slides into the drive and the teal screen starts loading; a pager on the desk buzzes; the ghost floats in wearing big square glasses. Moving: the floppy slides in, the progress bar fills, the pager buzzes. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet desk corner: two faint floppy disks rest in the bottom-right corner on a faint wooden desk edge along the bottom, with one small teal sparkle that glints now and then; the middle stays empty. | always on |
| `scene`: a warm home office at sunset; a cork board and a window with half-drawn blinds; a beige desktop computer and keyboard settle on the wooden desk next to a pencil mug, a desk lamp and a plant; a floppy disk slides into the drive and the teal screen starts loading; a pager on the desk buzzes; the ghost floats in wearing big square glasses. Moving: the floppy slides in, the progress bar fills, the pager buzzes. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `retro-tech`.
- **From a zip:** Settings → Display → Install theme → upload `retro-tech.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
