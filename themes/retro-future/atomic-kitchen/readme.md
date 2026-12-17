# ⚛️ Atomic Kitchen

Butter yellow appliances with pastel aqua and pink in a kitchen of tomorrow. Light mode is warm vanilla paper with deep honey amber.

![Atomic Kitchen: dark and light colors, chat, art and idle scene](../../../docs/cards/atomic-kitchen.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ATOMIC KITCHEN CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Courier Prime | `styles/fonts/` |
| Bot name | ATOMIC KITCHEN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint starburst wall clock hangs in the bottom-right corner, its minute hand ticking on now and then, and a few pastel boomerang flecks scatter along the bottom edge like the counter top; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a pastel aqua kitchen with butter yellow cabinets, a boomerang-flecked counter and a pink checker floor; a starburst clock hangs by the window; through the big round-cornered window a sky city of glass garden domes and needle towers lights up window by window (static sunset glow); a push-button wall panel, a capsule delivery tube and a rounded fridge fill in; two pendant lamps glow (static); a friendly robot mixer whirs beside a toaster with an antenna while the ghost carries a jelly mould and a cupcake on a chrome tray. Moving: the robot mixer (1, head tilt and whisk spin), the clock's minute hand (1, ticks every 10 s), the ghost (1, slow bob); 6 panel buttons and 10 city windows light one at a time in still steps. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint starburst wall clock hangs in the bottom-right corner, its minute hand ticking on now and then, and a few pastel boomerang flecks scatter along the bottom edge like the counter top; the middle stays empty. | always on |
| `scene`: a pastel aqua kitchen with butter yellow cabinets, a boomerang-flecked counter and a pink checker floor; a starburst clock hangs by the window; through the big round-cornered window a sky city of glass garden domes and needle towers lights up window by window (static sunset glow); a push-button wall panel, a capsule delivery tube and a rounded fridge fill in; two pendant lamps glow (static); a friendly robot mixer whirs beside a toaster with an antenna while the ghost carries a jelly mould and a cupcake on a chrome tray. Moving: the robot mixer (1, head tilt and whisk spin), the clock's minute hand (1, ticks every 10 s), the ghost (1, slow bob); 6 panel buttons and 10 city windows light one at a time in still steps. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `atomic-kitchen`.
- **From a zip:** Settings → Display → Install theme → upload `atomic-kitchen.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
