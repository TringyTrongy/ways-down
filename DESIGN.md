---
name: Ways Down
description: A stepwell you can turn in the sun, and the number of ways to walk down it.
colors:
  water: "#0b4346"
  deep: "#072f32"
  lime: "#e6f48e"
  pale: "#dff0e6"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Rozha, Georgia, serif"
    fontSize: "clamp(1.9rem, 3.05vw, 4.2rem)"
    fontWeight: 400
    lineHeight: 0.95
    fontFeature: "lnum"
  title:
    fontFamily: "Rozha, Georgia, serif"
    fontSize: "clamp(2rem, 3vw, 2.7rem)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Rozha, Georgia, serif"
    fontSize: "1.9rem"
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: "Mukta, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Mukta, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  sm: "2px"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.lime}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: ".1rem 1.2rem 0"
    height: "2.9rem"
  button-hover:
    backgroundColor: "{colors.deep}"
  button-main:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.deep}"
  button-main-hover:
    backgroundColor: "{colors.white}"
---

# Design System: Ways Down

## Overview

**Creative North Star: "The model on the green water"**

A stepwell cut out of the ground like an architect's model, floating on a flat water-green page, with one very large number beside it. The scene is midday heat and someone leaning over the rim: honey stone, hard triangular shadows, people in sari colours. The interface stays plain so that the well and the number carry the page.

**Key Characteristics:**

- One dark green ground, pale text, one yellow-green accent.
- The number is the largest thing in the type.
- Depth comes from the rendered sun, not from interface shadows.
- Controls are flat, outlined and native where possible.

## Colors

A dark water green with a single bright accent. The page is dark only (`color-scheme: dark`).

### Primary

- **Lime** (`--lime`): the number, section headings, links, button outlines and fills, range accent.

### Neutral

- **Water** (`--water`): page ground and browser theme colour.
- **Deep** (`--deep`): the article band, outline-button hover, text on lime.
- **Pale** (`--pale`): body text and the page title.
- **White**: focus outline and main-button hover only.

### Scene colours

These are WebGL shader inputs in `src/view.js` and `src/app.js`, lit and tone-mapped before display, so they are not interface tokens and have no matching hex.

- **Honey stone**: three close tints (ground, rim, stairs) with per-block grain, joints and a cooler cast with depth.
- **Sari colours**: eight saturated colours, assigned to walkers and their threads in turn.
- **Sunlight**: warm, and warmer early and late in the day.

**The One Accent Rule.** Lime is the only accent in the interface. Sari colours stay inside the well.

## Typography

**Display Font:** Rozha One (self-hosted as `Rozha`, then Georgia, serif)
**Body Font:** Mukta 400 and 600 (self-hosted, then system-ui, sans-serif)

A high-contrast display face for the title, headings and number; a plain, open sans for everything else.

### Hierarchy

- **Display** (Rozha, lime): the count only, on one line with lining figures.
- **Title** (Rozha, pale): the page name.
- **Headline** (Rozha, lime, balanced wrap): article sections.
- **Count caption** (Mukta, `1.35rem`/1.25): the number and the words that follow it.
- **Body** (Mukta): copy and control labels, with `b` at 600.
- **Label** (Mukta 600): buttons.
- **Footer** (Mukta, `.95rem`): the rule and assumptions.

At 820px and below: title `1.7rem`, display `min(7.3vw, 4rem)`, count caption `1.15rem`.

## Layout

- **First view** (`.top`): grid with header above controls on the left (`minmax(24rem, 43%)`) and the well filling the right. Height `max(100svh, 42rem)`.
- **At 820px and below:** one column in the order header, well, controls. The well is full bleed, `min(52svh, 100vw)` high.
- **Article:** a `--deep` band below, each child centred at `40rem` maximum.
- **Measures:** the comparison line is `24rem` maximum, the controls `25rem` on wide screens.

Spacing is set per element in rem; there is no spacing token scale. The comparison and status lines reserve height (`min-height`) so that changing text does not move the controls.

## Elevation & Depth

The interface has no box shadows. Layers are flat tone: `--water`, then `--deep`. All depth is in the canvas, which has a transparent background and draws a shadow-mapped well from the sun's position, with a translucent water plane.

**The Real Sun Rule.** Shadows come from the sun as set by the time control. Do not paint or fake them.

## Shapes

Near-square: `2px` corners on buttons, `2px` solid borders. No cards, pills or dividers. The forms that matter are the well's: square ledges, triangular stair pairs on three walls, pillared galleries on the fourth. The icon (`media/icon.svg`) repeats the triangles.

## Components

### Buttons

Flat and outlined, `2px` lime border, `2.9rem` minimum height, laid in a row with a `.6rem` gap.

- **Default:** transparent with lime text. Hover fills with `--deep`.
- **Main:** one per group, lime with deep text. Hover turns fill and border white.
- **Disabled:** `opacity: .55`, default cursor.
- **Forced colours:** the main button's border is `ButtonText`.

### Range inputs

Native sliders tinted with `accent-color`, full width, `1.9rem` high. Each has its name on the left and, where useful, its current value in bold on the right, mirrored in `aria-valuetext`.

### Links

Lime, underline offset `.18em`.

### Focus

All focusable elements: `3px` solid white outline, `3px` offset.

### The well

The signature canvas. Drag to turn (limited to about 60 degrees each way), tap or click to send one walker; both have keyboard equivalents in the controls. It has a `role="img"` description that follows the water level, and a text fallback if WebGL 2 is unavailable.

### Motion

Walkers trail a coloured thread down the stairs, the water eases to its new level, and ripples stop after 8 seconds without change. With `prefers-reduced-motion`, walkers appear already arrived, the water jumps and there are no ripples.

## Do's and Don'ts

### Do:

- **Do** keep the number and the comparison as real text, with changes announced to screen readers.
- **Do** keep lime for the number, headings, links and controls.
- **Do** give every pointer action on the well a keyboard route.
- **Do** honour reduced motion for any new movement.
- **Do** state the counting rule and what is not real next to the claim.

### Don't:

- **Don't** add box shadows or gradients to the interface.
- **Don't** use sari colours on controls or type.
- **Don't** set the number in the body face or let it wrap.
- **Don't** load fonts from a third party; the two faces ship with the site.
