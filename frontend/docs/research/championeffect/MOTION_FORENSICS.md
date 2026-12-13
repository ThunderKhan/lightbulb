# Motion forensics

Source: https://championeffect.com/ . Evidence: `source-content.json`, `source-layout.json`, `docs/design-references/championeffect/motion/structure.json`, responsive screenshots. Genuine browser scrolling and filter interaction were exercised. Public marketing runtime was inspected outside the application to confirm timing. No GSAP/ScrollTrigger, Motion or Lenis global was detected; observed behavior is custom React timers and CSS. Absence of globals alone does not prove an entire bundle lacks a library.

| Section | Trigger / states | Timing / easing | Reverse / responsive | Reconstruction / verification |
|---|---|---|---|---|
| Role | timer; outgoing up .25em, incoming from .3em | 2600ms; out220ms, in450/600ms, delay200ms; cubic(.2,.7,.2,1) | hover pauses; reduced static | React + CSS; visible role states inspected |
| Chat | entrance; question → typing → response → next channel | 200/700/1600ms; fade10600, switch11000; messages450ms | manual channel stops cycling; Teams changes skin | cancellable timers; platform/channel browser checks |
| Reveal | viewport observer; opacity0/y18 to1/y0 | 800ms; threshold.15, bottom margin-18% | one shot; reduced immediate | IntersectionObserver; full-page captures |
| Coaching | section observer; 11 spoken steps, highlight, cursor, click, typing | starts600ms; target+500/+850/+1750;24ms/character; hold based on copy length | no pin/scrub or reverse; reduced static input example | typed GSAP schedule; ordering unit check; full cycle visual verification still limited |
| Reels | intersecting viewport; company then use case | 2800ms tick;260ms stagger;1100ms cubic(.3,.05,.2,1); reset1300ms | filtering resets; below960 company inline; reduced stops | React state/CSS; filter checks; intermediate phase comparison limited |
| Strategy | continuous horizontal text tapes | 34s linear, opposite directions | layout changes1100px; tapes hidden479px | CSS; all eight responsive captures |
| Recognition | message entrance; otherwise static | CSS message450ms | no observed complex scroll behavior | readable static chat illustration |
| Founders | reveal, LinkedIn hover | same observer; color interaction | stacked below900px | static source portraits; no invented photo morph |
| Booking | original external Cal.com overlay | not measured fully | external integration | educational dialog, intentional difference |

No evidence justified carousel, pinned scene, smooth-scroll, Lottie, Rive, canvas or WebGL dependencies. Source/local CDP screencasts with frame timestamps and sampled states at0/8/18/30seconds, including reverse-scroll captures, are now stored under `docs/qa/championeffect/motion`. Sampling is variable and encoded at5fps; exhaustive synchronized frame-by-frame matching remains unfinished.
