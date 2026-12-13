# LIGHTBULB — MINIMUM VIABLE PRODUCT

**Status:** Planned v0.1 | **Scope owner:** project team | **Track:** PS01 Education & Career Intelligence

## Hypothesis

A student who voices an incorrect STEM prediction can be helped to revise their mental model through a targeted, manipulable experiment and an independent transfer question. The MVP tests whether this loop works and is useful, not whether an AI avatar can talk or whether a dashboard looks impressive.

Target first user: an adult college learner studying introductory mathematics, physics or computing. Test with consenting adult participants only. School-age learners, parents and institutions are later audiences; do not collect minors' records for this release.

## Minimum complete experience (P0)

| Capability | Requirement | Observable acceptance |
| --- | --- | --- |
| Entry and session | LB-01 | Start a guest lesson from landing or select a supported experiment without paid subscription or PIN. |
| Conversation | LB-02, LB-03 | Typed turn always works with configured live text provider; voice input/output with tested free provider; captions/text alternative, pause and interruption. |
| Living lightbulb | LB-04 | Original orange orb + screw base; honest state and actual audio-driven animation; reduced-motion fallback. |
| Mind Debugger | LB-05 | Elicit reasoning and prediction, state a hypothesis with uncertainty, distinguish misunderstanding from unclear input. |
| Living Canvas | LB-06 | Two fully working deterministic simulations, controlled by learner and validated tutor tool calls. |
| Transfer | LB-07 | Fresh question checks the same principle, records evidence, allows a retry; not merely repeating an answer. |
| Knowledge DNA lite | LB-08 | End summary shows assessed concept, evidence, unresolved question and next practice; persistent guest-owned summary after refresh. |
| Robustness | LB-09–12 | Secure session ownership, no exposed keys, error recovery, responsive and accessible core path, Docker reproducibility. |

Two narrow P0 simulations:
1. **Gravity / free fall:** same release height, zero initial velocity, ideal vacuum and constant g; mass does not alter acceleration. Predict, change masses/height, compare time and displacement. Label model assumptions. Never imply that air resistance is represented.
2. **Gradient descent:** f(x)=x², x(k+1)=(1−2η)x(k). Change η and initial x, show finite steps and loss; for x≠0 and η>0, η<1 converges, η=1 oscillates, η>1 diverges. Detect x=0 and η=0 separately. Bound numerical range and label clipping.

No generic arbitrary-code animation engine is necessary. Prioritize two complete, credible loops over ten unfinished topics.

## P1 — conditional extensions

- Real-time native voice with Gemini Live if account/quota/ephemeral token gate passes. P0 voice fallback is push-to-talk browser speech recognition plus browser TTS with text model; explicitly label limitations and verify actual behavior. No silent paid fallback.
- Google Meet invitation through an Attendee adapter after core release passes; Zoom and Teams are separate experiments and cannot be advertised as supported until individually tested. Cross-platform integration is not a P0 dependency.
- Optional user-initiated handwritten image analysis after privacy, upload and multimodal gates. Hindi instruction after language testing.
- Additional simulator (e.g. projectile motion), richer concept graph, pre-rendered Manim clip, dark theme.

## Explicit exclusions

Parent portal, school administration, resume tools, subscription billing, public multi-tenant classroom, recording, live surveillance, continuous camera upload, generic web search, autonomous browser actions, arbitrary generated JS/Python execution, actual grading/certification, custom model training, mandatory HeyGen/Zoom/Recall/Perplexity credentials, and separate microservices. Remove or disable incompatible imported routes before exposing a demo. Do not build a fake placeholder for excluded capabilities.

## Demonstration script

1. Start guest session; confirm mic/text choice. Ask: “Why do heavier objects fall faster?”
2. Tutor asks for reasoning and prediction. Student chooses 1kg versus 10kg from equal height.
3. Tutor opens free-fall simulation. Learner changes mass using a control or a spoken command. Both trajectories agree under stated assumptions.
4. Tutor connects F=mg and F=ma; asks a different-height or new-mass question that tests the underlying idea.
5. Show correct evidence or unresolved misconception; finish and reload summary. No automatic “mastered” mark from the model alone.
6. If P1 passes, demonstrate a separate consented meeting, not at the expense of the standalone path.

Second rehearsal uses gradient descent and η=0.2 → 1 → 1.2; student predicts the outcomes first.

## Gates and fallback

G0: provenance/permission and competition eligibility resolved; inspect secret exposure and baseline security. If rights are unresolved, use separate reference and independently implement. No false originality declaration.
G1: clean Docker build, PostgreSQL migration, health, lint/typecheck, secret-free configuration, actual text model request; no paid billing enabled.
G2: deterministic simulation fixtures pass, actual interactive controls and typed tool loop work.
G3: voice input/output, interruption, real orb state, transcript fallback tested in target browser. If voice fails, preserve functional text teaching and state honestly that voice MVP is incomplete.
G4: complete diagnosis→prediction→experiment→transfer→summary twice, refresh and isolate sessions; failure modes and accessibility pass.
G5: release candidate, two rehearsals, test evidence, known limits and submission materials. P1 cannot delay G5.

Definition of viability: core learner loop works end to end on an actual provider and the deterministic experiments are correct; passing scripted mock tests alone is insufficient. All release targets are specified in PRD and EVALUATION. No measured outcome yet.
