# 💎 Sapphire

Steel-blue night with a cyan six-ray star glint. Light mode is cool silver with deep peacock blue.

![Sapphire: dark and light colors, chat, art and idle scene](../../../docs/cards/sapphire.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SAPPHIRE CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Source Code Pro | `styles/fonts/` |
| Bot name | SAPPHIRE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few faint six-ray star glints and tiny cyan dots sit along the right edge; now and then the top star glints brighter; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A gem cutter's bench at night; a tall arched window shows a deep teal-blue sky with a crescent moon and stars; a velvet pillow holds a large star sapphire whose six-ray star glints; a brass lamp lights a velvet tray of cut sapphires in five peacock and cyan blues; a loupe, tweezers and a note card lie on the bench; a tall cabinet of small drawers stands to the right. Moving: the stars in the window come out one by one, the tray's stones appear left to right, the big stone's six rays bloom once and slowly turn, the ghost tilts its star sapphire as it bobs, one glint twinkles on the tray. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A few faint six-ray star glints and tiny cyan dots sit along the right edge; now and then the top star glints brighter; the middle stays empty. | always on |
| `scene`: A gem cutter's bench at night; a tall arched window shows a deep teal-blue sky with a crescent moon and stars; a velvet pillow holds a large star sapphire whose six-ray star glints; a brass lamp lights a velvet tray of cut sapphires in five peacock and cyan blues; a loupe, tweezers and a note card lie on the bench; a tall cabinet of small drawers stands to the right. Moving: the stars in the window come out one by one, the tray's stones appear left to right, the big stone's six rays bloom once and slowly turn, the ghost tilts its star sapphire as it bobs, one glint twinkles on the tray. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sapphire`.
- **From a zip:** Settings → Display → Install theme → upload `sapphire.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
