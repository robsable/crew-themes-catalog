# ♋ Cancer

Pearl and moonlit teal on deep sea navy, a beach at dusk. Light mode is soft pearl sand.

![Cancer: dark and light colors, chat, art and idle scene](../../../docs/cards/cancer.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CANCER CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | CANCER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint Cancer constellation (a small upside-down Y) hangs low on the right over a pearly scallop shell at the bottom edge; one tiny star twinkles now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | at dusk the Cancer constellation draws its small upside-down Y once in the teal sky, then holds still; a pearly moon rises and lays a path of light on the sea; foam lines the shore; a sandcastle rises tower by tower and gets a teal flag; a coral crab pats it with a tiny spade beside a bucket, shells and starfish; the ghost floats in wearing a scallop-shell hat. Moving: the crab pats the sand, the flag flutters, one foam line slides in. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint Cancer constellation (a small upside-down Y) hangs low on the right over a pearly scallop shell at the bottom edge; one tiny star twinkles now and then; the middle stays empty. | always on |
| `scene`: at dusk the Cancer constellation draws its small upside-down Y once in the teal sky, then holds still; a pearly moon rises and lays a path of light on the sea; foam lines the shore; a sandcastle rises tower by tower and gets a teal flag; a coral crab pats it with a tiny spade beside a bucket, shells and starfish; the ghost floats in wearing a scallop-shell hat. Moving: the crab pats the sand, the flag flutters, one foam line slides in. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cancer`.
- **From a zip:** Settings → Display → Install theme → upload `cancer.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
