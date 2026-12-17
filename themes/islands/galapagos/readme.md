# 🐢 Galápagos

Dry-season teal sea and ochre lava fields, with a flash of booby blue. Light mode is sun-bleached sand with deep lagoon teal.

![Galápagos: dark and light colors, chat, art and idle scene](../../../docs/cards/galapagos.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GALÁPAGOS CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + DM Mono | `styles/fonts/` |
| Bot name | GALÁPAGOS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A calm teal sea line runs along the bottom edge, the faint spire of Pinnacle Rock stands low in the bottom-right corner beside a pair of blue booby feet, and one water glint twinkles slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a bright dry-season morning; Pinnacle Rock and an ochre shield volcano rise from a teal sea; a small open boat rocks at anchor where the ghost came ashore; black lava rock fills in on the left and two marine iguanas, salt-crusted, bask on it; a Sally Lightfoot crab appears on the rocks; a blue-footed booby lands on the outcrop; tree cactus and grey palo santo appear on the ochre slope; a giant tortoise plods in; the ghost walks the dashed trail up from the boat, snorkel mask pushed up on its head. Moving: the ghost (1, three steps then a wave), the booby (1, slow foot-lift dance), the crab (1, sidestep), the tortoise (1, head turn), 3 small water glints, 2 frigatebirds gliding. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A calm teal sea line runs along the bottom edge, the faint spire of Pinnacle Rock stands low in the bottom-right corner beside a pair of blue booby feet, and one water glint twinkles slowly; the middle stays empty. | always on |
| `scene`: a bright dry-season morning; Pinnacle Rock and an ochre shield volcano rise from a teal sea; a small open boat rocks at anchor where the ghost came ashore; black lava rock fills in on the left and two marine iguanas, salt-crusted, bask on it; a Sally Lightfoot crab appears on the rocks; a blue-footed booby lands on the outcrop; tree cactus and grey palo santo appear on the ochre slope; a giant tortoise plods in; the ghost walks the dashed trail up from the boat, snorkel mask pushed up on its head. Moving: the ghost (1, three steps then a wave), the booby (1, slow foot-lift dance), the crab (1, sidestep), the tortoise (1, head turn), 3 small water glints, 2 frigatebirds gliding. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `galapagos`.
- **From a zip:** Settings → Display → Install theme → upload `galapagos.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
