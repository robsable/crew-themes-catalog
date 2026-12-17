# 🐢 Sea Turtles

Moonlit seafoam on a night beach where hatchlings run for the surf. Light mode is pale morning sand with deep lagoon teal.

![Sea Turtles: dark and light colors, chat, art and idle scene](../../../docs/cards/sea-turtles.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SEA TURTLES CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Red Hat Mono | `styles/fonts/` |
| Bot name | SEA TURTLES CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet night beach: a faint line of surf and sand runs along the bottom edge, a soft moon glows in the upper right, two hatchlings rest by their flipper tracks in the bottom-right corner, and now and then a third one crawls a few short steps toward the surf; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a Costa Rica night beach; the moon rises over a jungle headland and lays a silver path; surf and a lacy wash fill in; a mother olive ridley crawls back to the sea down her broad track; a nest opens and hatchlings set off one by one toward the moonlit surf, leaving tiny flipper dots; the ghost floats in with a red lantern (static warm pool). Moving: the ghost (1), 5 hatchlings (short crawl steps), 1 hatchling popping out of the nest, the mother turtle (1, slow shuffle), 3 moon glints, the lantern flame (1, flicker). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet night beach: a faint line of surf and sand runs along the bottom edge, a soft moon glows in the upper right, two hatchlings rest by their flipper tracks in the bottom-right corner, and now and then a third one crawls a few short steps toward the surf; the middle stays empty. | always on |
| `scene`: a Costa Rica night beach; the moon rises over a jungle headland and lays a silver path; surf and a lacy wash fill in; a mother olive ridley crawls back to the sea down her broad track; a nest opens and hatchlings set off one by one toward the moonlit surf, leaving tiny flipper dots; the ghost floats in with a red lantern (static warm pool). Moving: the ghost (1), 5 hatchlings (short crawl steps), 1 hatchling popping out of the nest, the mother turtle (1, slow shuffle), 3 moon glints, the lantern flame (1, flicker). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sea-turtles`.
- **From a zip:** Settings → Display → Install theme → upload `sea-turtles.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
