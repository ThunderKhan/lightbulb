# Architecture

The sole implemented marketing route is `/`. `src/app/page.tsx` composes semantic sections; the layout provides metadata, fonts and global tokens. Shared components live in `src/components/championeffect`, typed sequences and copy in `src/data/championeffect`, local media in `public/sites/championeffect`.

The page and static sections are Server Components. Chat, role rotation, use-case reels, booking and coaching are isolated Client Components. CSS Modules scope measured geometry and keyframes; global CSS supplies the source palette, font faces and container breakpoints. Tailwind v4 and the template shadcn Base UI button remain available; bespoke marketing illustrations use readable HTML and SVG.

There are no API routes, authentication, databases or runtime secrets. Next standalone serves the frontend. Booking opens an explicitly educational dialog linking to the genuine source. It never captures data. Source sign-in and legal links remain external.

The canonical template agent workflow and configuration are preserved. Original destination Git metadata and remote are retained. Production JavaScript from the source was examined as evidence, never embedded or executed as the reconstruction.
