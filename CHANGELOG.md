# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.0.0/) and this project adheres
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- A Dubai rent check: the legal limit for an increase, the 90 days' notice, and a reply to send in English or Arabic.
- AI reads the rents and dates from a pasted landlord message. The result itself uses plain arithmetic.
- A question box that answers from 19 checked rent facts and links to the source.
- `bun run test:visitor`, which clicks through every page at phone, tablet and laptop sizes.
- A Cloudflare Worker that makes the images, with free daily limits per visitor and for the whole site.
- Real before and after examples from the photo test.
- "Try again" on the result page. Style cards and the quiz now fill in the description.
- Tests for the server, and docs for the design, the AI choice, the test and the build.

### Changed

- The home page is now about Dubai homes, with Dubai examples. The design and the garden tool stay the same.
- Images come from FLUX.2 klein 4B on Cloudflare Workers AI instead of Krea.ai.
- Hosting needs Cloudflare, because the app now has a server part.

### Fixed

- The Krea token was visible to every visitor. The app no longer needs a token.
- The before photo no longer shifts while the slider moves, and the Before and After labels match their sides.
- Choosing a style card now carries that style into the generator.
- Page buttons now work on phones and tablets, and About, Features and Contact work from every page.
- Pages open at the top, and menu links land on the right section even while photos are still loading.
- The page now scrolls all the way to "Render Vision" on laptop screens.

### Security

- The server refuses calls from other websites and very large requests, and counts limits per IPv6 network.
- Photos and descriptions are checked before the image AI runs.
- Added a content security policy and updated the build tools. See `docs/security.md`.

### Removed

- Made-up project names, usage numbers and a testimonial, plus filler text and broken or unrelated images.
- The quiz email form, which said a guide was on its way but sent nothing.
- Page addresses for a website that isn't this one. Add the real address at launch.

## [1.0.0] - 2026-07-21

First public release.

### Added

- Studio Composer — upload a site photo and draft a landscape vision with AI.
- Krea.ai image-to-image integration for photorealistic landscape renders.
- Interactive before/after comparison slider.
- UI micro-interactions: animated counter, magnetic buttons, typewriter text,
  progress dots, scroll invitation, and viewport intersection hooks.
- `useReducedMotion` hook for accessibility (respects prefers-reduced-motion).
- Responsive landing page with glassmorphism styling and Lenis smooth scroll.
- PWA manifest, favicons, sitemap, and robots.txt.

### Project

- MIT license, contributing guide, changelog, and issue templates added.
