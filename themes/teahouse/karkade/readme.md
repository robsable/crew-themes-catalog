# 🌺 Karkadé

Hibiscus crimson and brass on a Nile rooftop dusk. Light mode is warm linen with deep hibiscus red.

![Karkadé: dark and light colors, chat, art and idle scene](../../../docs/cards/karkade.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KARKADE CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Victor Mono | `styles/fonts/` |
| Bot name | KARKADE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three dried hibiscus calyces lie in the bottom-right corner; one slowly fades in and out. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a mud-brick rooftop terrace above the Nile at dusk; palms and low desert hills on the far bank, white-sailed feluccas on the rose-lit river; a hibiscus bush flowers against the parapet; on a patterned rug sits a round engraved brass tray on a low stool with clear glasses of deep red karkade and an iced jug, a palm basket heaped with dried hibiscus and a clay water jar (qulla); the ghost raises a glass of karkade. Moving: 3 river glints shimmer, the ghost's slow bob with its glass; once: the sun sinks, the feluccas drift in, the glasses fill red, 3 dried calyces float down. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three dried hibiscus calyces lie in the bottom-right corner; one slowly fades in and out. The middle stays empty. | always on |
| `scene`: a mud-brick rooftop terrace above the Nile at dusk; palms and low desert hills on the far bank, white-sailed feluccas on the rose-lit river; a hibiscus bush flowers against the parapet; on a patterned rug sits a round engraved brass tray on a low stool with clear glasses of deep red karkade and an iced jug, a palm basket heaped with dried hibiscus and a clay water jar (qulla); the ghost raises a glass of karkade. Moving: 3 river glints shimmer, the ghost's slow bob with its glass; once: the sun sinks, the feluccas drift in, the glasses fill red, 3 dried calyces float down. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `karkade`.
- **From a zip:** Settings → Display → Install theme → upload `karkade.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
