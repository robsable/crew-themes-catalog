# 💧 Morning Dew

Dewdrop aqua on dark dawn moss, with a ladybird red. Light mode is a pale-mint early morning.

![Morning Dew: dark and light colors, chat, art and idle scene](../../../docs/cards/morning-dew.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MORNING DEW CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Red Hat Mono | `styles/fonts/` |
| Bot name | MORNING DEW CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Grass level at dawn: in the bottom-right corner a few tall grass blades hold three dewdrops whose glints twinkle slowly, two short blades with one drop stand at the bottom left, and a faint peach dawn glow sits in the top-right corner; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Dawn glows in the corner; dewdrops form one at a time along the big leaf until seven sit there catching the light; a ladybird walks up the leaf's middle vein; one drop slowly rolls down and joins another. Moving: 1 ladybird, 1 rolling drop, 3 glints; the drops appear once and hold. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Grass level at dawn: in the bottom-right corner a few tall grass blades hold three dewdrops whose glints twinkle slowly, two short blades with one drop stand at the bottom left, and a faint peach dawn glow sits in the top-right corner; the middle stays empty. | always on |
| `scene`: Dawn glows in the corner; dewdrops form one at a time along the big leaf until seven sit there catching the light; a ladybird walks up the leaf's middle vein; one drop slowly rolls down and joins another. Moving: 1 ladybird, 1 rolling drop, 3 glints; the drops appear once and hold. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `morning-dew`.
- **From a zip:** Settings → Display → Install theme → upload `morning-dew.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
