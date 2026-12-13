---
version: alpha
name: Lightbulb
description: Calm, curious, visually expressive AI learning space. Ocean blue establishes focus, mist blue creates breathing room, and vivid orange signals illumination and meaningful action. Initial design direction; incomplete tokens are deliberately deferred.
omitted:
  - section: typography
    reason: Font families, type scale and weights are not yet selected.
  - section: spacing
    reason: Grid, spacing scale and responsive layout rules require approval.
  - section: rounded
    reason: Corner radii and shape hierarchy require approval.
  - section: motion
    reason: Interaction states are identified in prose; timings and easing are not yet approved.
  - section: components
    reason: Component recipes will be defined after foundational choices and screen studies.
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
  blue-900: "#01598C"
  blue-700: "#226F9B"
  blue-500: "#5791B3"
  blue-300: "#A9CEE7"
  blue-100: "#E3EDF2"
  blue-50: "#F2FAFF"
---

# LIGHTBULB — DESIGN

**Revision:** 0.1 · 2026-12-13  
**Status:** Initial design foundation; core palette selected, supporting system proposed.  
**Product context:** [IDEA.md](./IDEA.md)

This file is the canonical working design reference for Lightbulb. It records the design decisions made so far, not a completed brand book, approved screen design, PRD, or implementation plan. YAML tokens are machine-readable; prose gives meaning, restrictions, decision status and intent. Supporting tokens are provisional until approved. Do not interpret a populated token as proof that it is implemented.

## Overview

Lightbulb helps students understand difficult concepts by speaking to an AI educator, exploring live visualizations, and testing their own reasoning. Its guiding metaphor is the moment an idea clicks.

The experience should feel like a quiet, modern learning studio with an intelligent source of light at its center: approachable enough to invite questions, precise enough to communicate scientific concepts, and distinctive enough to recognize without the wordmark.

**Product name:** Lightbulb  
**Working tagline:** Make it click.  
**Product positioning:** A debugger for human understanding.

Design objectives:

- Make the learner's question and the interactive explanation the center of attention.
- Convey curiosity, clarity, warmth and intellectual confidence, not institutional clutter or a generic AI chatbot.
- Preserve a recognizable visual identity across landing page, classroom, knowledge map, mobile experiences, pitch deck and promotional material.
- Give priority to actual product demonstrations and educational content over decorative imagery.
- Keep the visual identity independent; references are sources of principles, not assets or layouts to copy.

The selected color inspiration is the Instagram palette screenshot supplied on December 13, attributed to @pierredelcourr (Paceform example). Its original sporting context is not our brand; only the three specified colors are carried into Lightbulb. The two supplied design videos, How-to-design-your-site.mp4 and Fibonacci-sequence-to-make-your-color-palette-Comm.mp4, were previously studied visually. Their audio has not been independently transcribed. Their useful methods are recorded below as our interpretation.

## Colors

### Core palette — selected

| Role | Name | HEX | Meaning and intended usage |
| --- | --- | --- | --- |
| Primary | Ocean Blue | #01598C | Focus, confidence and structure. Navigation, brand wordmark exploration, selected controls, standard primary actions and classroom framing. |
| Secondary | Mist Blue | #A9CEE7 | Calm and spaciousness. Supporting backgrounds, quieter panels and nonessential decorative boundaries. |
| Accent | Vivid Orange | #F76926 | Illumination, curiosity and discovery. The living lightbulb, selected high-priority actions and meaningful moments of attention. |

This user-selected three-color palette replaces the earlier single-color Electric Amber (#FFBF00) proposal. Do not reintroduce Electric Amber as a competing brand color without a new decision.

Blue defines the environment; orange defines the light. Accent orange should not be spread across every card, heading and icon. Use one primary action per decision context: ocean blue is the default action treatment, while vivid orange may be reserved for the singular focal action where it reinforces the illumination metaphor. This role split is provisional and will be refined with the CTA system.

### Functional blue scale — proposed

The website design video inspired a six-shade functional scale. These values were proposed in our prior palette study; numbering is a local convention, not a standard Tailwind scale or a claim of mathematically uniform perceptual intervals.

| Token | HEX | Proposed function |
| --- | --- | --- |
| blue-900 | #01598C | Main actions, strong brand surfaces |
| blue-700 | #226F9B | Interactive and hover-state candidate |
| blue-500 | #5791B3 | Illustrations and nonessential icon accents |
| blue-300 | #A9CEE7 | Secondary surfaces and decorative borders |
| blue-100 | #E3EDF2 | Quiet panel and card surfaces |
| blue-50 | #F2FAFF | Main light-mode background |

Supporting ink #102B3B and white #FFFFFF provide contrasting text treatments. The final neutral scale, essential control borders, focus rings, disabled states, visited links and dark theme remain undecided. Decorative borders are not automatically suitable as functional control outlines.

### Fibonacci exploration — not the normative palette

The second video uses the Fibonacci sequence as a creative HSV palette heuristic: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144. Our previous study used saturation 55%, value 89%, background saturation 5%, and a 144-degree hue offset from the ocean blue hue (approximately 202 degrees). Exploratory swatches previously presented were #66B5E3, #0F5E8C, #F2FAFF and #E36683. They were illustrative, not a validated exact derivation; the resulting pink accent conflicts with the selected orange.

We will keep the Instagram palette as the source of truth. Fibonacci relationships may inspire supporting shades or future layout proportions, but must not be mistaken for an accessibility guarantee or a compulsory mathematical design law. The exact generation formula, color space and perceptual consistency can be investigated if we automate shade production later.

### Color distribution — proposed

Use the 60–30–10 heuristic as a compositional starting point, not a strict pixel-count requirement:

- Approximately 60% light surfaces and breathing space.
- Approximately 30% blue structural and secondary elements.
- Approximately 10% orange focal accents.

A classroom, marketing page, chart and pitch slide need not share identical proportions. The task, content hierarchy and legibility determine the final balance.

### Contrast constraints

Ratios below were calculated using WCAG sRGB relative luminance for solid, opaque color pairs, rounded to two decimal places. They do not establish full WCAG compliance; actual component states and backgrounds must also be tested.

| Foreground | Background | Ratio | Normal text (4.5:1) |
| --- | --- | ---: | --- |
| #FFFFFF | #01598C | 7.48:1 | Pass |
| #FFFFFF | #226F9B | 5.50:1 | Pass |
| #102B3B | #F76926 | 4.89:1 | Pass |
| #FFFFFF | #F76926 | 3.00:1 | Fail |
| #102B3B | #5791B3 | 4.27:1 | Fail |
| #01598C | #A9CEE7 | 4.51:1 | Pass, little margin |
| #102B3B | #F2FAFF | 13.90:1 | Pass |

Use dark ink, not white, for normal-sized text on orange. Do not use the medium blue as a normal-text background with the proposed ink; choose another validated pair. Prefer ink for text on mist blue rather than relying on the marginal ocean-blue pairing. Text over the orb's glow must sit on a stable, contrasting surface or outside the glow.

Separate semantic colors (success, warning, danger, info) from brand hues. Orange must not become the only visual indicator of an error or warning. Semantic token values remain open. Include labels, icons or patterns in addition to color, especially in graphs and knowledge maps.

## Typography

**Open.** Font family, display/body relationship, numerical and mathematical typography, code font, responsive type scale, weights, line heights and letter spacing have not been selected.

Desired qualities: approachable, highly legible, contemporary and capable of showing scientific notation clearly. Test mathematical symbols, captions, long explanations, Hindi/Devanagari fallback, and code before deciding. Avoid treating a typeface used by a reference brand as a default choice for Lightbulb.

## Layout

**Open.** The shared grid, max widths, breakpoints, spacing scale and screen compositions are not approved.

Current direction: use generous breathing room, a clear hierarchy, and focus attention on the learner's active task. The Living Canvas should be the focal workspace during a visual lesson; keep essential voice, text and accessibility controls reachable without covering the simulation. Avoid nested card walls and unnecessary dashboards.

The prior exploratory mockup used a pale background, an ocean-blue teaching stage with the orange lightbulb, mist-blue supporting surfaces and a focal orange action. This illustrates the palette, not a final landing page or classroom layout.

Fibonacci spacing, a conventional 4/8px scale and alternative grid approaches can be compared during the next design pass. Do not introduce an arbitrary spacing system as an approved decision.

## Elevation & Depth

**Open.** Shadows, borders, elevation levels, surface hierarchy and dark-mode treatments require design exploration.

Prefer clarity and tonal separation over decorative depth. The lightbulb's glow is an intentional visual expression of illumination; it is not permission to place arbitrary gradients, bloom, glass effects or glow on all UI elements.

## Shapes

The living lightbulb is the central visual concept, selected by the user: a luminous reactive orb forming the bulb's glass portion with a recognizable short metallic screw base beneath it. The orb should carry the personality; no human-like avatar is needed.

The original design exploration described a simplified, friendly, slightly futuristic shape rather than a photorealistic bulb. In the chosen palette, its glow is orange (with restrained warm highlights), and the base may explore neutral or mist-blue metallic treatments. The exact silhouette, proportions, filament treatment, highlights, base finish, wordmark and favicon have not been designed or approved.

Corner-radius scale, button geometry, cards, iconography and illustration system are open.

## Motion & Micro-interaction

The lightbulb is reactive, not a static icon. Its motion should convey real session events and actual voice activity.

| State | Proposed behavior |
| --- | --- |
| Idle | Soft illumination and subtle breathing; gentle floating motion if appropriate. |
| Listening | Focused glow, restrained waveform or responsive pulse. |
| Thinking | Internal shimmer or slow movement indicating a real pending operation. |
| Explaining | Glow and halo responding to actual speech amplitude. |
| Aha | Brief warm brightening when a learner demonstrates understanding. |
| Needs clarification | Softer, slower visual treatment while the teacher asks a clarifying question. |

These are interface states, not inferred emotions or medical/psychological diagnoses. The aha event should follow observable learning evidence rather than a fabricated success signal.

Implementation candidates from ideation: SVG, CSS, Canvas, Web Audio and optional lightweight Three.js. No paid avatar service is needed for this visual identity. Animation timing, easing, amplitude mapping, interruption transitions and performance budgets remain open.

Motion elsewhere should explain a state change, confirm an action or preserve spatial continuity. Provide reduced-motion behavior, avoid aggressive flashing, and pair meaningful visual states with accessible text or audio. The lightbulb can move without requiring the rest of the interface to be constantly animated.

## Voice & Content Strategy

Working voice: curious, patient, direct and clear. Address the learner as a participant, not a passive consumer. Ask precise questions, invite predictions, acknowledge uncertainty, and explain the evidence behind a concept.

Do not imply that the system can read a learner's mind or guarantee mastery. Keep the distinction between a possible misconception and a confirmed answer. Use concise control labels. Avoid fabricated testimonials, unsupported claims of learning gains, generic AI marketing language and excessive celebratory copy.

Working phrases from ideation include "Make it click", "Curiosity starts here" and "What would you like to understand?" These are candidate copy, not a finalized content library.

## Components

The following are intended product surfaces, not finalized component recipes or a claim of current implementation.

| Component / surface | Design responsibility |
| --- | --- |
| Reactive Lightbulb | Distinctive orb and screw-base identity; communicates listening, thinking and speaking. |
| Living Canvas | Main visual experiment, graph or simulation workspace with clear parameter controls. |
| Mind Debugger | Conversational diagnosis, predictions, experimental results and transfer checks. |
| Knowledge DNA | Understandable learning evidence and concept relationships, not opaque scores. |
| Conversation controls | Voice/text input, captions, microphone/camera permissions and session status. |
| Navigation and actions | Clear route hierarchy, selected states and a singular focal action. |
| Landing page | Show the real learning mechanism and a credible route to start learning. |

Future recipes should reference named tokens rather than hardcoded literals. Define default, hover, active, focus, disabled, loading, error, empty and relevant success states. Include mobile and keyboard behavior. Graphs should communicate units, axes, legends and assumptions where relevant; no fabricated output or meaningless chart decoration.

Detailed CTA variants, controls, cards, forms, dialogs, chart style, canvas layout and component inventory are open. Do not copy a reference brand's component geometry or existing product screen as an unapproved design.

## Do's and Don'ts

### Do

- Read this file and IDEA.md before generating or changing any Lightbulb UI.
- Treat core colors as selected and other values as provisional unless explicitly marked approved.
- Use named tokens consistently. Change the canonical token rather than inventing local variants.
- Explain design choices in terms of learning, accessibility, hierarchy and the Lightbulb metaphor.
- Design for a real student's task; remove elements that do not help that task.
- Use purposeful micro-interactions, including keyboard and reduced-motion alternatives.
- Check text contrast, focus visibility, responsive behavior and actual interaction states.
- Maintain real attribution and independently establish rights to any third-party assets or code.
- Update this document when a design decision is approved; record what changed and why.

### Don't

- Do not revert to the previous amber-only concept or introduce unrelated brand hues.
- Do not make the entire product a blue/purple gradient AI template.
- Do not use white normal text on vivid orange, or dark ink normal text on blue-500.
- Do not use color alone to represent comprehension, errors or live session state.
- Do not add decorative cards, badges, shadows, particles or animations just to fill space.
- Do not simulate interaction when a feature is not actually functional; label concept illustrations.
- Do not invent finalized typography, spacing, radii, motion timings or component recipes to fill gaps in this file.
- Do not treat this design draft as permission to change application code or define new product scope.

### Agent workflow and cross-medium consistency

This document is the shared design contract. Future landing-page, application, mobile, motion, slide and promotional design skills should explicitly read it and add only medium-specific instructions. A landing page should prioritize the product proposition and demonstration; a classroom should prioritize learning controls; a slide should communicate one coherent point; a social graphic should stay legible at small sizes. The same brand values apply without forcing identical layouts.

Google's DESIGN.md format provides UI tokens and prose; cross-medium rules here are our local extension in prose, not a claim that the specification directly exports slide or video designs.

Once remaining values are approved, validate the document with Google's CLI, for example from the repo root:

    npx @google/design.md lint docs/DESIGN.md
    npx @google/design.md export --format css-tailwind docs/DESIGN.md

The current app uses Tailwind v4; inspect its existing theme and integration points before adopting generated CSS. These commands are reference workflow steps, not yet executed. A later task may wire agent instructions to this file, establish a token-export process, and add isolated component examples and visual regression checks. No such skills, build integration or UI changes are included in this commit.

### Current build state and open decisions

| Item | Status |
| --- | --- |
| Product name and lightbulb-orb direction | Selected |
| Ocean Blue, Mist Blue, Vivid Orange | Selected |
| Functional shade scale, supporting ink/surfaces | Proposed |
| 60–30–10 distribution | Proposed |
| Solid-color contrast checks | Calculated for listed pairs |
| Logo, wordmark, exact orb geometry and asset set | Open |
| Typography and type scale | Open |
| Spacing, grids, breakpoints and responsive layouts | Open |
| Elevation, radius, icon and illustration system | Open |
| Semantic colors, full neutral scale, dark mode | Open |
| Motion timing, easing and audio-reactivity implementation | Open |
| CTA hierarchy, components and interaction states | Open |
| Design references and visual benchmark selection | Open |
| Landing page, classroom and mobile screen compositions | Open |
| Design skills, generated tokens, accessibility and visual testing | Open |
| Application redesign | Not started by this documentation task |

Suggested next decision: typography and wordmark direction, followed by layout/spacing, shape/depth, semantic colors and component/motion recipes. This is a proposed sequence, not a commitment to unapproved design values.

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

### Revision log

- 2026-12-13 — v0.1: recorded the selected palette, provisional color scale and color roles, reactive lightbulb identity, accessibility constraints, design philosophy, agent workflow, references and unresolved decisions. No application code changed.
