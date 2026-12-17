# 🥨 Oktoberfest

Bavarian blue diamonds over a warm wooden fairground at dusk. Light mode is crisp white and lozenge blue on clean linen.

![Oktoberfest: dark and light colors, chat, art and idle scene](../../../docs/cards/oktoberfest.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | OKTOBERFEST CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + DM Mono | `styles/fonts/` |
| Bot name | OKTOBERFEST CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint soft pretzel rests in the bottom-right corner above four small Bavarian-blue lozenges; now and then one lozenge brightens; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a family fairground at dusk under a pale moon; a big festival tent with a blue-and-white lozenge roof, a fir garland and a glowing arched door; a string of warm bulbs and a run of blue and white pennants lead to a wooden pretzel stand hung with pretzels and little iced gingerbread hearts; a carousel with a lozenge canopy and four friendly horses turns on the right; the ghost wears a gingerbread heart on a blue ribbon next to a bench with a pretzel on a plate. Moving: the carousel horses (slow up and down), the string-light bulbs (soft twinkle), the ghost's heart (one small swing). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint soft pretzel rests in the bottom-right corner above four small Bavarian-blue lozenges; now and then one lozenge brightens; the middle stays empty. | always on |
| `scene`: a family fairground at dusk under a pale moon; a big festival tent with a blue-and-white lozenge roof, a fir garland and a glowing arched door; a string of warm bulbs and a run of blue and white pennants lead to a wooden pretzel stand hung with pretzels and little iced gingerbread hearts; a carousel with a lozenge canopy and four friendly horses turns on the right; the ghost wears a gingerbread heart on a blue ribbon next to a bench with a pretzel on a plate. Moving: the carousel horses (slow up and down), the string-light bulbs (soft twinkle), the ghost's heart (one small swing). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `oktoberfest`.
- **From a zip:** Settings → Display → Install theme → upload `oktoberfest.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
