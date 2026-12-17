# 🔺 Bauhaus

Workshop ochre on warm graphite, with a grid behind every surface. Light mode is chalk paper with deep ochre.

![Bauhaus: dark and light colors, chat, art and idle scene](../../../docs/cards/bauhaus.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BAUHAUS CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + DM Mono | `styles/fonts/` |
| Bot name | BAUHAUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint drafting grid sits in the bottom-right corner with a red circle, a yellow triangle and a blue block resting on it; now and then a small ochre sparkle twinkles; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a design-school workshop in daylight; a steel-grid window looks out on a green field; a dome pendant lamp glows (static); yellow triangles, red squares and blue circles are pinned into the grid board one at a time; a sphere, a cube and a cone wait on the shelf; a circle study lies on the tilted drawing board beside a compass; the ghost brings a set square. Moving: the ghost (1, float), 14 shapes (pinned one at a time, static steps), 1 compass (slow arc), 3 sparkles (opacity only). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint drafting grid sits in the bottom-right corner with a red circle, a yellow triangle and a blue block resting on it; now and then a small ochre sparkle twinkles; the middle stays empty. | always on |
| `scene`: a design-school workshop in daylight; a steel-grid window looks out on a green field; a dome pendant lamp glows (static); yellow triangles, red squares and blue circles are pinned into the grid board one at a time; a sphere, a cube and a cone wait on the shelf; a circle study lies on the tilted drawing board beside a compass; the ghost brings a set square. Moving: the ghost (1, float), 14 shapes (pinned one at a time, static steps), 1 compass (slow arc), 3 sparkles (opacity only). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `bauhaus`.
- **From a zip:** Settings → Display → Install theme → upload `bauhaus.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
