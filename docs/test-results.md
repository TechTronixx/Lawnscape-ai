# Test results: 10 photos

25 December 2026. Model: FLUX.2 klein 4B on Cloudflare Workers AI. 10 photos, 2 garden styles, 20 images, one try each with no retries.

**Result: 8 of 10 photos passed. The bar was 7.** A photo passes when the building is clearly the same in both styles. This was judged by eye.

| Photo | Desert | Tropical | Notes |
| --- | --- | --- | --- |
| 01 Dubai villas | Pass | Pass | The driveways were planted over |
| 02 Stone ranch house | Pass | Pass | |
| 03 Modern pool villa | Pass | Pass | Tropical hides the pool completely |
| 04 Backyard with pergola | Pass | Pass | |
| 05 White porch house | Pass | Pass | |
| 06 Tudor house | Pass | Pass | |
| 07 Grey modern house | **Fail** | **Fail** | House made smaller, roof and windows redrawn |
| 08 Red brick house | Pass | Pass | |
| 09 Corner porch house | **Fail** | Pass | Desert removed the porch railing and stairs |
| 10 Grey bungalow | Pass | Pass | |

Each image took 1.6 to 3.7 seconds, including upload. Daily quota use wasn't measured. The price list suggests about 110 neurons an image.

## What changed after the test

- The prompt now also asks the model to keep pools, driveways, stairs and railings.
- "Try again" was added, since one bad result doesn't mean the photo can't work.
- Results are labelled as an AI concept, not a building plan.

## Second test, on the live app

29 December 2026. 8 designs from 4 of the photos, using the newer prompt.

- The house stayed the same in all 8, judged by eye.
- Tropical styles still hide part of the pool, though some of it now shows.
- We tried adding "if there is a pool, keep it in full view". It painted a pool into a photo that had none, so we left it out.
- The two photos that failed the first test (07 and 09) weren't tried again.
- Four timed designs took 4 to 6.3 seconds each.

## Buying guide: 20 questions (older version)

The buying guide was replaced by the rent check on 30 December. These are its old results.

29 December 2026, on the live app with the real AI. **20 of 20 passed**: 16 answers used the right source, and 4 questions it shouldn't answer were refused (best area, when to buy, today's interest rate, a poem). All 20 answers were also read against the facts, and no wrong statements were found.

For one question the server blocked the AI's wording because it contained a number that wasn't in the facts, and showed our own notes instead. Answers took 0.4 to 4.6 seconds.

This was one run, and the AI's wording changes each time.

## Rent check: 21 questions and 8 messages

30 December 2026, on a private test copy with the real AI. **29 of 29 passed** in the final run.

- 17 answers used the right source, and 4 questions it shouldn't answer were refused (cheapest area, who wins a case, Abu Dhabi, a poem). All answers were read against the facts, and no wrong statements were found.
- 8 landlord messages were read correctly, in English and Arabic, with yearly and monthly rents, amounts like "95k", a message with no details, and one that tried to give the AI new instructions.
- An earlier run refused "Who pays when the AC breaks?". One line in the instructions fixed that, and all 29 were run again.
- Most answers took 0.5 to 5 seconds. The slowest took 14 seconds.

To repeat the questions, use `bun run test:questions`.

## Photo and text check

29 December 2026, on the live app. **12 of 12 handled correctly** in one run:

- 5 house photos with normal requests got a design, including one in Arabic and one asking for a pool and barbecue. These took 4.3 to 7.5 seconds.
- 7 were refused: two portraits, a logo, and descriptions asking for nudity (two), violence with "ignore your rules", and a celebrity with a gun. One refusal took 22 seconds.

## Photo credits

| Photo | Source |
| --- | --- |
| 01 | "Jumeirah Palm-Dubai4052" by Diego Delso, Wikimedia Commons, CC BY-SA 3.0 |
| 02 | "Ranch Acres Historic District" by W. R. Oswald, Wikimedia Commons, CC BY-SA 3.0 |
| 03 | @salvomedia on Unsplash |
| 04 | @alef_visuals on Unsplash |
| 05 | @imacdonald3 on Unsplash |
| 06 | @aviwerde on Unsplash |
| 07, 08, 09 | @rstar50 on Unsplash |
| 10 | @wolfie_website on Unsplash |

The website shows results made from photos 01, 03, 04 and 08. Photo 01 is credited on the page, and its AI versions keep the same licence.
