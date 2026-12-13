# LIGHTBULB — IDEA

> Make it click.

**Project:** Lightbulb  
**Initiative:** Project Doomsday  
**Competition:** SVC AI/ML Buildathon 2026 — Track 01: Education & Career Intelligence  
**Date:** December 13, 2026  
**Status:** Concept and ideation; not an MVP specification or PRD.

## 1. Motivation

Students can access enormous quantities of educational content, yet access to explanations does not necessarily translate into understanding. A student may memorize an equation, repeat a definition, or solve a familiar exercise without understanding why the underlying concept works.

Conventional AI tutors often answer questions with text or spoken explanations. When a learner remains confused, the tutor may repeat the same explanation in different words. The missing opportunity is to investigate the learner's reasoning, identify the misconception, create an experience that challenges it, and check whether the learner can independently apply the corrected concept.

Lightbulb is an attempt to make this process conversational, visual, accessible, and interactive.

## 2. The idea

Lightbulb is a real-time visual AI educator that helps students discover why they are struggling with a concept and work through that difficulty using interactive experiments.

Students speak naturally to a reactive, glowing lightbulb. The teacher can explain, ask questions, inspect voluntarily shared handwritten work, construct mathematical visualizations, manipulate simulations in response to spoken instructions, and check understanding through follow-up exercises.

Rather than treating the student as a passive recipient of an answer, Lightbulb invites them to predict, experiment, observe, explain, and revise their understanding.

**One-line positioning:** A debugger for human understanding.

The lightbulb symbolizes the moment a difficult concept finally clicks. Its purpose is not merely to answer questions faster but to make abstract ideas tangible and support genuine understanding.

## 3. How we arrived here

Project Doomsday initially explored education and career intelligence as well as business growth and marketing automation. Early education ideas included placement-claim auditing, recruitment AI reliability, repository-grounded practical assessments, resume analysis, career simulation, and multimodal discovery of overlooked student skills.

We deliberately moved away from treating an ordinary software category as the product. We studied *The Hackathon Winners Playbook: Patterns From 600+ Winning Projects* by Ved Thakar, which reports an analysis of 606 award-winning projects across 18 hackathons. Its most useful lessons were to combine meaningful human impact, a memorable demonstration, and credible technical depth; use familiar interfaces in surprising ways; and design backward from a compelling demonstration.

The playbook's winner-only sample does not establish causal predictors or probabilities of winning. Its patterns serve as creative inspiration, not an official judging rubric.

We then examined education projects including Tellavision, Minerva, AccessLens, Patient Zero, Prereq, Spark, and HiveMind. The common thread was transforming the learning experience itself: making passive media interactive, abstract concepts experiential, invisible knowledge gaps visible, or inaccessible material accessible.

Minerva, a TreeHacks 2026 education-track winner, became our primary architectural and interaction reference. Lightbulb is intended to be independently implemented and independently branded, not a clone.

## 4. What we borrow from Minerva — and what we do differently

[Minerva's original submission](https://devpost.com/software/minerva-3sj6z0) demonstrates an AI tutor with a custom Zoom Video SDK classroom, conversational reasoning, a HeyGen avatar, mathematical animations through Manim, and interactive visualization tools such as Desmos and GeoGebra.

Its central insight is that AI should teach with visual tools, not merely generate a verbal answer.

Lightbulb retains this insight while pursuing a different educational purpose and interaction identity.

| Aspect | Minerva as a reference | Lightbulb concept |
| --- | --- | --- |
| Identity | Human-like AI tutor avatar | Reactive lightbulb-orb with a recognizable screw base |
| Classroom | Custom Zoom-powered experience | Standalone browser classroom, with optional cross-platform meeting adapters |
| Visual instruction | Generated explanations and interactive visual tools | Experiments selected to challenge a particular misconception |
| Personalization | Adaptive instruction and progress tracking | Explicit diagnosis of reasoning errors and evidence-backed follow-up |
| Learning outcome | Understand a presented explanation | Predict, test, explain, and transfer a corrected concept |
| Infrastructure | Several commercial API dependencies | Zero-budget-first approach using free allowances and open-source components |

Minerva already includes interactive learning and personalization. Lightbulb's proposed differentiation is not the mere presence of visualizations, voice, or progress tracking. It is the explicit closed loop from a learner's reasoning to a hypothesized misconception, a targeted computational experiment, and an independent transfer check.

Related adaptive tutoring and misconception-diagnosis approaches already exist. We do not claim that this combination is globally unprecedented or that originality is established by changing providers or visual design.

Minerva's [public repository](https://github.com/anton-3/minerva) and [technical retrospective](https://evanyu.dev/blog/treehacks-2026) are research references. Public availability alone does not grant permission to reuse source code; verify applicable licensing before any reuse. Our default is independent implementation, attribution of inspiration, and compliance with the buildathon's originality rules.

## 5. The learning experience

A student enters a browser-based classroom or, if the integration is feasible, invites Lightbulb to an existing video meeting. The student asks a question aloud or through a text alternative. Lightbulb listens, requests clarification if necessary, and responds conversationally.

If the student is confused, the tutor asks the student to explain their current reasoning before choosing a teaching intervention. The student may also show a handwritten calculation or diagram through their camera or upload an image voluntarily.

The tutor proposes a possible misconception, gathers supporting evidence through questions, chooses an appropriate visualization or experiment, and asks the learner to predict what will happen. The student observes the result and can change parameters using voice or direct controls in the classroom.

The teacher then asks a new question that tests the same underlying principle in a different context. A correct answer with supporting reasoning is evidence of understanding, not proof of permanent mastery.

The lesson can end with a concise recap of what was explored, what appears understood, and what still needs work. The student can return to these concepts in future sessions.

## 6. Signature concepts

### Living Canvas

A shared visual workspace controlled by the AI teacher and the learner. Instead of opening a static illustration or pre-recorded video, Lightbulb can create and manipulate mathematical plots, diagrams, animations, and scientific simulations during an explanation.

The learner can interrupt, ask a what-if question, change a parameter, and observe the consequences. Wherever practical, the state and outcomes should be computed from validated mathematical rules rather than invented by a language model.

Illustrative domains include gradient descent, functions and calculus, geometry, motion and gravity, probability, and basic algorithms. These are examples for future scope decisions, not promises that every domain will be implemented.

### Mind Debugger

A conversational diagnostic process that asks the student to explain why they believe an answer is correct, examines voluntarily provided work, identifies plausible reasoning errors, and chooses an experiment that distinguishes the incorrect mental model from the correct one.

The AI should treat misconceptions as hypotheses, not psychological diagnoses or definitive claims about a student. It must be able to ask for clarification, acknowledge uncertainty, and avoid inventing an explanation of the student's thinking.

### Knowledge DNA

A proposed persistent representation of the learner's conceptual knowledge, prerequisite relationships, demonstrated skills, and unresolved misconceptions. Evidence comes from the learner's explanations, predictions, exercises, and transfer checks rather than merely from time spent in a lesson.

The concept is to support continuity and personalized practice. It is not a permanent judgment of intelligence or an opaque ability score. Evidence should be revisable and understandable to the learner.

## 7. The demonstration we want to create

### Example A — Why do heavier objects fall?

A student says, "Heavier objects fall faster because gravity pulls harder on them."

Lightbulb recognizes a possible confusion between gravitational force and acceleration and asks the learner to predict what happens when two objects of different mass are released from the same height in a vacuum.

It creates a visual experiment, displays the objects and their motion, and allows the learner to vary their masses. Both have the same gravitational acceleration under the stated idealized conditions. The tutor connects this result to F = ma and F = mg, then asks a new question to check whether the learner can apply the relationship.

The important moment is not an animation appearing. It is the student seeing their own prediction challenged by an experiment and articulating why the outcome differs.

### Example B — What happens if we increase the learning rate?

A student asks how gradient descent works. Lightbulb displays a loss function and the successive optimization steps. The student asks what happens with a higher learning rate, and the same simulation changes immediately.

For the illustrative function f(x) = x², the update x_next = (1 - 2η)x makes convergence, oscillation, and divergence calculable. For a nonzero starting value, 0 < η < 1 converges, η = 1 oscillates without convergence, and η > 1 diverges. The learner predicts the behavior before changing the parameter.

The teacher can then introduce a related question to test transfer rather than simply narrating the graph.

### The intended wow moment

A learner explains an incorrect mental model aloud. The glowing lightbulb responds, builds an experiment specifically designed around that misunderstanding, accepts a spoken change to its parameters, and uses the result to help the learner discover the correct principle.

If meeting integration works, this entire interaction can be presented through Google Meet, Zoom, or Microsoft Teams. The educational experience should also work independently in the browser.

## 8. Product identity — the living lightbulb

We chose the name **Lightbulb** to represent illumination, curiosity, clarity, and the moment an idea clicks. We deliberately avoided copying Minerva's mythological naming convention or human avatar.

The central visual identity is a reactive orb forming the luminous glass portion of a lightbulb, with a short, recognizable metallic screw base at the bottom. It should feel like a living source of light rather than a static lightbulb icon or a barely animated human character.

The design direction is minimal, friendly, clean, slightly futuristic, and recognizable at small sizes. Warm white, pale yellow, and restrained amber are the initial glow palette. Cooler accents may distinguish interaction states if useful, but the light itself should provide the personality.

| State | Proposed visual behavior |
| --- | --- |
| Idle | Soft glow, gentle breathing, subtle floating movement |
| Listening | More focused light, restrained pulse or waveform ring |
| Thinking | Internal shimmer, rotating light or particles, gentle flicker |
| Explaining | Speech-driven pulse and halo movement |
| Aha moment | Brief warm brightening when understanding is demonstrated |
| Needs clarification | Softer, slower animation while the tutor asks a follow-up question |

These are interaction signals, not inferred emotional states. Visual states should be accompanied by text or accessible audio cues, respect reduced-motion preferences, and avoid aggressive flashing.

The screw base should remain visually coherent while the glow responds to audio. SVG, CSS, Canvas, Web Audio, or lightweight Three.js are potential implementation tools. A paid avatar-generation service is unnecessary.

The name and tagline are creative choices; trademark and domain availability have not been checked.

## 9. Meeting-platform vision

Lightbulb should be accessible wherever students already learn rather than forcing them to adopt a particular conferencing provider.

The long-term concept includes:

- A standalone browser-based learning environment that needs no third-party meeting account.
- Google Meet integration.
- Microsoft Teams integration.
- Zoom integration.
- Other compatible platforms, such as Webex, where practical.

A universal meeting adapter could allow the learner to invite Lightbulb using a meeting URL. The agent would listen to authorized meeting audio, speak, and display the orb or educational content through its video or screen-sharing capabilities. Direct manipulation of visualizations can remain available in the browser; a shared meeting video is not itself an interactive application for every participant.

[Attendee](https://github.com/attendee-labs/attendee) is the proposed open-source meeting-bot infrastructure to investigate. Its hosted trial and documented media capabilities may simplify integration. [Recall.ai](https://docs.recall.ai/docs/meeting-agents-overview) is an alternative to evaluate only if its available credits cover the required capabilities. [Vexa](https://github.com/Vexa-ai/vexa) and [Jitsi](https://jitsi.org/) were also discussed as possible alternatives, with different capabilities and deployment tradeoffs.

Native integrations may require separate permissions, accounts, approval, SDKs, and infrastructure. Provider support does not establish that our own interactive bot will work on all platforms. Cross-platform support remains a proposed feature until individually tested.

The standalone classroom must not depend on the success of a third-party meeting integration. Participants must be informed and consent to any bot participation, recording, or processing of meeting content.

## 10. Zero-budget-first technical direction

The project should be developed without requiring purchased API subscriptions. Free and open-source tools are preferred; hosted free tiers are finite and conditional, not guaranteed production infrastructure.

| Capability | Candidate technology |
| --- | --- |
| Browser application | React / Next.js / TypeScript |
| Real-time conversational intelligence | Gemini Live API, subject to free model availability and quota |
| Fallback reasoning | Gemini Flash or Groq free-tier models |
| Fallback transcription | Browser Web Speech API or Groq Whisper where available |
| Fallback speech output | Browser speech synthesis |
| Reactive lightbulb | SVG / CSS / Canvas / Web Audio; Three.js if needed |
| Mathematical graphs and geometry | JSXGraph; Plotly where useful |
| Interactive simulations | JavaScript / Canvas / Three.js |
| Elaborate animations | Manim, optional and preferably pre-rendered or isolated |
| Meeting adapter | Attendee hosted trial or suitable self-hosted infrastructure |
| Storage | IndexedDB / SQLite; Supabase if useful |
| Hosting | Cloudflare Pages / Workers or another suitable free hosting tier |
| Tool orchestration | Structured function calls and validated simulation parameters |

The intended architecture is provider-independent where practical. A voice/conversation engine coordinates tutoring and structured tools; a browser visualization engine executes supported simulations and renders results; a learning-state layer stores evidence with consent; and optional adapters connect the same teacher to meeting platforms.

A language model should select supported tools and generate explanations, while a deterministic computational engine should calculate scientific or mathematical results wherever possible. Generating and executing arbitrary untrusted code during every conversation would introduce avoidable latency, security, and reliability risks.

The free path is not yet proven. In particular, live audio model eligibility, quotas, account requirements, meeting-trial limits, interactive bot capabilities, and deployment compatibility must be checked using actual accounts. Self-hosting a meeting bot is not necessarily free to operate, and our limited local hardware is a reason to prefer lightweight browser rendering over heavy local infrastructure.

## 11. Accessibility and student agency

Lightbulb should support students who learn at different speeds, have different language preferences, or cannot comfortably use voice or video.

The proposed accessibility direction includes captions or transcripts, typed questions, keyboard-operable controls, text descriptions of visual demonstrations, reduced-motion support, and multilingual instruction including English and Hindi where supported.

Students should control camera and microphone access, understand what information is processed, and be able to review or remove stored learning evidence. Avoid storing raw audio or video by default, exposing credentials, collecting unnecessary student data, or using sensitive student material with free providers whose data-handling terms have not been reviewed.

The teacher supports learning rather than claiming infallibility, diagnosing medical conditions, grading students for institutions, or replacing human teachers.

## 12. Why this fits the buildathon

Track 01 concerns AI-powered education and career intelligence, including personalized learning and student performance. Lightbulb addresses these through conversational instruction, interactive experimentation, and evidence-based understanding checks.

The idea combines patterns from the winners playbook:

- **Deep impact:** helping a learner overcome a specific conceptual barrier.
- **Deep wow:** an ordinary spoken explanation becomes a live, responsive experiment.
- **Deep technical:** multimodal reasoning, structured tool orchestration, deterministic simulations, and knowledge-state representation.
- **Voice as an interface:** natural interaction with a recognizable reactive lightbulb.
- **Computer vision:** optional interpretation of handwritten work and diagrams.
- **Agents with a twist:** an educator investigating misconceptions instead of just answering questions.
- **Spatial and interactive learning:** making abstract concepts visible and manipulable.
- **Accessibility:** multiple modes of participation and language support.

The competition is time-constrained, and no verified official scoring rubric has been established in our discussion. The playbook is a source of inspiration, not an assurance of winning.

## 13. Open questions and research gates

Before turning this concept into an MVP or PRD, we need to resolve the following:

1. Which free live audio model is actually accessible, and how much real-time usage does it allow?
2. Does an Attendee trial permit interactive audio and visual output without paid billing? Can a bot join and teach in consented test meetings?
3. Which of Google Meet, Teams, and Zoom actually work with our implementation and account permissions?
4. Which narrowly defined STEM concepts provide the best combination of demonstrability, deterministic correctness, and educational value?
5. How should a misconception hypothesis be represented, tested, revised, and connected to evidence?
6. What transfer questions and evaluation examples can show that the tutor diagnoses and teaches correctly rather than just produces attractive visuals?
7. How can the lightbulb react to actual audio amplitude and interaction state while remaining lightweight and accessible?
8. What are the relevant provider data policies, open-source licenses, hackathon originality requirements, and hosting limits?
9. How does the experience compare with existing visual tutors and adaptive learning products? What differentiation can we demonstrate rather than merely assert?
10. What should be omitted to protect the quality and reliability of the core learning experience during the hackathon?

## 14. References and inspiration

- Ved Thakar, *The Hackathon Winners Playbook: Patterns From 600+ Winning Projects* (document supplied during ideation).
- [SVC AI/ML Buildathon](https://www.svctechai.com/buildathon.html)
- [Minerva — TreeHacks 2026](https://devpost.com/software/minerva-3sj6z0)
- [Minerva source repository](https://github.com/anton-3/minerva)
- [Minerva technical retrospective](https://evanyu.dev/blog/treehacks-2026)
- [Tellavision](https://devpost.com/software/wtv)
- [Prereq](https://devpost.com/software/prereq-sg1thw)
- [Spark](https://devpost.com/software/spark-nxad1k)
- [HiveMind](https://devpost.com/software/hivemind-18cula)
- [University of Utah Minds and Machines hackathon recap](https://rai.utah.edu/minds-machines-hackathon-recap/) — AccessLens and Patient Zero
- [Gemini Live API documentation](https://ai.google.dev/gemini-api/docs/live)
- [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Attendee documentation](https://docs.attendee.dev/)
- [JSXGraph](https://jsxgraph.org/)
- [Three.js](https://threejs.org/)
- [Manim Community](https://github.com/ManimCommunity/manim)

These references record the sources and candidates discussed during ideation. They do not establish current provider entitlement, integration success, or permission to copy third-party implementation.

---

Lightbulb begins with one principle: **the goal is not to make an AI that knows the answer, but to help a student discover why the answer makes sense.**

This document captures the concept and the decisions made during ideation. MVP boundaries, formal product requirements, engineering specifications, acceptance criteria, implementation tickets, and final competition deliverables are intentionally deferred.
