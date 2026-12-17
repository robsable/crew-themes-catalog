# ☄️ Asteroid Belt

Copper and mineral teal on deep belt charcoal. Light mode is pale moon dust.

![Asteroid Belt: dark and light colors, chat, art and idle scene](../../../docs/cards/asteroid-belt.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ASTEROID CREW |
| Text font | Exo 2 (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Exo 2 + Space Mono | `styles/fonts/` |
| Bot name | ASTEROID CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Out in the asteroid belt: a few faint stars and a far copper dust streak across the top right, and a small cluster of dim lumpy rocks resting low in the bottom-right corner, the biggest turning very slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | stars come out and a small distant sun glows at the upper right; a faint copper dust band drifts across; far rocks fade in, then four lumpy rocks of different sizes start to tumble slowly in the band; one big asteroid rises in front with a little crater garden of teal crystals; the ghost hops from a copper rock toward the big one, holding a cracked-open geode that sparkles. Moving: 4 rocks tumbling (in a band), the geode sparkle (opacity only), the ghost's hop. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Out in the asteroid belt: a few faint stars and a far copper dust streak across the top right, and a small cluster of dim lumpy rocks resting low in the bottom-right corner, the biggest turning very slowly; the middle stays empty. | always on |
| `scene`: stars come out and a small distant sun glows at the upper right; a faint copper dust band drifts across; far rocks fade in, then four lumpy rocks of different sizes start to tumble slowly in the band; one big asteroid rises in front with a little crater garden of teal crystals; the ghost hops from a copper rock toward the big one, holding a cracked-open geode that sparkles. Moving: 4 rocks tumbling (in a band), the geode sparkle (opacity only), the ghost's hop. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `asteroid-belt`.
- **From a zip:** Settings → Display → Install theme → upload `asteroid-belt.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
