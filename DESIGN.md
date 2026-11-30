---
name: Vedant Jannu — Portfolio
description: A keyboard-first developer console that prints verified portfolio work.
world: cli-session
colors:
  ink: "#08090b"
  surface: "#0e1014"
  surface-raised: "#14171d"
  surface-high: "#1b1f27"
  text: "#f5f3ee"
  text-secondary: "#b8bfc9"
  text-muted: "#8d96a4"
  accent: "#ff9f1c"
  accent-hot: "#ffb84d"
  accent-green: "#5fd08a"
  accent-cyan: "#42d7d0"
  accent-purple: "#b18cff"
  signal: "#6e9cff"
  danger: "#ff5f56"
  success: "#5fd08a"
  line: "rgba(255, 159, 28, 0.16)"
  line-strong: "rgba(255, 159, 28, 0.42)"
  accent-soft: "rgba(255, 159, 28, 0.13)"
  signal-soft: "rgba(110, 156, 255, 0.14)"
  on-accent: "#08090b"
typography:
  display:
    fontFamily: "Geist, Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 7vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.055em"
  body:
    fontFamily: "Instrument Sans, Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  command:
    fontFamily: "JetBrains Mono, IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "JetBrains Mono, IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.1em"
rounded:
  sm: "8px"
  md: "12px"
  panel: "18px"
spacing:
  xs: "0.35rem"
  sm: "0.65rem"
  md: "1rem"
  lg: "1.5rem"
  section: "clamp(4.5rem, 9vw, 8rem)"
components:
  command-rail:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.75rem"
  console-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.command}"
    rounded: "{rounded.panel}"
    padding: "clamp(1rem, 2.5vw, 1.75rem)"
  inspector-panel:
    backgroundColor: "linear-gradient(160deg, {colors.surface-raised}, {colors.surface})"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body}"
    rounded: "{rounded.panel}"
    padding: "clamp(1rem, 2vw, 1.5rem)"
  command-chip:
    backgroundColor: "{colors.surface-high}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.45rem 0.7rem"
  command-chip-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.45rem 0.7rem"
  boot-screen:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.command}"
    rounded: "{rounded.panel}"
    padding: "1.25rem"
  hero-sequence:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.command}"
    rounded: "{rounded.panel}"
    padding: "1.25rem"
  command-palette:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.command}"
    rounded: "{rounded.panel}"
    padding: "0.5rem"
---

# Design System: Vedant Jannu — Portfolio

## Overview

**Creative North Star: "The Working Console"**

This portfolio opens as a real developer console, not a card gallery or decorated hero. A first-visit boot screen initializes the session once, then an `npx vedant-jannu` install animation types the command, prints progress, reveals an ASCII identity banner, and offers a copy action. Underneath is a three-part workbench: a command rail on the left, a live console in the center, and a context inspector on the right. Typed commands, Tab completion, history, clickable chips, and Cmd/Ctrl+K palette actions print real projects, skills, experience, services, and contact routes. The `open <command>` action jumps to the matching proof below.

The visual language is a restrained modern developer tool with dark-first surfaces and a real light-mode mapping: hairline borders, precise mono labels, one active execution accent, blue references, and large quiet Geist identity type. Amber is the default execution color; green, cyan, and purple are switchable accents from the theme command and palette. Deep tonal layering, glass panels, soft shadows, a faint light/noise field, and a cursor-reactive spotlight create depth without neon matrix costuming. It borrows the clarity of Vercel/Linear and the keyboard-first feel of Warp/Raycast without copying their layouts.

**Key Characteristics:**
- Keyboard-first command surface with history, aliases, Tab completion, chips, palette, and printed state
- Developer-tool typography: Geist for identity, Instrument Sans for prose, JetBrains Mono for commands
- Active accent means executable; blue means reference; red means failure; green means success
- Light/dark mode and accent switching share one persisted token system
- Featured project proof and a contact path inside the first viewport
- npm-style package cards, dependency-tree skills, git-log history, and a staged CLI contact form
- Finite boot, typing, reveal, and confetti motion; no fake availability or placeholder-as-shipped claims

## Colors

### Primary
- **Accent Amber** (#ff9f1c): Default prompt, command names, focus, primary chip, active status. It means "you can act here."
- **Accent Hot** (#ffb84d): Amber hover and selected states only.
- **Switchable Accents** (#5fd08a / #42d7d0 / #b18cff): Green, cyan, and purple replace amber through `data-accent`; derived borders and soft fills use `color-mix` so hierarchy stays identical.

### Secondary
- **Signal Blue** (#6e9cff): Links and quiet system information. It supports navigation, never replaces amber.
- **Success Green** (#5fd08a): Completed actions such as copied email and open `mailto:` drafts.

### Tertiary
- **Danger Red** (#ff5f56): Unknown commands, invalid form state, and explicit gaps. It never becomes decoration.

### Neutral
- **Ink** (#08090b): Dark-mode console ground and text-on-accent; light mode maps it to a warm paper field.
- **Surface / Raised / High** (#0e1014 / #14171d / #1b1f27): Rail, console, inspector, focus fields; light mode uses warm whites and paper tints.
- **Text / Secondary / Muted** (#f5f3ee / #b8bfc9 / #8d96a4): Readable hierarchy on ink; light mode deepens each step for contrast.

### Named Rules
**The Executable Rule.** The active accent is only for things that run, respond, or hold focus. Static labels do not borrow it.

**The Paired Mode Rule.** Light mode keeps the same roles but darkens accent colors and deepens text so amber, blue, red, and green still mean action, reference, failure, and success.

**The Terminal Honesty Rule.** Output prints data that exists. The resume downloads the supplied PDF and the `mailto:` contact handoff is named as such, never implied to be delivered or complete.

## Typography

**Display Font:** Geist with Instrument Sans fallback.  
**Body Font:** Instrument Sans with Geist fallback.  
**Command Font:** JetBrains Mono with IBM Plex Mono fallback.

### Hierarchy
- **Display** (600, `clamp(2.4rem, 7vw, 5.25rem)`, -0.055em): Name and first-viewport identity only.
- **Body** (400, `1rem`, 1.6): Prose and inspector detail.
- **Command** (400, `0.875rem`, 1.7): Log lines and input.
- **Label** (500, `0.75rem`, 0.1em tracking): Command names, statuses, rail labels.

### Named Rules
**The Prompt Rule.** Commands speak in mono. Geist names the workbench; it does not report output.

## Layout

The workbench fills `calc(100svh - 4.5rem)` beneath a sticky top bar. Desktop splits into `minmax(220px, 0.8fr) minmax(0, 1.8fr) minmax(260px, 1fr)`. The console holds output, prompt, and quick actions so the primary path is visible without scrolling. The inspector shows a live summary of the active command.

At `max-width: 1180px`, the inspector moves below the console. At `max-width: 820px`, the rail becomes a horizontal command strip above the console. At `max-width: 520px`, the shell keeps the prompt and quick actions reachable, hides decorative metadata, and tightens output density.

Below the workbench, proof sections use `clamp(4.5rem, 9vw, 8rem)` rhythm and command-style labels. The new proof layout uses two-column package cards and contact panels, with the skills dependency tree and git log collapsing to a single column on smaller screens. README opens as a right-side drawer on desktop and full-width on phones.

## Elevation & Depth

Depth is tonal layering plus soft directional shadows. Panels use 18px radii and full hairline borders. Focus states darken the surface and add an accent ring. Package cards, README drawers, skills panels, git-log panels, and contact panels use restrained glass: translucent surface fills, an 18px blur, and a hairline border. No hard offset slabs.

### Shadow Vocabulary
- **Console shadow** (`0 24px 60px -32px rgba(0, 0, 0, 0.95)`): The frame lifts once, softly.
- **Glass shadow** (`0 24px 60px -36px` derived from the current ink/accent): Proof panels lift without heavy slabs.
- **Focus halo** (`0 0 0 3px` derived from the active accent): Static, interaction-driven only.

### Named Rules
**The Soft Console Rule.** Developer surfaces are layered, never hard-offset blocks.

**The Thin Glass Rule.** Blur and translucency support hierarchy; text contrast is never traded for atmosphere.

## Shapes

Corners are functional: 8px for chips and small controls, 12px for rail rows and inputs, 18px for panels. Borders are full outlines. Recurring geometry is the prompt line, stacked output rows, the rail, and the inspector readout — not gates, cards, or grids.

## Components

### Command Rail
- **Style:** Dark raised rail with mono command list and short descriptions.
- **State:** Hover or focus shows an amber-tinted background and a 2px shift.
- **Behavior:** Every row runs the same command as typed input.

### Console Output
- **Style:** Numbered log lines with `white-space: pre-wrap` and `overflow-wrap: anywhere`.
- **State:** Prompt, accent, muted, success, danger, and link line roles are distinct by color and weight.
- **Behavior:** New output appends, scrolls to bottom, and is announced politely.

### Command Input
- **Style:** `$` sigil, transparent input, amber caret, compact execute button.
- **Focus:** Amber border and halo; global focus ring remains 2px amber with 3px offset.
- **History:** ↑/↓ cycles entered commands; Escape clears the field.

### Quick Actions
- **Style:** Full-border chips in the console footer; primary chip uses amber background and ink text.
- **Behavior:** Chips run commands and can open the related section.

### Boot Screen
- **Style:** Full-ink overlay with a centered console panel, mono init lines, skip control, and a thin progress track.
- **Behavior:** Appears once per browser session, applies the stored accent, advances through boot lines, and exits with a short non-fading transition.

### Hero Sequence
- **Style:** Console-native install transcript with typed command, blinking cursor, progress track, resolved lines, ASCII name banner, and copy action.
- **Behavior:** Reveals in stages at realistic typing speed; reduced motion jumps to the complete state; copy uses the clipboard API.

### Command Palette
- **Style:** Centered Raycast-like dialog over a blurred ink wash with search, grouped actions, selected row, and keyboard footer.
- **Behavior:** Cmd/Ctrl+K toggles; Arrow keys and Enter navigate; actions jump to sections/projects, switch accent, copy email, open links, or download the resume.

### Theme Command
- **Style:** Uses the active accent only; no separate color wheel or decorative theme card.
- **Behavior:** `theme` cycles accents, `theme <color>` selects one, and choices persist in local storage.

### Easter Egg
- **Style:** Small confetti pieces in accent, signal, success, and danger colors.
- **Behavior:** `sudo hire-me` triggers one bounded burst; reduced-motion users get the text joke without animation.

### Inspector
- **Style:** Gradient panel with current command label, one-line proof, and two or three metadata rows.
- **Behavior:** Updates when a command runs; never invents data.

### Status Bar
- **Style:** Mono metadata strip with location, mode, and real external links.
- **Behavior:** Links remain normal anchors; external links open in a new tab with safe rel attributes.

### Proof Sections
- **Style:** Lightly sectioned content with command labels and real data.
- **Behavior:** `open <command>` scrolls with reduced-motion-aware behavior.

### Package Cards
- **Style:** Glass npm-package cards with version badge, install command, tech tags, status context, pointer-follow glow, and bounded 3D tilt.
- **Behavior:** Hover/focus reveals a quiet preview; README opens a right-side glass drawer with problem, stack, features, install, and real links.

### Skills Dependency Tree
- **Style:** Syntax-highlighted `package.json` block beside grouped dependency nodes.
- **Behavior:** Hover/focus highlights related code and nodes; click pins a dependency path.

### Git Log Timeline
- **Style:** Terminal log with graph rail, short hashes, branch chips, and commit-style role metadata.
- **Behavior:** Entries print verified experience and education facts; the final line marks current work without claiming a future outcome.

### CLI Contact Form
- **Style:** Staged glass prompt with mono labels, validating fields, review summary, and honest status copy.
- **Behavior:** Name → email → message → review → `mailto:` draft; it never claims delivery without a backend.

### Ambient Polish
- **Style:** Faint responsive light field, cursor-reactive spotlight, subtle noise, cursor glow, scroll progress, and scroll reveals.
- **Behavior:** Atmosphere stays behind content; reduced-motion users get static surfaces and no cursor trail.

### Theme Toggle
- **Style:** Compact top-bar control using the same mono label vocabulary as the palette.
- **Behavior:** Toggles persisted light/dark mode and mirrors the palette actions.

## Do's and Don'ts

### Do:
- **Do** keep the command parser honest: every listed command must print real data or a real gap.
- **Do** keep `projects`, `contact`, `help`, and `open` inside the first viewport.
- **Do** preserve keyboard access, command history, focus rings, and reduced-motion behavior.
- **Do** keep functional text at least `0.75rem` and body copy at least `0.875rem`.
- **Do** keep ambient effects, glass panels, and reveal motion subordinate to readable proof.
- **Do** describe contact as a `mailto:` draft handoff, not a delivered message.
- **Do** use SVG icons for actions and external links.

### Don't:
- **Don't** return to a game world, driveable terminal, or template portfolio grid.
- **Don't** use phosphor green, matrix rain, or generic hacker-costume styling.
- **Don't** add testimonials, invented metrics, fake availability, or fake links.
- **Don't** hide the prompt or primary action below the fold on phones.
- **Don't** describe a resume download or `mailto:` draft as a delivered conversation.
- **Don't** let light mode wash out accents, borders, or functional text.
