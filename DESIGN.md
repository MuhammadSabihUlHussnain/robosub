---
name: Southern Miss Robotics - AUV
description: The Test Tank. Instruments in a night pool for a student-built autonomous underwater vehicle.
colors:
  abyss-navy: "#04101b"
  night-pool-navy: "#061827"
  panel-navy: "#0b2239"
  panel-navy-high: "#0d2b45"
  drafting-slate: "#2b3f54"
  signal-aqua: "#00d4ff"
  signal-aqua-bright: "#8df0ff"
  signal-aqua-deep: "#23c4d9"
  deep-lamp-blue: "#367cff"
  lane-rope-gold: "#ffc72c"
  lane-rope-gold-bright: "#ffd456"
  ice-white: "#f5fbff"
  mist: "#b8c9d7"
  depth-grey: "#7f97ab"
  on-signal-ink: "#00131f"
  plate-white: "#ffffff"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.55rem + 4.7vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  display-compact:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 0.9rem + 3vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.35rem + 2.7vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  panel-title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 1.6vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.12rem + 0.55vw, 1.6rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 0.98rem + 0.35vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.08em"
    fontFeature: "tnum"
  button:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1
  nav-compact:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    letterSpacing: "0.04em"
  code:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: "6px"
  md: "12px"
  lg: "18px"
  pill: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.5rem"
  "6": "2rem"
  "7": "3rem"
  "8": "4.5rem"
  "9": "7rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-aqua}"
    textColor: "{colors.on-signal-ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.25rem"
    height: "2.875rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ice-white}"
    rounded: "{rounded.pill}"
    padding: "0 1.25rem"
    height: "2.875rem"
  button-sponsor:
    backgroundColor: "{colors.lane-rope-gold}"
    textColor: "{colors.on-signal-ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.25rem"
    height: "2.875rem"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "2.25rem"
  chip-active:
    backgroundColor: "{colors.signal-aqua}"
    textColor: "{colors.on-signal-ink}"
    rounded: "{rounded.pill}"
  panel:
    backgroundColor: "{colors.panel-navy}"
    textColor: "{colors.ice-white}"
    rounded: "{rounded.lg}"
    padding: "2rem"
  nav-link:
    textColor: "{colors.mist}"
    typography: "{typography.label}"
    height: "2.75rem"
  nav-link-active:
    textColor: "{colors.signal-aqua}"
  logo-plate:
    backgroundColor: "{colors.plate-white}"
    rounded: "{rounded.md}"
    padding: "1rem 1.5rem"
  cad-stage:
    backgroundColor: "{colors.drafting-slate}"
    rounded: "{rounded.md}"
---

# Design System: Southern Miss Robotics - AUV

## Overview

**Creative North Star: "The Test Tank"**

The site reads like the instruments around a test tank at night: navy water, one aqua signal, thin hairlines, tick-ruled tracks and small tabular readouts that measure something real. The team's own photos, CAD renders and pool footage are the content; the interface frames them the way a lab frames an experiment, precisely and without decoration.

Controls feel like engineering gear: thin strokes, exact alignment, a clear pressed state and nothing that glows unless it is live. Each page owns one authored interaction (a scrubber that rewinds the build, a turntable that turns the robot, credits that roll for sponsors) and everything else stays still and readable. The palette is fixed by the team and never grows.

The live reference is `design-system.html`; the source of truth is `CSS/tokens.css`, `CSS/base.css`, `CSS/components.css` and `js/ds/`.

**Key Characteristics:**
- One aqua signal on navy water; gold only for sponsors and lane ropes.
- Hairlines, ticks, crop marks and readouts instead of shadows and badges.
- Real photos in measured frames; CAD on a drafting grid.
- One signature interaction per page; reduced motion always gets a still.

## Colors

A fixed, cold palette: layered navies for every surface, one aqua signal, one gold that belongs to sponsors.

### Primary
- **Signal Aqua** (#00d4ff): live state, the one primary action in view, the active page in the nav, focus rings, filled range tracks, live readout values. Not for dates, brand text or static labels. Its gradient partner Signal Aqua Bright (#8df0ff) only appears inside the primary button and the email channel panel.

### Secondary
- **Deep Lamp Blue** (#367cff): secondary light in the page background glow and lanyard-like accents. Never a button colour.

### Tertiary
- **Lane Rope Gold** (#ffc72c): the sponsor accent. The sponsor primary button and lane-rope beads; nowhere else. Its hover state is Lane Rope Gold Bright (#ffd456).

### Neutral
- **Abyss Navy** (#04101b): the deepest layer: video wells, the footer, dark logo plates, the turntable stage.
- **Night Pool Navy** (#061827): the page ground at the top; the page background fades from it to Abyss Navy toward the bottom, like deeper water.
- **Panel Navy** (#0b2239) and **Panel Navy High** (#0d2b45): raised panels and cards.
- **Drafting Slate** (#2b3f54): only behind CAD renders, always with the drafting grid.
- **Ice White** (#f5fbff): headings and primary text.
- **Mist** (#b8c9d7): paragraphs, captions, inactive nav.
- **Depth Grey** (#7f97ab): readout labels only (about 6:1 on Night Pool Navy).
- **Plate White** (#ffffff): logo plates and the header seal disc.

### Named Rules
**The One Signal Rule.** Aqua marks what is live or what to press. If two aqua things compete in one view, one of them is wrong.

**The Gold Belongs to Sponsors Rule.** Gold appears on the Sponsors page and on lane ropes, nowhere else.

**The Fixed Palette Rule.** The team chose these colours. Washes and scrims are rgba versions of existing tokens; no new hues.

## Typography

**Display Font:** Inter (self-hosted variable font, weights 400 to 800, with system-ui fallback)
**Body Font:** Inter

**Character:** One workhorse grotesque set two ways: heavy and tight for statements, open and calm for reading. Measurements switch on tabular figures.

### Hierarchy
- **Display** (800, clamp 2.75rem to 5.5rem, 1.02): one per page, the h1.
- **Display compact** (800, clamp 2.25rem to 3.5rem, 1.02): a long h1 beside or over a stage (Home, RoboSub).
- **Headline** (800, clamp 2rem to 3.75rem, 1.05): section headings.
- **Panel title** (800, clamp 2rem to 2.75rem, 1.05): a heading inside a pinned action panel over a photo.
- **Title** (700, clamp 1.25rem to 1.6rem, 1.2): sub-sections, stop titles, sponsor names.
- **Lede** (400, clamp 1.05rem to 1.25rem, 1.55): the paragraph under a heading, 65ch max.
- **Body** (400, 1rem, 1.6): running text, 65ch max.
- **Label / readout** (600, 0.75rem, 0.08em tracking, uppercase, tabular figures): measurements only: phase indexes, time codes, dates, counts, nav labels.
- **Code** (system monospace, 0.8125rem): token names and code samples on the style guide only.
- **Button** (700, 0.95rem): button labels.
- **Nav compact** (700, 0.6875rem, uppercase): the primary nav on phones, so it fits one row from 375px.

### Named Rules
**The Readout Is a Measurement Rule.** Small uppercase type carries a number or a state. It never sits above a heading as a label.

## Layout

Content sits in a 1240px container with fluid gutters (1rem to 2.5rem). Sections are separated by a fluid section gap (4rem to 8rem); groups inside a section use the 4px-based spacing scale, tight within a group and generous between groups, with more space above a heading than below it. Body text never runs past 65 characters.

Pages are built mobile-first and checked at 390, 768 and 1440 pixels wide. The header stacks brand above nav below 860px and keeps the nav on one row down to 375px. Wide compositions (stage plus side columns) collapse to a single column at 860px; side decorations that duplicate content (portrait columns) disappear there.

## Elevation & Depth

Depth comes from tonal layers (Abyss, Night Pool, Panel navies) and 1px hairlines, not from shadows. Shadows exist only for parts that genuinely float above a photo or stage, and they are neutral black, never coloured.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 18px 48px rgba(0, 0, 0, 0.4)`): the big video play button and floating panels over photos.
- **Lift** (`box-shadow: 0 10px 28px rgba(0, 0, 0, 0.32)`): a pressed-ready button on hover.

### Named Rules
**The No Decorative Glow Rule.** Coloured light is reserved for live signal: a focus ring, an active track. A glow that marks nothing is removed.

## Shapes

Gently curved frames (12px) for photos and video, softer panels (18px), and fully round controls (pills and circular icon buttons). Photos carry four crop marks just inside their edge, drawn in aqua hairline, as if registered for measurement. CAD renders always sit on a 28px drafting grid. Lines are 1px everywhere.

## Components

### Buttons
- **Shape:** fully round pills (999px), 2.875rem tall, 1.25rem side padding; small variant 2.25rem.
- **Primary:** Signal Aqua to Signal Aqua Bright gradient with On-Signal Ink text. One per view.
- **Secondary:** transparent with an aqua hairline border and Ice White text; hover adds an aqua wash.
- **Sponsor:** Lane Rope Gold with On-Signal Ink text, only on the Sponsors page.
- **Ghost:** aqua text link with an arrow for inline next steps.
- **Hover / Focus / Active:** lift by 1px with a neutral Lift shadow; 2px aqua focus ring offset 3px; press returns to rest in 120ms.

### Chips and segmented control
- **Chip:** hairline pill in Mist; pressed state is aqua text, aqua border and aqua wash.
- **Segmented control:** chips inside a hairline track; the selected chip fills Signal Aqua. Used for view dials.

### Readouts
- Tabular uppercase label/value pairs: label in Depth Grey, value in Signal Aqua. A boxed variant sits on photos.

### Cards / Containers
- **Panel:** Panel Navy, 1px hairline, 18px radius, padding 1rem to 2rem. A glass variant (82% Panel Navy with blur) is allowed only over photos where text must stay legible.
- **Frame:** photos and video in a 12px frame with four aqua crop marks.
- **Logo plate:** white plate, 12px radius; dark logos take the Abyss plate.

### Navigation
- Uppercase 0.8125rem labels in Mist, 2.75rem touch height. Hover brightens to Ice White and starts a short aqua bar; the current page is aqua with a full 2px aqua bar beneath. The header is sticky and blurred; over a full-bleed stage it starts clear and fills once the page scrolls.

### Scrubber (signature)
- A native range input on a tick ruler with labelled stops. The aqua-filled track shows progress; the thumb is a 22px aqua disc. Keyboard and screen readers work natively.

### Video player (signature)
- A framed video well with a large aqua play button, then a control bar (play, seek range, time readout, mute, full screen) on a dark fade. The file loads only on first play.

### Copy button
- Swaps its label to a check and "Copied" for about two seconds and announces it politely to screen readers.

### Callout, spec list, log
- **Callout:** a label on an aqua leader line with a dot, pointing at part of a drawing.
- **Spec list:** two-column definition list with hairline rows; readout labels on the left.
- **Log:** dated entries with an aqua tabular date, a title and one paragraph.

## Do's and Don'ts

### Do:
- **Do** let real photos, renders and footage carry every claim; never invent specs, results or dates.
- **Do** keep Signal Aqua (#00d4ff) for live state and the one primary action in view.
- **Do** put photos in measured frames (12px, crop marks) and CAD on the drafting grid.
- **Do** give every moving element a pause control and a still for reduced motion.
- **Do** keep body text at 65 characters or fewer per line.

### Don't:
- **Don't** add hues; washes are rgba versions of existing tokens.
- **Don't** use Lane Rope Gold (#ffc72c) outside sponsors and lane ropes.
- **Don't** put small uppercase labels above headings.
- **Don't** use coloured or decorative glows and shadows.
- **Don't** load multi-megabyte originals on a page; use the copies in `assets/images/web/`.
