# Why this AI model

Compared on 25 December 2026. Prices and limits change, so check them again before relying on this.

The rule was that the project must cost nothing.

| Option | Verdict | Reason |
| --- | --- | --- |
| Krea.ai (version 1) | No | The API needs a paid balance |
| Google Gemini | No | No free image model, and the free tier can't be used for apps offered to people in the EEA, UK or Switzerland |
| Cloudflare Workers AI | **Yes** | 10,000 free neurons a day, and it stops at the limit instead of charging on the free plan |

The image model is `@cf/black-forest-labs/flux-2-klein-4b`. It accepts a photo as input, which is what keeps the house the same, and took under 8 seconds an image in our [test](test-results.md).

Trade-offs we accepted: photos must be shrunk below 512 x 512, so small details can be lost, and the site makes at most 50 designs a day.

## The rent questions

Reading a pasted message and answering questions both use Gemma 4 26B (`@cf/google/gemma-4-26b-a4b-it`), also on Workers AI. It reads English and Arabic, and is one of the cheaper chat models there, and Cloudflare still offers it on the free plan. Some larger models became paid-only in July 2026.

The original demo used Google Gemini with a search index (RAG). With only 19 short facts, sending all of them each time is simpler and can't miss the right one.

The rent limit itself uses no AI. The rules are a short table, so plain code gets them right every time.
