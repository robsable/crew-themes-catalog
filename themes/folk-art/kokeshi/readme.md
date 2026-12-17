# 🎎 Kokeshi

Persimmon and lathe-ring red on a warm sumi brown. Light mode is soft turned-wood cream with deep red.

![Kokeshi: dark and light colors, chat, art and idle scene](../../../docs/cards/kokeshi.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KOKESHI CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Victor Mono | `styles/fonts/` |
| Bot name | KOKESHI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint kokeshi stand in the bottom-right corner on a soft bench line; now and then the little one gives a small nod and a tiny persimmon sparkle twinkles; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a woodturner's workshop in Tōhoku on a snowy morning; daylight glows through the shoji (static); outside, persimmons hang on a bare branch over white hills and a mejiro hops between them; a small lathe turns a blank and red and green rings appear on it one by one; kokeshi are placed on the dark shelf one at a time, each with painted rings and chrysanthemum or plum flowers; paint cups and brushes wait on the bench; the ghost brings a little pot of red paint. Moving: the ghost (1, float), 1 lathe blank (turning shine), 1 mejiro (hop), 12 dolls (placed one at a time, static steps), 3 sparkles (still). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint kokeshi stand in the bottom-right corner on a soft bench line; now and then the little one gives a small nod and a tiny persimmon sparkle twinkles; the middle stays empty. | always on |
| `scene`: a woodturner's workshop in Tōhoku on a snowy morning; daylight glows through the shoji (static); outside, persimmons hang on a bare branch over white hills and a mejiro hops between them; a small lathe turns a blank and red and green rings appear on it one by one; kokeshi are placed on the dark shelf one at a time, each with painted rings and chrysanthemum or plum flowers; paint cups and brushes wait on the bench; the ghost brings a little pot of red paint. Moving: the ghost (1, float), 1 lathe blank (turning shine), 1 mejiro (hop), 12 dolls (placed one at a time, static steps), 3 sparkles (still). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kokeshi`.
- **From a zip:** Settings → Display → Install theme → upload `kokeshi.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
