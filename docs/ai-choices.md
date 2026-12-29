# Why this AI model

Compared on 25 December 2026. Prices and limits change, so check them again before relying on this.

The rule was that the project must cost nothing.

| Option | Verdict | Reason |
| --- | --- | --- |
| Krea.ai (version 1) | No | The API needs a paid balance |
| Google Gemini | No | No free image model, and the free tier can't be used for apps offered to people in the EEA, UK or Switzerland |
| Cloudflare Workers AI | **Yes** | 10,000 free neurons a day, and it stops at the limit instead of charging on the free plan |

The image model is `@cf/black-forest-labs/flux-2-klein-4b`. It accepts a photo as input, which is what keeps the house the same, and took under 4 seconds an image in our [test](test-results.md).

Trade-offs we accepted: photos must be shrunk below 512 x 512, so small details can be lost, and the site makes at most 60 designs a day.
