# Methodological reference review

Primary foundation: JCodesMore/ai-website-cloner-template, preserved canonical skill, Next configuration, utility/UI conventions and multistage Docker setup. Supplementary reference repositories were inspected as source text, not blindly executed.

- true-web-clone: runtime/DOM inspection and iterative screenshot comparison; MIT.
- sitecloner: media discovery and local-resource mapping; README claims MIT, standalone license not confirmed.
- webEmbedding: structured page/resource extraction; MIT. No production bundle replay adopted.
- GSAP: timeline callbacks and cleanup; standard license, not MIT. Used only for the measured coaching sequence, no unjustified ScrollTrigger.
- Motion: React presence/reduced-motion patterns; MIT. Used in booking/role components.
- Lenis: RAF lifecycle and cleanup reviewed; MIT. Rejected for runtime because native source scrolling did not justify it.
- lottie-web: animation lifecycle/destroy reviewed; MIT. No source Lottie asset observed; omitted.
- rive-react: useRive lifecycle reviewed; MIT. No source Rive asset observed; omitted.
- react-three-fiber: render-loop considerations reviewed; MIT. No source WebGL scene observed; omitted.

Official GSAP/ScrollTrigger/SplitText, Motion and Playwright inspection/trace/snapshot documentation was retrieved as methodological guidance. Source copies and revision identifiers remain in the external research scratch directory, not application dependencies. Evidence does not justify claiming original use of any of those libraries merely because they were researched.

## Repository sources

- https://github.com/JCodesMore/ai-website-cloner-template
- https://github.com/SkyNotSilent/true-web-clone
- https://github.com/Omerfaruk-aydn/sitecloner
- https://github.com/jongko54/webEmbedding
- https://github.com/greensock/GSAP
- https://github.com/motiondivision/motion
- https://github.com/darkroomengineering/lenis
- https://github.com/airbnb/lottie-web
- https://github.com/rive-app/rive-react
- https://github.com/pmndrs/react-three-fiber

No third-party cloning scripts were installed or executed. These references informed inspection, asset mapping, animation lifecycle and comparison methods; the primary framework remains the JCodesMore Next.js template.
