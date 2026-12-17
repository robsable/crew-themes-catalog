# 🍢 Jakarta

Batik indigo and tropical green under a warm haze. Light mode is morning white with deep palm green.

![Jakarta: dark and light colors, chat, art and idle scene](../../../docs/cards/jakarta.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | JAKARTA CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + DM Mono | `styles/fonts/` |
| Bot name | JAKARTA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint band of batik parang waves runs along the bottom-right corner and one gold dot on it glints now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a hazy tropical dusk over made-up towers; a white elevated train runs along a concrete viaduct; palms line a road edged with a batik wave band; a little blue three-wheeled taxi putters along; a satay cart glows with charcoal and smoke on the right while the ghost holds a skewer. Moving: 1 train glides, 1 three-wheeler drives, 3 smoke puffs rise, 2 birds drift, the cart lamp glows. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint band of batik parang waves runs along the bottom-right corner and one gold dot on it glints now and then; the middle stays empty. | always on |
| `scene`: a hazy tropical dusk over made-up towers; a white elevated train runs along a concrete viaduct; palms line a road edged with a batik wave band; a little blue three-wheeled taxi putters along; a satay cart glows with charcoal and smoke on the right while the ghost holds a skewer. Moving: 1 train glides, 1 three-wheeler drives, 3 smoke puffs rise, 2 birds drift, the cart lamp glows. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `jakarta`.
- **From a zip:** Settings → Display → Install theme → upload `jakarta.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
