# 🌄 Stonehenge

A ring of grey sarsens on misty grass as the midsummer sun rises through the trilithons. Light mode is pale morning mist with dawn indigo.

![Stonehenge: dark and light colors, chat, art and idle scene](../../../docs/cards/stonehenge.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | STONEHENGE CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Space Mono | `styles/fonts/` |
| Bot name | STONEHENGE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint trilithon and one smaller stone stand in the bottom-right corner on a soft grass line, and a thin wisp of mist drifts slowly past their feet; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | In the blue hour the outer ring of sarsens and lintels stands on the plain, two great trilithons frame the horizon and smaller bluestones sit inside; the midsummer sun rises right through the gap along the axis, past the heel stone, throwing long shadows; low mist lies over the grass; the ghost walks in wearing a wildflower crown. Moving: the sun rises once between the trilithons as the scene builds, the last stars fade, 1 mist band drifts, 2 birds cross. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint trilithon and one smaller stone stand in the bottom-right corner on a soft grass line, and a thin wisp of mist drifts slowly past their feet; the middle stays empty. | always on |
| `scene`: In the blue hour the outer ring of sarsens and lintels stands on the plain, two great trilithons frame the horizon and smaller bluestones sit inside; the midsummer sun rises right through the gap along the axis, past the heel stone, throwing long shadows; low mist lies over the grass; the ghost walks in wearing a wildflower crown. Moving: the sun rises once between the trilithons as the scene builds, the last stars fade, 1 mist band drifts, 2 birds cross. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `stonehenge`.
- **From a zip:** Settings → Display → Install theme → upload `stonehenge.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
