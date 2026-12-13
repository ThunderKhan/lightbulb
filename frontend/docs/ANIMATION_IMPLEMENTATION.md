# Animation implementation

See `research/championeffect/MOTION_FORENSICS.md` for the evidence and timing ledger.

`RotatingRole` uses React state, font-ready width measurement and CSS transitions. Pointer hover pauses its 2600ms interval. `HeroChat` stages a question, typing indicators and response using cancellable timers. Manual channel choice disables automatic cycling. Platform controls change the chat skin without contacting either collaboration service.

`CoachingDemo` translates the source timed state machine into a GSAP timeline. `buildWalkSchedule` determines speech, highlight, pointer, click and character events from literal copy length. DOM measurements position the ring and cursor. IntersectionObserver starts the scene; effect cleanup kills the timeline. This is time driven, not scroll scrubbed.

`UseCasesSection` repeats three copies of filtered data and animates two vertical strips, staggered by 260ms. An observer suspends advancement outside the viewport. CSS draws the strategy diagram and runs its 34-second tapes. Reveals use the measured observer threshold and 800ms CSS transition.

Motion for React supports booking entrance/presence and reduced-motion detection. Reduced motion settles chat, disables reels/tapes and presents a static coaching example. No Lenis, ScrollTrigger, Lottie, Rive or WebGL runtime was justified by source evidence.
