# Lawnscape AI

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![License](https://img.shields.io/github/license/TechTronixx/Lawnscape-ai)
![Issues](https://img.shields.io/github/issues/TechTronixx/Lawnscape-ai)
![Stars](https://img.shields.io/github/stars/TechTronixx/Lawnscape-ai)
![Last commit](https://img.shields.io/github/last-commit/TechTronixx/Lawnscape-ai)

Upload one photo of a house and see it with a new garden a few seconds later. The house stays the same; the ground, lawn and planting change.

Renting in Dubai? Check whether your landlord's rent increase is within the official limit, and get a reply ready to send in English or Arabic.

It runs on Cloudflare's free plan, so it costs nothing to host or use, and the AI credentials never reach the browser.

![Original photo on the left, AI desert garden on the right](docs/before-after.jpg)

*Unedited output. Left: photo by @salvomedia on Unsplash. Right: redesigned by the AI.*

## Demo

**Try it: https://lawnscape-ai.afaaqir.workers.dev**

A recorded walkthrough of version 1 is available as a [demo video](https://github.com/user-attachments/assets/2b416e44-cb42-4241-824c-b0002dcc42a8).

![Page preview](https://github.com/TechTronixx/Lawnscape-ai/blob/main/lawnscape-ss.png?raw=true)

## Features

- **Garden redesign**: upload a photo, pick one of six styles or describe your own.
- **Before and after slider**: compare the result with your photo.
- **Try again and download**: ask for another version, or save the one you like.
- **Style quiz**: five questions that suggest a garden style.
- **Dubai rent check**: compares a rent increase with the limits in Decree No. 43 of 2013 and checks the 90 days' notice. It uses plain arithmetic, not AI.
- **Paste the message**: AI reads the rents and dates from the landlord's message and fills in the form for you to check.
- **Reply to send**: a polite answer in English or Arabic, built from fixed wording.
- **Rent questions**: answers come only from 19 checked facts, with links. If it has no source, it says so.
- **Free limits built in**: 2 designs and 10 questions or messages per visitor per day, with a daily cap for the whole site.

## Design

Built to feel like a high-end Italian architectural studio rather than a generic SaaS tool. Space Grotesk for headings, Satoshi for UI, olive green (`#4A5D23`) accents on warm cream (`#F4F4F0`), with glassmorphism and smooth scrolling via Lenis.

## How it works

1. The browser shrinks your photo to 510 pixels on its longest side. The original never leaves your device.
2. A small Cloudflare Worker checks the photo and the free limits.
3. A chat model checks that the photo shows a house or garden and that the text describes a garden. Anything else is refused.
4. The Worker asks FLUX.2 klein 4B, an image model on Cloudflare Workers AI, for the redesign.
5. The browser shows the result in the slider. The app doesn't store photos or results.

More detail: [how it works](docs/how-it-works.md), [why this AI model](docs/ai-choices.md), [Dubai rent facts and sources](docs/dubai-facts.md), [test results](docs/test-results.md), [security check](docs/security.md), [build log](docs/build-log.md).

## Set up from scratch

You need [Bun](https://bun.sh), or Node 22 or newer, and a free [Cloudflare account](https://dash.cloudflare.com/sign-up).

1. Get the code:

   ```bash
   git clone https://github.com/TechTronixx/Lawnscape-ai.git
   cd Lawnscape-ai
   bun install
   ```

2. Sign in to Cloudflare. This opens your browser, and there is no key to copy:

   ```bash
   bunx cf auth login
   ```

3. Start the app and open http://localhost:5173:

   ```bash
   bun run dev
   ```

Redesigns made on your computer use your real Cloudflare AI allowance.

## Put it online

```bash
bun run deploy
```

This builds the site and publishes it to your Cloudflare account. The app needs the Worker, so it won't generate images on a host that only serves static files.

## Settings

The daily limits are in `cloudflare.config.ts`:

- `IMAGES_PER_VISITOR` (2): designs per visitor per day.
- `IMAGES_PER_DAY` (50): designs per day for everyone together.
- `QUESTIONS_PER_VISITOR` (10) and `QUESTIONS_PER_DAY` (80): the same for rent questions and pasted messages together.

Cloudflare's free plan gives 10,000 "neurons" (its AI usage unit) a day. Going by the price list, an image uses up to 126, the check before it under 10 and a question about 35, so a full day should stay near 9,600. We haven't measured real usage yet. If the allowance runs out, requests fail until it resets at 00:00 UTC. On the free plan nothing is charged.

## Development

```bash
bun run test      # server tests
bun run lint      # eslint
bun run build     # type check and production build
bun run test:visitor    # clicks through the running site at phone, tablet and laptop sizes
bun run test:questions  # asks the real AI 20 rent questions
```

Work on the `development` branch and open pull requests there. See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch workflow and review gates.

## Contributing

Pull requests are welcome. Open an [issue](https://github.com/TechTronixx/Lawnscape-ai/issues) first to discuss major changes, and read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting.

## Limits to know about

- Results are AI concepts, not building plans. In our test, 2 of 10 photos came back with the house changed.
- The rent check is general information, not legal advice. Its facts were checked on 30 December 2026 and can go out of date. The official Rental Index has the final word on the average rent.
- The Arabic replies have not been checked by a native speaker yet.
- A shrunken copy of the photo, your description, your questions and any message you paste are sent to Cloudflare Workers AI.
- The software is provided "AS IS", without warranty of any kind.

## Photo credits

Palm Jumeirah villas: ["Jumeirah Palm-Dubai4052"](https://commons.wikimedia.org/wiki/File:Jumeirah_Palm-Dubai4052.JPG) by Diego Delso, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The versions with a new garden were made with AI and are shared under the same licence.

From Unsplash: pool villa by @salvomedia, backyard with pergola by @alef_visuals, red brick house by @rstar50.

## License

[MIT](LICENSE) — Copyright (c) 2026 TechTronixx.
