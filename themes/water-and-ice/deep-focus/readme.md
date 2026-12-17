# 🪼 Deep Focus

Near-black ocean. Calm and dim, for long stretches of work.

![Deep Focus: dark and light colors, chat, art and idle scene](../../../docs/cards/deep-focus.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FOCUS CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | poimandres (dark), min-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | FOCUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | One soft light ray behind the chat, swaying very slowly. | `overlays/ray.html` |
| While-working scene | — | — |
| Idle scene | After 60 seconds idle the window dims a little. Any input brings it back. The headlamp ghost drifts in the deep; a jellyfish glows by. | `overlays/dim.html`, `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ray`: One soft light ray behind the chat, swaying very slowly. | always on |
| `dim`: After 60 seconds idle the window dims a little. Any input brings it back. | after 60 s idle |
| `scene`: The headlamp ghost drifts in the deep; a jellyfish glows by. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `deep-focus`.
- **From a zip:** Settings → Display → Install theme → upload `deep-focus.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
