# 🛸 Airship

Brass and canvas over a cloud sea. Light mode is a bright high-altitude noon.

![Airship: dark and light colors, chat, art and idle scene](../../../docs/cards/airship.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | AIRSHIP CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | vesper (dark), solarized-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Victor Mono | `styles/fonts/` |
| Bot name | AIRSHIP CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the upper-right corner a small canvas airship drifts slowly back and forth with spinning propellers beside a bobbing floating island and a few twinkling stars; in the bottom-left soft cloud banks drift while paper lanterns rise; in the bottom-right a warm low sun glows behind the clouds, lanterns float up, and the small ghost stands at a brass deck rail with its spyglass, bobbing gently. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A canvas airship drifts above a sea of clouds; propellers turn, small floating islands with trees pass by, paper lanterns rise at dusk. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the upper-right corner a small canvas airship drifts slowly back and forth with spinning propellers beside a bobbing floating island and a few twinkling stars; in the bottom-left soft cloud banks drift while paper lanterns rise; in the bottom-right a warm low sun glows behind the clouds, lanterns float up, and the small ghost stands at a brass deck rail with its spyglass, bobbing gently. | always on |
| `scene`: A canvas airship drifts above a sea of clouds; propellers turn, small floating islands with trees pass by, paper lanterns rise at dusk. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `airship`.
- **From a zip:** Settings → Display → Install theme → upload `airship.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
