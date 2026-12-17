# 🗻 Fuji

Cherry blossom pink over a still lake that holds the cone. Light mode is blossom-white paper with deep sakura.

![Fuji: dark and light colors, chat, art and idle scene](../../../docs/cards/fuji.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FUJI CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Victor Mono | `styles/fonts/` |
| Bot name | FUJI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Fuji's faint snow-capped cone rests in the bottom-right corner behind a small cluster of cherry blossoms, and one pale petal-pink spark softly shows above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a spring morning at a rural lake; Fuji's snow-capped cone with its notched crater rim stands over green hills and is mirrored in the still water; cherry trees frame both sides and fill in blossom by blossom; a soft morning glow and a bright rim glow are added on the snow (static); an egret wades at the shore; the ghost climbs the lakeside path in three steps to take a photo. Moving: the ghost (1, three steps then a camera flash), the egret (1, head dip), 5 petals drifting down, 3 small ripple lines, 2 birds. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Fuji's faint snow-capped cone rests in the bottom-right corner behind a small cluster of cherry blossoms, and one pale petal-pink spark softly shows above it; the middle stays empty. | always on |
| `scene`: a spring morning at a rural lake; Fuji's snow-capped cone with its notched crater rim stands over green hills and is mirrored in the still water; cherry trees frame both sides and fill in blossom by blossom; a soft morning glow and a bright rim glow are added on the snow (static); an egret wades at the shore; the ghost climbs the lakeside path in three steps to take a photo. Moving: the ghost (1, three steps then a camera flash), the egret (1, head dip), 5 petals drifting down, 3 small ripple lines, 2 birds. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `fuji`.
- **From a zip:** Settings → Display → Install theme → upload `fuji.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
