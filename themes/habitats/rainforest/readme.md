# 🦥 Rainforest

Deep canopy teal with heliconia orange. Light mode is a bright wet morning under the leaves. A sloth climbs down to hang out when you step away.

![Rainforest: dark and light colors, chat, art and idle scene](../../../docs/cards/rainforest.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RAINFOREST CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + DM Mono | `styles/fonts/` |
| Bot name | RAINFOREST CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Under the canopy: in the bottom-right corner a faint clump of big leaves with two heliconias, low leaves along the bottom left of the chat, and a thin vine hanging on the right where one leaf sways and a few raindrops glint; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the canopy leaves fill in from the corners, vines lower, heliconias open, then a sloth climbs slowly onto the branch and hangs there. Moving: the sloth (slow), three raindrops, one leaf on a vine swaying. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Under the canopy: in the bottom-right corner a faint clump of big leaves with two heliconias, low leaves along the bottom left of the chat, and a thin vine hanging on the right where one leaf sways and a few raindrops glint; the middle stays empty. | always on |
| `scene`: the canopy leaves fill in from the corners, vines lower, heliconias open, then a sloth climbs slowly onto the branch and hangs there. Moving: the sloth (slow), three raindrops, one leaf on a vine swaying. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rainforest`.
- **From a zip:** Settings → Display → Install theme → upload `rainforest.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
