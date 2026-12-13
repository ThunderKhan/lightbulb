# LIGHTBULB — PRODUCT REQUIREMENTS DOCUMENT

**Version:** 0.1 | **Status:** Planning baseline | **Date:** 2026-12-13 | **Track:** PS01
**Related:** [MVP](MVP.md) · [IDEA](IDEA.md) · [UI/UX](UI-UX.md) · [TRD](TRD.md) · [Evaluation](EVALUATION.md)

## Objective and problem

A student can receive a correct explanation without repairing the misconception that prevented understanding. Lightbulb turns the student's own prediction into an experiment, then checks transfer. Product promise: **Make it click.** Student-first, not recruiter-first or parent-surveillance-first.

## Users and needs

| User | Job to be done | Evidence status |
| --- | --- | --- |
| Adult college STEM beginner (primary) | Understand why a concept behaves as it does without embarrassment; explore consequences of changing a parameter. | Hypothesis from ideation, needs validation. |
| Learner with unreliable audio or language barrier | Ask in text or voice, follow readable captions, control pacing. | Design need; usability and language testing pending. |
| Returning learner | Revisit a concept and see what evidence supports progress. | Hypothesis; session persistence to test. |
| Teacher / tutor (later) | Understand which prerequisites need attention without exposing unnecessary student data. | Not MVP. |

Assumptions: access to modern browser and Internet for live AI; basic literacy; two narrow STEM topics sufficient to test the experience; consenting adult test users; no paid service needed. No user interviews or learning-effect study completed yet. Verify assumptions with observed tasks, not speculative personas.

## Requirement catalogue

P0 = required for MVP. P1 = conditional extension. Acceptance is user-visible and paired with test IDs in EVALUATION.

| ID | Priority | Requirement / user story | Acceptance |
| --- | --- | --- | --- |
| LB-01 | P0 | As a learner I can enter a session without a payment or account barrier. | Landing offers one CTA; guest session issues owner-scoped cookie; topic choice or typed question; no mandatory personal details. |
| LB-02 | P0 | I can ask questions and receive relevant explanations. | Actual configured free text provider answers; structured errors and retry; typed input independent of mic permissions. |
| LB-03 | P0 | I can speak, hear and interrupt the teacher. | Supported browser voice pipeline tested; transcript available; stop cancels playback and stale actions; text fallback; no fake voice. |
| LB-04 | P0 | I can tell what the lightbulb is doing. | Listening/thinking/speaking/error reflect real state; speech amplitude drives visual where available; no rapid flashing; reduced motion and label. |
| LB-05 | P0 | I can explain my reasoning and see why it might be wrong. | Ask for reasoning/prediction before intervention; record hypothesis and evidence; ask clarification if insufficient; do not label intelligence or infer emotion. |
| LB-06 | P0 | I can test a prediction with an interactive experiment. | Gravity and gradient descent registry; valid controls and tool calls update identical deterministic state; units, assumptions, reset, text equivalent; invalid request has safe error. |
| LB-07 | P0 | I can test my understanding independently. | New transfer question, answer checked against deterministic/curated rubric; wrong answer gets targeted feedback and retry; ambiguous evidence stays unresolved. |
| LB-08 | P0 | I can review my session and next practice. | Owner-scoped summary persists after refresh; list of concept evidence and limitations; deletion supported; no fabricated mastery percentage. |
| LB-09 | P0 | My learning session is private. | No raw audio/video storage by default; consent before transmission; no secrets in client/repo; other guest cannot read or alter session; bounded logs. |
| LB-10 | P0 | I can recover from a failure. | Permission denial, network loss, provider rate limit and invalid tools show clear state, preserve work, offer retry or text/local experiment; no paid fallback. |
| LB-11 | P0 | I can use the classroom with a keyboard or small screen. | 320px to desktop, no obscured focus, keyboard-operated controls, non-color-only status, accessible names, captions/text fallback, reduced motion. |
| LB-12 | P0 | A teammate or judge can reproduce the application. | Docker Compose boot, documented env, persistent DB, migration and checks; no real credentials in repository. |
| LB-13 | P1 | I can invite tutor to a meeting. | Google Meet tested with consent, audio in/out and visual output independently verified; Zoom/Teams separate acceptance per platform. |
| LB-14 | P1 | I can voluntarily show a handwritten problem. | Explicit upload/camera permission, bounded image processing, deletion and prompt-injection test; no continuous upload. |
| LB-15 | P1 | I can receive instruction in Hindi and explore richer learning map. | Hindi voice/text independently tested; bilingual UI labels only if implemented; evidence links and list alternative. |

## Outcome and success targets (not measured)

| Metric | Measurement / target |
| --- | --- |
| Core task success | At least 4/5 consenting adult testers complete prediction → experiment → transfer without developer intervention, if five are available; report actual n, failures and recruitment limits. |
| Deterministic correctness | 100% of specified golden fixtures for two simulations; zero invalid tool side effects in negative fixtures. |
| Learning signal | Report paired prediction and novel transfer outcomes per participant; aim at least 4/5 transfer items correct after guidance; do not present small uncontrolled pilot as causal proof. |
| Real provider reliability | 2 consecutive complete live rehearsals on chosen browser; 10 measured turns with success count, first-text/audio p50/p95 (small n); target first useful response <=5s median, not guaranteed. |
| Responsiveness | Local parameter update target <=100ms p95 on named test device; report measurement method; no blocking animation generation. |
| Security and UX | Zero unresolved critical ownership/key/code-execution issues; core keyboard path and no critical automated accessibility violations; manual checks required. |
| Cost | INR 0 incremental paid API spend during buildathon; usage bounded, no automatic billing or paid-provider fallback. |

Collect minimal anonymous task observations, not raw student recordings. Compare performance only on named environment and actual sample. See EVALUATION.

## Experience and release decisions

Screen ownership and copy in UI-UX; visual tokens and brand in DESIGN. Requirements above are not commitments to parent features, an unrestricted tutoring domain, or meeting platforms at launch. On unknown topic explain supported scope; the tutor may answer a general question as text if appropriate, but must not invent a verified simulation.

Release decision: P0 gates from MVP and EVALUATION must pass, and provenance/eligibility must be resolved. P1 can ship only with independent evidence and no reliability regression. Scope changes require updated IDs and test mapping. Open questions: free voice model availability, provider privacy/quotas, appropriate deployment, meeting trial, user testing and original-code permissions. See TRD and IMPLEMENTATION.
