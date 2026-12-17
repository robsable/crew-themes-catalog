# 🏝️ Bora Bora

Lime and lagoon aqua at noon under Otemanu's basalt peak. Light mode is bright shallows white with deep lagoon teal.

![Bora Bora: dark and light colors, chat, art and idle scene](../../../docs/cards/bora-bora.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BORA BORA CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Red Hat Mono | `styles/fonts/` |
| Bot name | BORA BORA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Mount Otemanu's basalt peak stands faint in the bottom-right corner above a soft aqua wave line, and a white tern drifts slowly past; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | high noon in the lagoon; Mount Otemanu's sheer basalt plug and Pahia's shoulder rise over jungle slopes and mirror softly in aqua water that pales to lime shallows; overwater bungalows appear one by one along a zigzag walkway; a palm motu sits in the front left; the ghost paddles over by outrigger canoe, beaches it on the motu and steps up the sand with a coconut drink; a far canoe raises its sail. Moving: the ghost (1, steps up the motu), a stingray (1, glides in the shallows), 1 white tern, 1 far canoe sail, 3 small glints on the water. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Mount Otemanu's basalt peak stands faint in the bottom-right corner above a soft aqua wave line, and a white tern drifts slowly past; the middle stays empty. | always on |
| `scene`: high noon in the lagoon; Mount Otemanu's sheer basalt plug and Pahia's shoulder rise over jungle slopes and mirror softly in aqua water that pales to lime shallows; overwater bungalows appear one by one along a zigzag walkway; a palm motu sits in the front left; the ghost paddles over by outrigger canoe, beaches it on the motu and steps up the sand with a coconut drink; a far canoe raises its sail. Moving: the ghost (1, steps up the motu), a stingray (1, glides in the shallows), 1 white tern, 1 far canoe sail, 3 small glints on the water. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `bora-bora`.
- **From a zip:** Settings → Display → Install theme → upload `bora-bora.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
