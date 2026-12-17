# 🌊 High Tide

Deep sea and bright surf. When you step away, the tide comes in.

![High Tide: dark and light colors, chat, art and idle scene](../../../docs/cards/high-tide.png)

`🎞️ Always-on scene` `💤 Idle scene` `✨ Header strip`

| | |
|---|---|
| Level | 2 |
| Bot name | TIDE CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | material-theme-ocean (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + Fira Mono | `styles/fonts/` |
| Bot name | TIDE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few fish drifting slowly behind the chat. Clickable crab mascot in the bottom-right corner: click to make it scuttle, double-click to hide it. | `overlays/fish.html`, `overlays/crab.html` |
| While-working scene | — | — |
| Idle scene | After 60 seconds idle the window dims and the tide comes in: water rises up the screen in rolling waves and a small sailboat bobs across it. The everyday fish fade out and colorful sea life swims below the waterline: reef fish, dolphins, sharks, seahorses, jellyfish and turtles. Any input clears it. | `overlays/tide.html` |
| Header strip | Animated strip along the bottom of the header | `topbar/` |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `fish`: A few fish drifting slowly behind the chat. | always on |
| `tide`: After 60 seconds idle the window dims and the tide comes in: water rises up the screen in rolling waves and a small sailboat bobs across it. The everyday fish fade out and colorful sea life swims below the waterline: reef fish, dolphins, sharks, seahorses, jellyfish and turtles. Any input clears it. | after 60 s idle |
| `crab`: Clickable crab mascot in the bottom-right corner: click to make it scuttle, double-click to hide it. | always on |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `high-tide`.
- **From a zip:** Settings → Display → Install theme → upload `high-tide.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
