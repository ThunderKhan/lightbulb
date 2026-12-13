# LIGHTBULB — UI/UX SPECIFICATION

**Revision:** 0.1 | **Status:** Specified, no screens implemented by this task
**Authority:** [DESIGN.md](DESIGN.md) v0.2 controls typography, exact colors, motion and component tokens. [PRD](PRD.md) defines behavior. This specification applies those decisions to real tasks.

## Experience intent

The Light Studio: calm, editorial, scientific, inviting. Preserve Ocean Blue #01598C, Mist Blue #A9CEE7, Vivid Orange #F76926. Manrope headings, Source Sans 3 reading/interface, IBM Plex Mono technical details. Orange is the bulb and singular focal action, not a blanket UI fill. Ink text on orange. Follow 4/8px spacing, 4/8/12-column grid, 44px target, restrained radii, verified semantic tokens. No generic gradient background, human-avatar dependency, fake badges, fake testimonials, parent-dashboard clutter or inherited logos. Make original mark assets from the geometry brief; no copied visual assets.

## Information architecture and routes

| Screen | Suggested route | Priority / intent |
| --- | --- | --- |
| Landing | / | P0 Explain the value and start learning |
| Topic / session start | /learn | P0 Select gravity/gradient descent or ask a question; guest entry |
| Classroom | /learn/:sessionId | P0 Voice/text, visual experiment and guided learning |
| Session recap | /learn/:sessionId/summary | P0 Evidence, unresolved concept, next action, delete |
| Knowledge map | /knowledge | P1 Rich graph; P0 summary concept list suffices |
| Meeting invitation | /meet | P1 Explicit platform availability and consent |

Route names are target choices; avoid needless route migration if existing path safely supports equivalent UX. Do not surface unimplemented links. Browser back from session pauses/cleans up; confirm only if unsaved work genuinely at risk. Direct link to unowned session gives neutral not-found with return action.

## Main flow

```mermaid
flowchart TD
  A[Landing] --> B[Start learning]
  B --> C[Choose topic / question]
  C --> D[Guest classroom]
  D --> E[Optional mic permission or text]
  E --> F[Explain reasoning]
  F --> G[Predict]
  G --> H[Run and manipulate simulation]
  H --> I[Explain observed outcome]
  I --> J[Novel transfer question]
  J -->|Unresolved| F
  J -->|Evidence recorded| K[Recap / next practice]
```

### Screen 1 — Landing

Desktop 64px navigation; mobile 56px. Original symbol + lowercase wordmark, one “Start learning” action. Editorial headline “Make it click.” subhead “Talk it through. See it happen. Understand why.” Use real interactive preview of supported simulation if built; label static concept preview otherwise. 5/7-column hero, stack on mobile. Three compact steps: predict, experiment, understand. Show evidence only from real product/test. One final CTA. No paid plans, fake customer logos, dead navigation or intrusive signup.

### Screen 2 — Start

Two clear topic choices with one-sentence examples; open text “What would you like to understand?” is optional. Brief disclosure of external AI processing; no name, DOB, phone, parent PIN or arbitrary registration. Primary action creates guest session; text works without microphone. Permission request only after explicit mic action. Permission refusal leaves same task reachable. Unknown topic explains supported visual scope without implying limitless verified teaching.

### Screen 3 — Classroom

Desktop compact topic/back/status header, main 70% Living Canvas, guidance 30%, bottom persistent controls. Before experiment, central bulb, question and text/voice choice. When canvas opens, compact orb remains visible while simulation has most screen width. Guidance rail contains current question, concise transcript, evidence/next prompt. Never overlay controls on graph axes or obstruct focus.

Mobile single column, canvas first while active, compact bulb/status above, transcript in collapsible panel, persistent controls with safe-area padding; use responsive SVG and explicit graph zoom if needed. 320px minimum; no unreadable desktop shrink. Input accessible after virtual keyboard opens. Keep student predictions and parameters through resize.

Core controls: microphone toggle with label and actual state, type question, captions/transcript, stop speaking, reset experiment, end lesson. Optional camera button only when feature works, explicit consent before capture. Voice unavailable message: “Your microphone is unavailable. Try again or type your question.” No silent activation.

### Experiment interaction

Show current concept, assumptions, units, initial prediction, run/reset, numeric input + keyboard-accessible slider, resulting graph and text result. Gravity: masses, height, same release condition; compare arrival times. Gradient: learning rate, initial x, steps, plot and final loss. When user says change a parameter, confirm actual updated value and visible state. Invalid values show inline constraint; never silently show incorrect result. Preserve axes and clear labels for clipped ranges. Controls remain usable during speech. For user-initiated changes, update explanation context/revision and invalidate stale tool actions.

Mind Debugger uses one prompt at a time: reasoning → prediction → observation → explanation → new question. Avoid score pressure. Transfer “Not yet clear” is not a judgement of intelligence. Aha glow only when valid evidence supports outcome. Wrong or ambiguous answer gets next useful step and no forced celebration.

### Screen 4 — Recap

Evidence-first: “What we explored”, “What you demonstrated”, “Still to practice”, “Try next”. Show specific answer/outcome or rubric evidence rather than model-invented scores. Return to session list/landing, retry topic, delete session. If summary generation fails, show deterministic evidence and retry optional narrative. Confirmation only for deletion; explain what disappears. If no evidence, say no understanding check completed.

## State matrix

| State | Visible behavior | Recovery / accessibility |
| --- | --- | --- |
| Initial / empty | Clear question and supported topics | Text reachable first |
| Connecting | Explicit status; cancel | No fake listening |
| Listening | Actual mic signal, label, stop | Keyboard, typed alternative |
| Thinking | Pending label, subtle light | Cancel, keep last content |
| Speaking | Orb responds to actual output if samples; captions | Stop / interrupt, replay text |
| Tool running | Preserve canvas; state tied to actual execution | No blocking long animation |
| Success | Updated graph / evidence label; restrained aha | Text equivalent, no auto scroll |
| Invalid input | Inline label and valid range | Keep last valid state |
| Mic denied | Explain and text alternative | Retry permission explicitly |
| Network / quota | Explain, preserve current simulation, retry or local explore | Do not claim live answer if offline |
| Session ended | Mic/media stopped, recap | Return or restart |
| Unowned session | Neutral not-found | No leaked user data |

## Accessibility and quality

Target WCAG 2.2 AA, not certified. 44px minimum touch targets per design system; focus ring and non-obscured focus, logical tab order, skip link, labelled form controls, aria-live polite status (do not announce every audio frame), transcript and text alternative, reduced motion, no rapidly flashing bulb, no color-only chart distinctions, semantic headings, keyboard numeric controls. Dialog focus trap/return. At 200% text zoom and 320/390/768/1024/1440px, no lost controls or clipped essential text. Hindi/Devanagari labels only if tested. Actual fonts and licenses verify before use. Measure performance on named constrained device; lazy load secondary visual libraries, pause hidden motion.

## Visual acceptance

Produce actual screenshots of landing, active classroom for both topics, recap, mobile classroom and error/fallback. Compare to DESIGN.md; review actual generated font, color, contrast, spacing, motion, focus and real controls. Test with a keyboard and at least one screen reader where available. Ask consenting adult participants to predict, change a parameter, explain and finish without guidance; record task failures and refine. No claims of accessibility or polish without evidence. [GOV.UK prototyping](https://www.gov.uk/service-manual/design/making-prototypes) and [moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) inform method; [WCAG](https://www.w3.org/TR/WCAG22/) informs criteria.
