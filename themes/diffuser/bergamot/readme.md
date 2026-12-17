# 🍈 Bergamot

Green-gold citrus peel on dusky olive. Light mode is sunny lemon cream with deep peel green.

![Bergamot: dark and light colors, chat, art and idle scene](../../../docs/cards/bergamot.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BERGAMOT CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + DM Mono | `styles/fonts/` |
| Bot name | BERGAMOT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the bottom-right corner above the message box, the oil's own items sit in front of a small glass sphere diffuser with a soft mist column; now and then a puff drifts up from the nozzle. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a Calabrian kitchen at dusk; the sun sets over the sea through the window and lays a warm light shaft on the floor; a potted bergamot tree heavy with green-gold fruit, a bowl of bergamots and a cup of Earl Grey sit by the diffuser; the ghost floats in holding a ripe bergamot, the diffuser's ring lights up and a pale citrus mist slowly fills the room. Cost: the mist is about 100 small soft puffs, each its own element that fades in once and then stays (no full-screen layer ever moves or fades); glows are static gradients. Moving: the ghost's slow bob (1), 4 plume puffs rising from the diffuser, mist puffs fading in one at a time (about 100, once each), the ring glow pulse (1 small), 3 sparkles. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the bottom-right corner above the message box, the oil's own items sit in front of a small glass sphere diffuser with a soft mist column; now and then a puff drifts up from the nozzle. The middle stays empty. | always on |
| `scene`: a Calabrian kitchen at dusk; the sun sets over the sea through the window and lays a warm light shaft on the floor; a potted bergamot tree heavy with green-gold fruit, a bowl of bergamots and a cup of Earl Grey sit by the diffuser; the ghost floats in holding a ripe bergamot, the diffuser's ring lights up and a pale citrus mist slowly fills the room. Cost: the mist is about 100 small soft puffs, each its own element that fades in once and then stays (no full-screen layer ever moves or fades); glows are static gradients. Moving: the ghost's slow bob (1), 4 plume puffs rising from the diffuser, mist puffs fading in one at a time (about 100, once each), the ring glow pulse (1 small), 3 sparkles. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `bergamot`.
- **From a zip:** Settings → Display → Install theme → upload `bergamot.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
