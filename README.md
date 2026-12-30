# Lawnscape AI

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![License](https://img.shields.io/github/license/TechTronixx/Lawnscape-ai)
![Issues](https://img.shields.io/github/issues/TechTronixx/Lawnscape-ai)
![Stars](https://img.shields.io/github/stars/TechTronixx/Lawnscape-ai)
![Last commit](https://img.shields.io/github/last-commit/TechTronixx/Lawnscape-ai)

Two free tools for people living in Dubai:

- **Rent check**: is my landlord's rent increase allowed, and what do I reply?
- **Garden redesign**: what would my villa look like with a new garden?

**Try it: https://lawnscape-ai.afaaqir.workers.dev** (no sign-up)

![Home page with the Check My Rent and Redesign My Garden buttons](docs/home.jpg)

## Two versions

| | Dubai version | Version 1 |
| --- | --- | --- |
| Branch | [`development`](https://github.com/TechTronixx/Lawnscape-ai/tree/development) | `main` (this one) |
| What it does | Rent check and garden redesign | Garden redesign |
| AI | Cloudflare Workers AI, free plan | Krea.ai, needs your own API token |
| See it | [Live site](https://lawnscape-ai.afaaqir.workers.dev) | [Demo video](https://github.com/TechTronixx/Lawnscape-ai/blob/main/lawnscape-demo.mp4) |

The code on this branch is still version 1. Everything below is about the Dubai version, unless it says version 1.

## Rent check

![Rent check showing an increase that is too high and was announced too late](docs/rent-check.jpg)

*The built-in example, not a real case.*

1. Paste your landlord's message, or type the details yourself. AI reads the rents and dates from the message, and you check them.
2. Look up your home in the Dubai Land Department's free [Rental Index](https://dubailand.gov.ae/en/eservices/rental-index-overview/rental-index/) and enter what it shows.
3. See if the increase is within the limits in Decree No. 43 of 2013, and if you got the 90 days' notice.
4. Copy a polite reply in English or Arabic.

You can also ask questions about renting, such as deposits, repairs or moving out. Answers come only from [19 checked facts](https://github.com/TechTronixx/Lawnscape-ai/blob/development/docs/dubai-facts.md), with links. If there is no source, it says so.

The result is plain arithmetic, not AI, and the replies use fixed wording. This is general information, not legal advice.

## Garden redesign

![Original photo on the left, AI desert garden on the right](docs/before-after.jpg)

*Unedited output. Left: photo by @salvomedia on Unsplash. Right: redesigned by the AI.*

1. Upload one photo of the house.
2. Pick a style or describe the garden you want. A short quiz on the Widgets Demo page can suggest one.
3. Drag the slider to compare before and after, then download the result or try again.

The AI changes the ground, lawn and planting, and aims to keep the house the same.

## What was merged

Both pull requests went into `development` on 30 December 2026.

**[Pull request 1](https://github.com/TechTronixx/Lawnscape-ai/pull/1): free AI on Cloudflare**

- Garden images moved from Krea.ai to Cloudflare Workers AI, so the site costs nothing to run and no key reaches the browser.
- Added daily limits, a check on every photo and description, and a security review.
- Replaced placeholder pictures and numbers with real test results.
- Added a Dubai buying guide, which the rent check later replaced.

**[Pull request 2](https://github.com/TechTronixx/Lawnscape-ai/pull/2): the Dubai rent check**

- Added the rent check, the English and Arabic replies, and the question box with 19 checked facts.
- Made the home page about Dubai homes, keeping the original design.
- Fixed page buttons that did nothing on phones, and a scrolling problem on laptops.
- Tested with the real AI: 21 rent questions and 8 landlord messages, all correct.

The [build log](https://github.com/TechTronixx/Lawnscape-ai/blob/development/docs/build-log.md) has every step.

## Design

The site should feel like a high-end Italian architecture studio, not a generic SaaS tool: Space Grotesk headings, olive green (`#4A5D23`) on warm cream (`#F4F4F0`), glass effects and smooth scrolling.

## How it works

The site is built with React, TypeScript, Vite and Tailwind CSS. A small Cloudflare Worker does the parts that need AI, so no key ever reaches the browser. It all fits Cloudflare's free plan.

| Job | Done by |
| --- | --- |
| Rent limit, notice date and reply | Plain code in the browser, no AI |
| Reading a landlord's message, answering questions, checking photos | Gemma 4 26B |
| Making the garden image | FLUX.2 klein 4B |

Your photo is shrunk in the browser first, so the original never leaves your device. The app doesn't store photos, messages or results.

More detail:

- [How it works](https://github.com/TechTronixx/Lawnscape-ai/blob/development/docs/how-it-works.md)
- [Why these AI models](https://github.com/TechTronixx/Lawnscape-ai/blob/development/docs/ai-choices.md)
- [Rent facts and sources](https://github.com/TechTronixx/Lawnscape-ai/blob/development/docs/dubai-facts.md)
- [Test results](https://github.com/TechTronixx/Lawnscape-ai/blob/development/docs/test-results.md)
- [Security check](https://github.com/TechTronixx/Lawnscape-ai/blob/development/docs/security.md)
- [Build log](https://github.com/TechTronixx/Lawnscape-ai/blob/development/docs/build-log.md)

## Run the Dubai version

You need [Bun](https://bun.sh) and a free [Cloudflare account](https://dash.cloudflare.com/sign-up).

```bash
git clone -b development https://github.com/TechTronixx/Lawnscape-ai.git
cd Lawnscape-ai
bun install
bunx cf auth login   # opens your browser, there is no key to copy
bun run dev
```

Then open http://localhost:5173. The [README on `development`](https://github.com/TechTronixx/Lawnscape-ai/blob/development/README.md) covers testing and putting it online.

## Run version 1

You need [Bun](https://bun.sh) and a [Krea.ai API token](https://www.krea.ai/settings/api-tokens).

```bash
git clone https://github.com/TechTronixx/Lawnscape-ai.git
cd Lawnscape-ai
bun install
cp .env.example .env   # then put your Krea token in .env
bun run dev
```

- Never commit `.env`.
- The token is built into the page, so anyone who opens a deployed copy can read it. Use version 1 on your own computer, or put a server in front of Krea.
- Photos and prompts go to Krea.ai, under its terms and limits.

## Free limits

They reset at 00:00 UTC, and you can change them in `cloudflare.config.ts` on `development`.

| | Per visitor a day | Whole site a day |
| --- | --- | --- |
| Garden designs | 2 | 50 |
| Rent questions and pasted messages | 10 | 80 |

Going by Cloudflare's price list, a full day stays just under the free allowance. If it runs out, the AI stops until the reset and nothing is charged.

## Good to know

- Garden images are AI concepts, not building plans. In our test, 2 of 10 photos came back with the house changed.
- The rent facts were checked on 30 December 2026 and can go out of date. The official Rental Index has the final word.
- A native speaker hasn't checked the Arabic replies yet.
- The shrunken photo, your garden description, your questions and any message you paste are sent to Cloudflare Workers AI. Remove names and phone numbers from messages first.
- The software is provided "AS IS", without warranty of any kind.

## Contributing

Work on the `development` branch and open pull requests there. [CONTRIBUTING.md](https://github.com/TechTronixx/Lawnscape-ai/blob/development/CONTRIBUTING.md) has the steps. For a big change, open an [issue](https://github.com/TechTronixx/Lawnscape-ai/issues) first.

## Credits

- [TechTronixx](https://github.com/TechTronixx) created Lawnscape AI: the idea, the design and version 1.
- [Afdhal (qarnov)](https://github.com/qarnov) added the Dubai rent check and moved the AI to Cloudflare.

### Photos

Palm Jumeirah villas: ["Jumeirah Palm-Dubai4052"](https://commons.wikimedia.org/wiki/File:Jumeirah_Palm-Dubai4052.JPG) by Diego Delso, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The versions with a new garden were made with AI and are shared under the same licence.

From Unsplash: pool villa by @salvomedia, backyard with pergola by @alef_visuals, red brick house by @rstar50.

## License

[MIT](LICENSE) — Copyright (c) 2026 TechTronixx.
