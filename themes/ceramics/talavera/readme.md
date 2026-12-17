# 🌼 Talavera

Marigold, orange and raised cobalt on creamy glaze in a sunlit Puebla courtyard. Dark mode is adobe dusk.

![Talavera: dark and light colors, chat, art and idle scene](../../../docs/cards/talavera.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TALAVERA CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + DM Mono | `styles/fonts/` |
| Bot name | TALAVERA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint Talavera rosettes in cobalt, marigold and orange sit in the bottom-right corner, and one small marigold glint glows and fades beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a Puebla courtyard at dusk; an arched opening frames the evening hills, its jambs lined with tiles; a tiled frieze runs along the adobe wall (the right end still bare bisque); tiled stair risers climb on the left; two big lidded jars, a tiled fountain, and a bench of pitchers and a flowerpot fill in; bougainvillea spills from the top right and a small adobe kiln glows; the ghost floats over the fountain with a bowl of marigold glaze. Moving: 3 bougainvillea petals drift down, the fountain spout shimmers (1), the kiln mouth flickers (1), the newest frieze tile fades in (1), the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint Talavera rosettes in cobalt, marigold and orange sit in the bottom-right corner, and one small marigold glint glows and fades beside them; the middle stays empty. | always on |
| `scene`: a Puebla courtyard at dusk; an arched opening frames the evening hills, its jambs lined with tiles; a tiled frieze runs along the adobe wall (the right end still bare bisque); tiled stair risers climb on the left; two big lidded jars, a tiled fountain, and a bench of pitchers and a flowerpot fill in; bougainvillea spills from the top right and a small adobe kiln glows; the ghost floats over the fountain with a bowl of marigold glaze. Moving: 3 bougainvillea petals drift down, the fountain spout shimmers (1), the kiln mouth flickers (1), the newest frieze tile fades in (1), the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `talavera`.
- **From a zip:** Settings → Display → Install theme → upload `talavera.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
