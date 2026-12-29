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

- The prompt now also asks the model to keep pools, driveways, stairs and railings. This newer prompt hasn't been tested on the photos yet.
- "Try again" was added, since one bad result doesn't mean the photo can't work.
- Results are labelled as an AI concept, not a building plan.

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

The website only shows results made from Unsplash photos.
