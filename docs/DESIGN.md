---
version: alpha
name: Lightbulb
description: An editorial learning studio with a living source of light. Calm ocean-blue structure, mist-blue breathing room, orange moments of insight, and precision scientific visuals.
colors:
  primary: "#01598C"
  secondary: "#A9CEE7"
  accent: "#F76926"
  on-primary: "#FFFFFF"
  on-secondary: "#102B3B"
  on-accent: "#102B3B"
  ink: "#102B3B"
  background: "#F2FAFF"
  surface: "#E3EDF2"
  white: "#FFFFFF"
  blue-900: "#01598C"
  blue-700: "#226F9B"
  blue-500: "#5791B3"
  blue-300: "#A9CEE7"
  blue-100: "#E3EDF2"
  blue-50: "#F2FAFF"
  primary-hover: "#226F9B"
  primary-pressed: "#00456E"
  accent-hover: "#F77D45"
  accent-pressed: "#F76926"
  light:
    surface: "#F2FAFF"
    surface-raised: "#FFFFFF"
    surface-muted: "#E3EDF2"
    on-surface: "#102B3B"
    on-surface-muted: "#466579"
    border: "#C3D8E4"
    control-border: "#66879B"
    focus: "#01598C"
    link: "#01598C"
    success: "#176744"
    success-surface: "#E6F4EC"
    warning: "#795000"
    warning-surface: "#FFF1D5"
    danger: "#A92A35"
    danger-surface: "#FDECEF"
    info: "#01598C"
    info-surface: "#E3EDF2"
  dark:
    surface: "#0C1E2B"
    surface-raised: "#142E3E"
    surface-muted: "#1D3B4D"
    on-surface: "#E9F4FA"
    on-surface-muted: "#A9CEE7"
    border: "#34566A"
    control-border: "#7497AC"
    focus: "#A9CEE7"
    link: "#A9CEE7"
    success: "#9DE0B8"
    success-surface: "#193C32"
    warning: "#FFD38A"
    warning-surface: "#48341D"
    danger: "#FFB6BD"
    danger-surface: "#492A34"
    info: "#A9CEE7"
    info-surface: "#1D3B4D"
  orb-core: "#FFF4D9"
  orb-mid: "#FFB077"
  orb-edge: "#F76926"
typography:
  display:
    fontFamily: Manrope
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  headline-lg:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  headline-md:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  headline-sm:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  title:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: 650
    lineHeight: 1.35
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  caption:
    fontFamily: Source Sans 3
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
  code:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
  sm:
    display:
      fontFamily: Manrope
      fontSize: 40px
      fontWeight: 700
      lineHeight: 1.1
      letterSpacing: "-0.03em"
    headline-lg:
      fontFamily: Manrope
      fontSize: 32px
      fontWeight: 700
      lineHeight: 1.2
      letterSpacing: "-0.025em"
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  5xl: 128px
  control: 44px
  content-max: 1200px
  sm:
    columns: 4
    margin: 16px
    gutter: 16px
  md:
    columns: 8
    margin: 24px
    gutter: 24px
  lg:
    columns: 12
    margin: 32px
    gutter: 24px
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
motion:
  feedback:
    duration: 120ms
    timingFunction: ease-out
  standard:
    duration: 180ms
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  panel:
    duration: 240ms
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  reveal:
    duration: 320ms
    timingFunction: ease-out
  orb-state:
    duration: 280ms
    timingFunction: ease-in-out
  orb-idle:
    duration: 4200ms
    timingFunction: ease-in-out
  aha:
    duration: 650ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    height: "{spacing.control}"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    height: "{spacing.control}"
  button-secondary:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    height: "{spacing.control}"
  input:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "12px"
    height: "{spacing.control}"
  card:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  canvas:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  dialog:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
---

# LIGHTBULB — DESIGN

**Revision:** 0.2 · 2026-12-13  
**Status:** Design direction and implementation rules selected under delegated design authority; visual assets, rendered prototypes and code not yet implemented or validated.  
**Product context:** [IDEA.md](./IDEA.md)

This is the canonical design reference. It follows Google's alpha DESIGN.md structure. Use the token values and the application rules together. Do not mistake a specified component for a shipped feature. Product scope is governed by the idea and subsequent product specifications.

## Overview

**Design concept: The Light Studio.** An editorial scientific notebook meets a modern, voice-led learning studio. A quiet environment makes room for an orange living lightbulb and a canvas where ideas become tangible.

**Name:** Lightbulb. **Tagline:** Make it click. **Positioning:** A debugger for human understanding.

Lightbulb is for students who want difficult ideas to make sense. It should feel calm, curious, technically precise, approachable, and grown-up. Not a cartoon tutoring app, a corporate admin dashboard, a generic AI chat clone, or a neon sci-fi interface.

The visual hierarchy follows three priorities: the learner's question, the experiment that helps answer it, and the tutor's guidance. When the experiment is active, the canvas takes priority over the avatar and chat. A single signature visual device — orange light against deep ocean blue — carries the brand rather than a collection of competing motifs.

Across web, mobile, pitch and social graphics, maintain the same color roles, typographic character, diagram language and identity. Adapt layout to the medium, not the other way around. Use genuine demonstrations, scientific illustrations and product screenshots instead of invented testimonials or decorative stock imagery.

The user-selected Instagram palette (Paceform example, @pierredelcourr) is our color reference, not a layout or asset to copy. The supplied site-design and Fibonacci-palette videos were studied visually earlier; audio was not independently transcribed. Their principles inspired the functional color scale and design rhythm, not compulsory mathematical rules.

## Colors

### Core palette — preserved exactly

| Role | Name | HEX | Purpose |
| --- | --- | --- | --- |
| Primary | Ocean Blue | #01598C | Structure, focus, navigation, default primary action |
| Secondary | Mist Blue | #A9CEE7 | Quiet supporting surfaces, selected backgrounds, diagrams |
| Accent | Vivid Orange | #F76926 | Living lightbulb, a singular focal learning action, insight |
| Supporting ink | Deep Ink | #102B3B | Readable text on light surfaces and orange |
| Background | Studio White | #F2FAFF | Main light canvas and breathing room |

Blue defines the environment; orange defines the light. The earlier Electric Amber #FFBF00 proposal is superseded. Never introduce purple or generic blue-to-purple gradients as decoration. Orange is not a universal warning color.

Default to ocean blue for functional primary buttons. Use orange only for the main learning invitation on landing, a pivotal experiment action if justified, and the bulb itself. Never put multiple orange CTAs side by side. Text on orange is deep ink. On dark theme, the default primary action can use mist blue with deep ink for adequate differentiation from the surrounding surface.

### Supporting scale

| Shade | HEX | Use |
| --- | --- | --- |
| 900 | #01598C | Main brand surface and action |
| 700 | #226F9B | Blue hover |
| 500 | #5791B3 | Illustrative marks; no normal-sized ink text on this shade |
| 300 | #A9CEE7 | Supporting surfaces |
| 100 | #E3EDF2 | Muted panel |
| 50 | #F2FAFF | Main background |

The six-shade scale is retained from v0.1; numbers are local labels, not a standard Tailwind palette. Fibonacci HSV exploration used 55% saturation, 89% value, 5% background saturation and a 144-degree hue offset; earlier illustrative swatches #66B5E3, #0F5E8C, #F2FAFF and #E36683 are exploratory only. The pink accent is rejected in favor of the selected orange. No claim of mathematically uniform shade spacing is made.

Use 60–30–10 (light / blue / orange) as a rough marketing composition heuristic, not a pixel-count rule. A working classroom can be predominantly white or dark ink with only one orange focal point.

### Theme roles and semantics

Light theme is the default. Dark theme is a documented alternative, not a requirement to implement before the core experience. Use grouped light/dark semantic surface and text tokens, not CSS inversion. Follow system preference with an explicit persistent user override when both modes exist. Keep the orange orb stable across themes; adjust halo opacity rather than changing its brand hue.

Use success green only for demonstrated outcomes, warning ochre for caution, danger red for errors, and info blue for explanatory notices. Pair each with text and an icon. On knowledge maps use labels and shapes as well as color. Do not encode correctness using red/green alone.

Decorative borders are not functional control borders. Use control-border tokens for inputs, graph controls and other essential boundaries. Use a visible 2px focus ring with a 2px gap; choose dark or light focus color according to surface, and use a contrasting separator if needed. Do not remove native focus without replacement.

### Contrast audit

Calculated WCAG sRGB ratios for opaque solid pairs:

| Pair | Ratio | Result |
| --- | ---: | --- |
| White / ocean blue | 7.48:1 | Normal text pass |
| White / blue-700 | 5.50:1 | Normal text pass |
| Ink / orange | 4.89:1 | Normal text pass |
| Ink / orange hover | 5.57:1 | Normal text pass |
| White / orange | 3.00:1 | Normal text fail |
| Ink / blue-500 | 4.27:1 | Normal text fail |
| Ink / studio white | 13.90:1 | Normal text pass |
| Muted text / studio white | 5.85:1 | Normal text pass |
| Muted text / light muted surface | 5.20:1 | Normal text pass |
| Light control border / white | 3.82:1 | Non-text boundary pass |
| Light control border / studio white | 3.61:1 | Non-text boundary pass |
| Dark on-surface / dark raised | 12.61:1 | Normal text pass |
| Dark muted text / dark raised | 8.50:1 | Normal text pass |
| Dark control border / dark raised | 4.54:1 | Non-text boundary pass |
| Light success / success surface | 6.05:1 | Normal text pass |
| Light warning / warning surface | 6.35:1 | Normal text pass |
| Light danger / danger surface | 6.00:1 | Normal text pass |
| Light info / info surface | 6.29:1 | Normal text pass |

Do not darken orange on press if that makes ink fail contrast; retain orange and use a small positional response instead. The contrast audit is partial, not full WCAG conformance. Validate every actual foreground/background, chart mark, focus state, overlay and theme pairing in implementation. Target WCAG 2.2 AA. Design touch targets at least 44px square as our own stronger usability baseline.

## Typography

Typography is the visual voice; type scale is the hierarchy of text sizes. Use **Manrope** for headlines and identity, **Source Sans 3** for interface and teaching text, and **IBM Plex Mono** only for code, units where alignment matters, numerical readouts and technical identifiers. Use Noto Sans Devanagari or a suitable system fallback for Hindi. For equations, prefer accessible math rendering (e.g. KaTeX with MathML) rather than relying on glyph availability in display fonts.

The combination balances a geometric, confident brand voice with a reading-friendly learning interface. The heading font is not forced onto long explanations. These are selected candidates; verify font licensing and glyph coverage before bundling.

| Role | Desktop size | Weight | Application |
| --- | ---: | ---: | --- |
| Display | 64px | 700 | Marketing hero only; 40px mobile |
| Headline large | 40px | 700 | Major page title; 32px mobile |
| Headline medium | 32px | 650 | Section title |
| Headline small | 24px | 650 | Learning topic |
| Title | 20px | 650 | Panel title |
| Body large | 18px | 400 | Main learning explanations |
| Body | 16px | 400 | Default UI and reading |
| Body small | 14px | 400 | Supporting text |
| Label | 14px | 600 | Buttons and controls |
| Caption | 12px | 500 | Supplemental metadata only |
| Code | 13px | 400 | Code and technical readouts |

Use rem equivalents in CSS to support browser font settings. Aim for 55–75 characters per line in long explanations; never shrink main text to fit a card. Sentence case, restrained bold, left-aligned prose. No uppercase paragraphs or tiny tracked labels as decoration. Use tabular numerals for changing measurements, timers and data tables. Load only required font subsets and weights, prefer WOFF2 and font-display swap; lazy-load mono/Devanagari where appropriate. Test at 200% zoom. Wordmark rules below.

## Layout

Use a consistent 4px micro-grid with an 8px base rhythm: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. This is selected for predictable component sizing; Fibonacci remains an inspiration for composition, not a rule for every margin.

| Viewport | Grid | Outer margin | Gutter |
| --- | ---: | ---: | ---: |
| 320–639px | 4 columns | 16px | 16px |
| 640–1023px | 8 columns | 24px | 24px |
| 1024px and above | 12 columns | 32px | 24px |

Marketing max content width 1200px; reading column about 65ch; classroom may use available width beyond marketing max. Avoid horizontal page scroll at 320px; large graphs may offer an explicitly scrollable or zoomable region. Use safe-area insets for bottom controls.

### Landing page composition

A compact navigation bar (64px desktop, 56px mobile) with symbol/wordmark and one learning CTA. Editorial hero: large, clear statement and a real product visual or labelled concept preview, not six feature badges. Desktop use a roughly 5/7-column copy/demo split; mobile stack copy then visual. Use 96px section rhythm desktop, 48px mobile, with 24–32px internal gaps. Lead with a concrete learning problem and the prediction/experiment/understanding loop. Then demonstrate capability, explain how it works and offer one final action. No fabricated statistics, logos or testimonials. Avoid promotional copy for unimplemented meeting integrations.

### Classroom composition

A distraction-free workspace, not a generic dashboard. Compact header with topic, back/exit, session status. Before a visual opens, the bulb and prompt are central. When an experiment opens, prioritize Living Canvas: desktop main 8–9 columns and guidance 3–4 columns (roughly 70/30); side rail can collapse. Keep tutor visible as a compact orb and text status, not a huge face. Put lesson controls in a stable bottom bar: microphone, text input, optional camera, captions and end session. Never let sticky controls cover content or focused elements. Provide clear pause/interrupt and retry controls.

Mobile: single-column canvas, compact teacher state, collapsible transcript/guidance, persistent reachable controls. Keep actual parameter controls directly accessible. Do not reproduce a desktop side rail at unreadable scale. Use orientation-friendly resizing and preserve a student's experiment state across viewport changes.

### Knowledge DNA composition

One focused concept map with a textual list alternative; reveal evidence and next practice in a detail panel rather than placing many charts around it. Three states — not yet assessed, practicing, demonstrated — should be visible as words and distinct shapes. Do not invent percentages or equate completion with mastery. Landing, classroom and map are design targets, not confirmed route or MVP scope.

## Elevation & Depth

Three levels: base (studio background), raised (white or dark raised surface), floating (menus, popovers, dialogs). Prefer tonal separation, one-pixel borders and whitespace. No shadow on every panel.

Proposed CSS recipes: subtle floating shadow 0 8px 24px rgba(16,43,59,0.10); modal shadow 0 16px 48px rgba(16,43,59,0.16); modal scrim rgba(12,30,43,0.48). Dark floating layers rely on border and tonal distinction as well. Verify actual composited contrast.

The lightbulb is the deliberate exception: a soft local halo gives a sense of light. No glassmorphism or glowing panel borders. Keep graphs and text away from low-contrast glow. Never use ornamental gradients as generic backgrounds.

## Shapes

### Identity construction

Wordmark: lowercase **lightbulb**, Manrope 700, tracking -0.04em, no forced punctuation. The logo direction is a simple lightbulb symbol: a near-circular luminous chamber with a short, slightly tapered screw base, three diagonal or horizontal thread lines and a rounded terminal. Use a 24-unit construction grid: circle center (12,9), radius 7; neck about 7 units wide; base from y16 to y21; terminal to y23. Refine optically at small sizes. This is a geometry brief, not a completed logo asset.

Use symbol plus wordmark horizontally, symbol on its own for favicon/avatar, and a solid monochrome fallback for tiny sizes and print. Default symbol orange on ocean or dark ink for brand treatments, ocean on light where needed; wordmark ocean on light, white on dark. Check mark recognition at 16, 24 and 32px. Reserve clear space at least half the bulb diameter around combined lockup. Never stretch, rotate, outline arbitrarily, or reuse another product's marks.

The reactive avatar is the dimensional/moving relative of this symbol, not the logo itself. Orb diameter to base height approximately 5:2; keep the base visually coherent and attached. Use luminous white-warm center, orange edge, restrained outer glow, cool metallic/mist threads. No eyes, cartoon mouth, human face or stock avatar. The glow is driven by state and actual audio. Use simple flat variants in low-performance mode.

### Component geometry and iconography

8px radius for buttons and inputs, 16px for panels/dialogs, 24px for an intentional hero stage only, 4px for small marks, full rounding only for circular avatar/status or a genuine pill control. No rounded rectangle inside another rounded rectangle unless containment has meaning.

Use Lucide line icons, 20px normal, 16px compact metadata, 24px key controls, consistent 1.75–2px strokes. Always label ambiguous or important actions. Do not mix unrelated icon packs. Illustrations should resemble scientific notebook diagrams: precise lines, minimal fills, readable units and restrained orange annotations.

## Motion & Micro-interaction

Use 120ms feedback, 180ms normal transitions, 240ms panel changes, 320ms restrained entrance, 280ms orb state transition. Prefer opacity/transform for lightweight animation; never animate every element on initial load. Micro-interactions are required where actions have a state change, not decorative movement. No blocking page-transition choreography.

### Living Lightbulb behavior

| State | Behavior | Trigger |
| --- | --- | --- |
| Idle | 4.2s gentle breath; small glow/scale change | Ready, no active speech |
| Listening | Focused glow and subtle waveform; label Listening | Mic active and permitted |
| Thinking | Slow internal shimmer, stable silhouette | Actual pending response/tool |
| Explaining | Audio-amplitude-driven halo, captions | Actual output audio playback |
| Aha | One 650ms warm illumination, no strobe | Validated learning evidence |
| Needs clarification | Reduced intensity, question label | Tutor asks for clarification |
| Muted/disconnected/error | Stable dimmed state and explicit text/action | Real session status |

Use audio analyser RMS/envelope smoothing for a stable reaction; target bounded scale 1.00–1.06 and opacity rather than a large bouncing object. Stop animation when idle/offscreen or when tab hidden where appropriate. Interrupting speech should stop playback and immediately reflect listening/ready state. Don't fake waveform data or show thinking while nothing is running.

Use reduced-motion mode: remove breathing, particle and spatial animations; change static glow/state text, and avoid flashes. Cap visual intensity changes; no rapid bright flashes. Convey all meaningful states without relying on animation.

### Other micro-interactions

Buttons show hover, keyboard focus and pressed feedback (translate at most 1px, no layout shift); no exaggerated spring effects. Controls update the actual simulation immediately when supported. Changing a parameter highlights the affected plotted element briefly; preserve axes and scale unless necessary. When loading, preserve space, show truthful status and allow cancellation where supported. Respect keyboard focus through panel transitions.

Implementation target: smooth on a low-memory laptop and modest phone, avoid unnecessary WebGL, prefer SVG/Canvas/CSS, pause offscreen work and measure actual frame rate. Target 60fps where feasible; provide simpler mode instead of promising measured performance.

## Voice & Content Strategy

Curious, precise, warm, direct. Address students as participants. Prefer concrete action labels and one question at a time. Ask what the learner predicts, demonstrate what happens, and ask them to explain. Separate evidence from hypotheses. Do not claim to read minds, guarantee learning gains or diagnose the person.

Working marketing headline: **Make it click.** Supporting line: "Talk it through. See it happen. Understand why." Session invitation: "What would you like to understand?" Use plain student-facing labels rather than internal feature names where clarity wins. Error example: "Your microphone is unavailable. Try again or type your question." Keep the student's work when recoverable. Use explicit labels for listening, thinking, speaking, disconnected and muted states. Never imply the camera/mic is off if it is on.

English first; Hindi support when available, with natural script and font fallback, not fixed-width containers that truncate translations. Provide text alternative and accessible captions. Avoid filler, fake testimonials, generic AI marketing and excessive celebration.

## Components

Machine-readable recipes above are light-theme defaults. For dark mode substitute the corresponding semantic colors; primary becomes mist blue with ink, secondary uses dark raised surface with mist text, accent stays orange with ink. Test all theme and state combinations. Do not create CSS from raw hex scattered across components.

| Component | Recipe and behavior |
| --- | --- |
| Primary button | Ocean fill, white label, 8px radius, 44px minimum height; hover blue-700, press dark blue. One per decision context. |
| Accent button | Orange fill, ink label, same geometry; lighter orange hover, same orange pressed with 1px response. Reserved for focal learning action. |
| Secondary button | Raised surface, ocean label, functional border; hover muted surface; no competition with primary. |
| Tertiary / icon button | Transparent with text/icon, 44px target; show quiet surface on hover; accessible name and focus ring. |
| Destructive action | Danger semantic treatment, explicit verb, confirm only consequential irreversible actions. |
| Text input | 44px min, persistent label, 12px padding, control border, helper/error text linked to input; placeholder is not label. |
| Card/panel | 16px radius, 24px padding desktop / 16px mobile, subtle border or tone; no shadow unless floating. |
| Dialog/sheet | Clear title, focus trap, Escape where safe, restore focus, preserve work, responsive width; 16px radius desktop. |
| Navigation | Clear active label and indicator; no invisible hover-only interaction. |
| Status / notice | Semantic text and icon; concise action if needed, no color-only status. |
| Orb | SVG/CSS/Canvas visual, actual state-driven voice reaction, visible text fallback. |
| Living Canvas | White/raised experiment surface, labelled axes, units, legend, accessible parameter controls, reset and textual explanation. Orange for active variable/trajectory, blue for reference. Different line styles and markers. |
| Mind Debugger | Question → prediction → experiment → explanation → transfer check. Present one prompt at a time; no opaque score or unverified certainty. |
| Knowledge DNA | Labelled node and edge shapes, state legend, readable detail/evidence, list alternative; no decorative force graph if it impedes comprehension. |
| Transcript | 16–18px readable text, speaker identification, timestamps only when useful; never force scroll while learner is reading earlier text. |
| Session controls | Stable mic, text, captions, optional camera, stop/end. Show actual mic state; permission denial has text fallback. |

All interactive components must define default, hover, focus-visible, active, disabled, pending, error and success where relevant. Disabled is genuinely noninteractive; maintain readable explanation of why. Loading labels communicate action, prevent accidental duplicates and preserve dimensions. Empty states explain what is missing and provide one useful next action. Errors identify what happened, preserve inputs and give a recovery path. Success should describe the actual outcome. Never use a spinner as the sole long-running status.

### Scientific visualization rules

Real units and axes, correct scaling, visible assumptions, accessible legend and text summary. Graphs are instructional tools, not decorative backgrounds. Never change numerical outcomes for aesthetics. Use deterministic simulation output where possible. Use line style/marker differences rather than color alone. Give draggable or pointer-only controls a keyboard and numeric-input equivalent. Show prior prediction and observed outcome clearly when educationally relevant. A video-conference screen share is not automatically an interactive canvas for participants.

## Do's and Don'ts

- Read this file and IDEA.md before generating any UI. Use semantic tokens, then reusable recipes, then screen composition. Never silently change the core palette.
- Build an independent visual identity. Preserve accurate provenance and obtain rights to any third-party code/assets. Do not copy a reference site's visuals or misrepresent authorship.
- Lead with learning content, real outcomes and one clear action. Avoid dashboard clutter, card walls, redundant badges, meaningless graphs and fake social proof.
- No generic AI gradients, indiscriminate orange, excessive border radii, giant avatars obscuring experiments, low-contrast text, decorative animation or false status signals.
- Prioritize real states, micro-interactions, readable captions, keyboard controls, touch access, focus and reduced motion. Aim for WCAG 2.2 AA, but do not assert compliance before testing.
- Use the same visual vocabulary across landing, classroom, mobile, decks and social content. Medium-specific variations should not redefine the identity.
- Keep rendering lightweight. Avoid importing full animation/3D libraries for effects achievable in CSS or SVG.
- Update DESIGN.md when decisions change; preserve history and distinguish implemented, specified and unverified work.

### Agent workflow

Before editing a screen: read the design document and product context; identify the student's main task; use the defined roles/tokens; choose the minimum required components; implement real interaction states; inspect desktop/mobile screenshots and keyboard flow; check contrast and reduced motion; remove unnecessary decoration; report remaining defects. No agent should treat a generic screenshot or design trend as authority over the selected system.

Future design skills should reference this file rather than copy its tokens. Suggested skill boundaries: landing page (editorial copy and evidence), application/classroom (task and state), motion (audio-driven and interaction state), mobile (responsive controls and safe areas), presentations/social/video (brand consistency and medium-specific hierarchy). These are specifications for later skill files, not installed skills.

Use Google's CLI for lint and export when setting up the build:

    npx @google/design.md lint docs/DESIGN.md
    npx @google/design.md export --format css-tailwind docs/DESIGN.md

Inspect Tailwind v4 integration before adopting output. Do not overwrite existing theme files blindly. Use semantic CSS variables mapped to light/dark theme groups. Verify schema/CLI version and generated output. No build integration or CLI execution is claimed by this document.

### Cross-medium rules

Pitch decks: 16:9, one claim per slide, large typography, diagrams grounded in product functionality, ocean/white base and orange focal point. Social: recognizable mark, high-contrast short headline, one product insight, enough safe area for crops. Promo video: show real interactions, short purposeful motion, captions; no simulated functionality presented as shipped. Print/small sizes: solid symbol, no reliance on glow. Use these as starting art-direction constraints, not finalized assets.

### Validation checklist before visual acceptance

1. Verify palette and typography tokens load, font licenses and Hindi/math glyph coverage; ensure no layout shift from font loading.
2. Review landing and classroom at 320, 390, 768, 1024 and 1440px. Test long labels, text zoom, keyboard focus and no clipped controls.
3. Inspect default/hover/focus/disabled/loading/error states in both themes where implemented. Use automated accessibility checks plus manual keyboard and screen-reader checks.
4. Test mic/camera denied, silent audio, interruption, network failure, reconnect and reduced motion. Verify orb reaction tracks actual audio and state.
5. Check graphs with keyboard, screen-reader textual alternatives, real numerical results and visible units; ensure no data lost during resize.
6. Measure performance on constrained devices: animation smoothness, responsiveness, startup payload and unnecessary rerenders. No claimed benchmark until measured.
7. Compare against this document and remove ornamental clutter. Capture reference screenshots and establish visual regression tests after implementation.

### Decision record and remaining work

| Item | Status |
| --- | --- |
| Three core colors and reactive lightbulb concept | User-selected; unchanged |
| Supporting palette, semantic colors and dark theme | Specified in v0.2; verify actual component contrast |
| Typography, spacing, radius, elevation, icons | Selected in v0.2 by delegated design judgment |
| Logo/wordmark geometry, motion and component rules | Specified; assets and prototypes still to create |
| Landing, classroom, knowledge-map layout | Design direction specified; rendered screen review pending |
| Design skills and token integration | Workflow specified; files/build integration pending |
| Google CLI validation and accessibility testing | Pending execution |
| Application redesign | Not performed in this documentation task |
| Trademark/name clearance and font/asset license verification | Pending |

The user delegated remaining design choices rather than requesting separate approvals. The chosen style is editorial learning studio, Manrope + Source Sans 3, structured responsive grid, restrained tonal surfaces, orange focal light, real state-driven motion and optional dark theme. These decisions can be refined after testing rendered screens. No claim of quantified 500x quality improvement is made.

### Research references and scope

- [Google Labs DESIGN.md specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md): official alpha token schema, ordered sections, cross-references, omission declarations and CLI validation/export. Used as the structural basis.
- [Kenichi Ota — Tide design process](https://note.com/kenichiota0711/n/n1466b614d062?hl=en): encode a product's worldview and explain why typography, color, shape and depth choices serve it.
- [Maryl Gonzalez — WPBueno example](https://marylgonzalez.com/blog/design-md-real-example-wpbueno): named component recipes, strict semantic versus brand usage, one token source across surfaces and a later implementation/Storybook workflow.
- [Chetan Singh — The DESIGN.md File](https://www.designsystemscollective.com/the-design-md-405ca46e862c): shared agent context, explicit prompting rules, current build state and continuous revision.
- [Chetan Singh's linked Gist](https://gist.github.com/chetansingh19999-max/ee97b072267861a6f9d64e7dd8787eea): linked template; direct and raw retrieval were unsuccessful, so its contents were not inspected or represented as read.
- [Vercel DESIGN.md](https://vercel.com/design.md): use shared brand principles while adapting scale, density and layout to the artifact; prioritize real product evidence and useful interactions. This is Vercel's own brand-specific guidance, not Google's token specification, and its actual assets and styling are not adopted.
- User-provided explanation of DESIGN.md and skills: shared visual language, reference collection, reusable medium-specific skills and consistent identity.
- User-supplied Instagram palette screenshot and two design videos: visual inspiration and color-method exploration, as discussed above.

The references inform the process, not Lightbulb's final appearance. All remaining visual decisions will be made deliberately for Lightbulb.


Additional references: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) for contrast, keyboard access, focus, reflow and target-size guidance. Candidate font sources: [Manrope](https://fonts.google.com/specimen/Manrope), [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), [Noto Sans Devanagari](https://fonts.google.com/noto/specimen/Noto+Sans+Devanagari). Verify licenses when acquiring assets.

### Revision log

- 2026-12-13 — v0.1: initial selected palette, supporting scale, reactive bulb, philosophy and open questions.
- 2026-12-13 — v0.2: preserved the brand palette; selected typography, spatial system, semantic light/dark colors, shapes, wordmark construction, motion, component recipes, screen direction and acceptance checks. Documentation only.
