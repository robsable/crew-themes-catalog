# 🍳 Midnight Kitchen

Tomato-red kettle and cool fridge light in a cocoa-dark kitchen, a full moon at the window. Light mode is warm oat paper with deep tomato.

![Midnight Kitchen: dark and light colors, chat, art and idle scene](../../../docs/cards/midnight-kitchen.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MIDNIGHT KITCHEN CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Courier Prime | `styles/fonts/` |
| Bot name | MIDNIGHT KITCHEN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint small full moon rests in the bottom-right corner; below it two soft steam curls slowly rise and fade now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a dark kitchen after midnight; the fridge door swings open and its cool light spills across the floor (static glow); the counter, cabinets and a small blue gas flame appear, then the tomato-red kettle on the burner; the window over the sink fills with a full moon, stars and a bare branch, a herb pot on the sill; the warm pendant lamp over the little table, a steaming mug and a plate of toast arrive; the ghost stands in the fridge light holding its midnight sandwich. Moving: 2 steam curls from the kettle, 1 star twinkling in the window, the ghost's slow bob (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint small full moon rests in the bottom-right corner; below it two soft steam curls slowly rise and fade now and then; the middle stays empty. | always on |
| `scene`: a dark kitchen after midnight; the fridge door swings open and its cool light spills across the floor (static glow); the counter, cabinets and a small blue gas flame appear, then the tomato-red kettle on the burner; the window over the sink fills with a full moon, stars and a bare branch, a herb pot on the sill; the warm pendant lamp over the little table, a steaming mug and a plate of toast arrive; the ghost stands in the fridge light holding its midnight sandwich. Moving: 2 steam curls from the kettle, 1 star twinkling in the window, the ghost's slow bob (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `midnight-kitchen`.
- **From a zip:** Settings → Display → Install theme → upload `midnight-kitchen.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
