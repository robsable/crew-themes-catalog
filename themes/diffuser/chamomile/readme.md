# 🌼 Chamomile

The deep azure of blue chamomile oil on a sleepy navy night, with white daisies. Light mode is pale sky with deep blue.

![Chamomile: dark and light colors, chat, art and idle scene](../../../docs/cards/chamomile.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CHAMOMILE CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Victor Mono | `styles/fonts/` |
| Bot name | CHAMOMILE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | a bunch of white chamomile daisies with feathery leaves fills the bottom-right corner, with a small faint glass-sphere diffuser behind it and a soft blue glow of mist; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cozy bedroom at bedtime with flower-dot wallpaper; a crescent moon shows through a round window between blue curtains; a bed waits under a patchwork quilt; on the nightstand sit a jar of chamomile flowers and a steaming cup of tea; the Spheres-style glass diffuser glows azure and soft blue mist slowly fills the room; the ghost floats in holding a chamomile flower. Cheap mist: about 54 small soft puffs, each its own element that fades in once and drifts up about 12px, then stays (no full-screen mist layer). Moving: 54 mist puffs (one at a time), 2 tea steam curls, 1 twinkling star, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: a bunch of white chamomile daisies with feathery leaves fills the bottom-right corner, with a small faint glass-sphere diffuser behind it and a soft blue glow of mist; the middle stays empty. | always on |
| `scene`: a cozy bedroom at bedtime with flower-dot wallpaper; a crescent moon shows through a round window between blue curtains; a bed waits under a patchwork quilt; on the nightstand sit a jar of chamomile flowers and a steaming cup of tea; the Spheres-style glass diffuser glows azure and soft blue mist slowly fills the room; the ghost floats in holding a chamomile flower. Cheap mist: about 54 small soft puffs, each its own element that fades in once and drifts up about 12px, then stays (no full-screen mist layer). Moving: 54 mist puffs (one at a time), 2 tea steam curls, 1 twinkling star, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `chamomile`.
- **From a zip:** Settings → Display → Install theme → upload `chamomile.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
