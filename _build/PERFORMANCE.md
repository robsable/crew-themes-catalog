# Making themes that are light on the computer

Every new theme or set goes through these six steps. Steps 3 to 5 run on any Linux box; step 6 needs the Mac.

| Step | What | Command (from `_build/`) |
|---|---|---|
| 1 | Design with the rules below | — |
| 2 | Build | `python3 -I gen_packs.py fonts licenses ../themes/<set>` |
| 3 | Rule check | `python3 -I check_overlays.py ../themes/<set>` |
| 3b | Left edge check (nothing hidden under the menu rail) | `uvx --with playwright python -I check_left_edge.py ../themes/<set>` |
| 3c | Bubble padding check (round corners never cut off letters) | `python3 -I check_bubble_padding.py ../themes/<set>` |
| 4 | Power check | `uvx --with playwright python -I measure_overlays.py ../themes/<set>` |
| 5 | Find what costs most (any FAIL) | `uvx --with playwright python -I measure_overlays.py --why ../themes/<set>/<theme>` |
| 6 | Confirm on the Mac | see below |

## What we measured on the Mac (2026-12-02)

One Kiro Crew window, idle 2 minutes, Activity Monitor. Helper is the app's drawing process; WindowServer draws
the Mac's screen.

| Theme | KiroCrew Helper | Renderer | WindowServer | What it shows |
|---|---|---|---|---|
| Kiro (built in, nothing moves) | under 1 | 2.4 | 15.6 | the floor |
| Clear View (a still scene) | under 1 | 2.1 | 20.7 | a scene that does not move costs nothing |
| Dot Test (one small dot changes once a second) | 1.3 | 2.8 | 9.1 | a rare small change costs almost nothing |
| Arctic | 28.8 | 10.2 | 43.1 | |
| Arctic, canvas on a timer, 15 fps | 28.6 | 8.4 | 41.9 | canvas frame rate made no difference |
| Dublin (as first built) | 42.2 | 12.8 | 39.5 | |
| Dublin, idle scene at 15 fps | 23.9 | 10.8 | 32.1 | 15 fps idle scenes: Helper almost halves |
| Dublin, 15 fps and every move on the clock | **21.0** | 9.0 | **22.9** | now the build default |
| Dublin, rain as moving layers (GPU) | 28.6 | 13.4 | 48.1 | worse: do not do this |
| Denver (as first built) | 24.2 | 17.9 | 33.2 | |
| Denver, idle scene at 15 fps | 26.9 | 14.8 | 28.3 | no gain on a light scene, no harm |

What we learned:

- **The cost is how often the screen changes.** A still scene costs nothing, and so does one small dot that
  changes once a second (Dot Test). Smooth motion, even at 15 fps, puts Helper at about 20 to 30. So the
  floor is not in Kiro Crew: it comes from redrawing many times a second.
- **Free-running CSS moves are costly.** Moves on plain page elements ran at the screen's full 120 Hz; putting
  them on the clock cut WindowServer from 32 to 23.
- **15 fps for idle scenes** cut a heavy scene (Dublin) nearly in half and did no harm to a light one.
- **Fewer drops or stars does not help.** The cost is redrawing the picture they are in, not how many move.
- **The hidden-browser test exaggerates.** It said Dublin was nearly 4 times Arctic; on the Mac it was 1.4.

## Rules

What `gen_packs.py` does for you:

- Logos and wordmarks are made still. (Moving logos were half of a theme's power on the Mac.)
- Every overlay and header strip that animates gets the animation clock (`assets/_shared/anim-clock.js`):
  every SMIL and CSS animation steps at most 30 times a second, 15 in idle scenes, and stops when the tab is
  hidden or Reduce motion is on. A page can ask for less with `<html data-anim-fps="10">`.
- The clock drops each one-shot animation (a build-up fade) once it ends, keeping its last frame as plain
  style. A finished fade that is only held still redraws its whole layer whenever anything else moves
  (2026-12-03 idle scenes: Night Train 24% to 18%, Ruby 20% to 3%, Amethyst 26% to 4%).
- Canvas scenes wake on a timer and ask for one frame per draw, not a `requestAnimationFrame` loop (a loop
  that skips frames still makes the app draw at the full refresh rate).

What you have to do:

1. **Keep moving parts out of big pictures.** The browser redraws a whole `<svg>` whenever anything inside it
   moves. Rain, snow or twinkling stars inside one full-screen `<svg>` is a full-screen redraw every step.
   Keep them in a band, or in a smaller `<svg>`. Do not move a whole full-screen layer instead: on the Mac
   that was worse (Dublin C above).
2. **No masks or filters on anything that moves**, or on a layer that has moving things inside it
   (`mask-image`, `filter`, `blur`, `backdrop-filter`, `mix-blend-mode`).
3. **Fade big layers in once, then stop.** Keep the build-up short and the faded full-screen layers few.
4. **Move with `transform` and `opacity` only.** Never animate `filter`, `clip-path`, `background-position`
   or size and position properties on a loop (`check_overlays.py` fails these).
5. **No canvas ports of SVG scenes.** A canvas port of Aurora measured worse on the Mac (Helper 59% against 41%).
6. **Stop when hidden, show one still frame for Reduce motion.** The dashboard sends
   `{type:'theme:state', reducedMotion}` by `postMessage`; set `body.reduced` from it.
7. **A still scene is free.** If a theme does not need motion, a still scene (like Clear View) costs nothing.
8. **No lines across the top bar.** Soft floating things only.
9. **Twinkle with opacity, not size.** The clock steps from the page, so a looping scale redraws each step
   (Ruby's twinkles: about 16% scaling, 3% with opacity only).
10. **Keep the left 120px clear.** Kiro Crew's menu rail covers it, so a ghost, lamp or tree there is never
   seen. Wide backdrops may run under it. `check_left_edge.py` fails anything else; a static `translate`
   on the part moves it out and costs nothing.
11. **Room inside round bubbles.** Kiro Crew clips the reply bubble and gives it no padding, so a
   round corner cuts off letters. `gen_packs.py` `bubble_pad()` adds padding sized to the corner;
   `check_bubble_padding.py` fails a theme without it.

## Reading the power check

`measure_overlays.py` plays each overlay in a hidden browser at a Retina-sized window and adds up the CPU of
every browser process. Idle scenes are measured after they finish building (45 s). It fails an overlay that is
over budget, or that still uses power when the tab is hidden or Reduce motion is on.

| Kind | Budget (% of one core, this test) | For comparison |
|---|---|---|
| Always-on (`continuous`) | 12% | Arctic snow 9% |
| Idle scene | 25% | Arctic snow pile 22% |

Use it to rank themes against each other and to catch mistakes. It has no graphics chip, so it over-counts
drawing, most of all for big moving layers. Hidden and Reduce motion results are exact: anything above 2%
there is a real bug.

`--why` plays the overlay again with one thing turned off at a time (each repeating animation, all SMIL,
then each layer by id) and lists what each one costs. Fix the top line first.

## Confirming on the Mac

The Mac is the real judge. For each new set, check the heaviest two themes from step 4, plus Kiro (the floor)
and Arctic:

1. Use one Kiro Crew window. Close the others.
2. Pick the theme, then leave it idle for 2 minutes, so the idle scene has built up.
3. In Activity Monitor (CPU tab), read **KiroCrew Helper**, the top **KiroCrew Helper (Renderer)** and
   **WindowServer**.
4. A theme should be no more than about Dublin's tuned numbers above (Helper 21, Renderer 9, WindowServer 23).

Write the readings in the pull request.
