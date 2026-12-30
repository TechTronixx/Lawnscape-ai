# Security check

29 December 2026. This review covered the server, the browser code, the settings, the packages and the Git history, using the guidance in Cloudflare's [security-audit skill](https://github.com/cloudflare/security-audit-skill). This was a focused review, not the skill's full audit, which uses many separate reviewers.

## What was already fine

- There are no accounts, payments or stored photos, so there is little to steal.
- No API key reaches the browser, and none was found in the Git history. The Worker uses a Cloudflare binding instead.
- AI answers are shown as plain text, so they can't run code on the page. The AI has no tools and can't take actions.
- The daily limits are counted one request at a time, so two people can't slip past them together.

## What was fixed

| Problem | Fix |
| --- | --- |
| Another website could call our AI from its own pages and use up the free limits | Calls from other sites are refused |
| Someone on IPv6 could change address to get new limits | The home's whole address block (a /64) counts as one visitor |
| A request could hide its size and send a very large body | Reading stops at the limit |
| A request that made the AI return nothing wasn't counted, so it could be repeated | It now counts |
| The browser had no rules about what the page may load | Added a content security policy and related headers in `public/_headers` |
| People could send any photo or text to the image AI | A chat model checks both first, and only a clear yes goes through |
| 62 known warnings in the build tools, none in the code visitors receive | Updated the packages. 5 remain, all in the code checker used by developers |

## Rent check, 30 December 2026

The new code was read by hand with the same guidance before it was pushed.

- A pasted message can contain instructions for the AI. The AI has no tools, and only numbers written in the message and real dates within 2 years get through, so the worst case is a wrong number in a form the visitor can see and correct.
- Pasted messages are limited to 1,500 characters, share the daily limit with questions, and are never stored or logged.
- The rent result and the reply are made in the browser and shown as plain text.

## What still applies

- Anyone with many internet connections can use up the free designs for the day. On Cloudflare's free plan the AI then stops until the next day, and there is no bill.
- The photo and text check is done by an AI, so it can make mistakes in both directions. Only that person sees the result, and the app doesn't store it.
- Fonts, icons and some photos load from other companies, which can see a visitor's IP address.
