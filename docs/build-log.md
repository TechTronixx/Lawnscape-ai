# Build log

What was done, in order.

**25 December 2026**

1. Read the code of Lawnscape AI and the Dubai demo. Lawnscape's build passes; its lint check has 1 error, in `TypewriterText.tsx`.
2. Compared free AI options. Chose Cloudflare Workers AI, because the Krea API needs a paid balance and Gemini has no free image model.
3. Wrote the merge plan and chose one Dubai villa flow over separate tabs.
4. Signed in to Cloudflare and opened the Workers AI token form.
5. Picked 10 test photos on Wikimedia Commons and downloaded 2. Wikimedia refused most of the other downloads because its policy asks automated tools for a contact.
6. Created the Cloudflare token and used it for the test only. The real app gets a new one.
7. Wrote a small Python script and redesigned the first 2 photos.
8. Wikimedia kept refusing the other downloads, so picked 8 free Unsplash photos instead.
9. Redesigned all 10 photos in 2 styles, 20 images in total. 8 of 10 passed, and the bar was 7. Chose FLUX.2 klein 4B.

**29 December 2026**

10. The friend agreed to the plan. Started a branch called `feature/dubai-villa-advisor`.
11. Built a small Cloudflare server that makes the images, so no secret key is in the browser. Removed Krea.
12. Added free limits: 2 designs per visitor and 60 per day for the site. Wrote 9 tests for the server.
13. Connected the upload page to the new server and added "Try again".
14. Replaced made-up project names, numbers and a testimonial with the real photo test results. Removed filler text and an email form that sent nothing.
15. Fixed the before and after sliders. One moved the photo while dragging and the other had its labels on the wrong sides.
16. Cloudflare's tools had changed their settings file, so moved the settings to `cloudflare.config.ts`.
17. Checked the tests, lint and build, and tried the app in a browser with a stand-in for the AI. The real AI hasn't been called through the new server yet.
18. Wrote the README, the how-it-works page, the AI choice page and the test results page.
19. Saved everything as one commit, forked the repo to `qarnov`, and pushed the branch there.
20. Read the official pages for Dubai buying rules and wrote 17 facts with links. Left out figures from the old demo that had no official source, such as rental yields.
21. Found that official golden visa pages disagree on 5 or 10 years and on loans, so the guide says so.
22. Built the question box. It only answers from the 17 facts and rejects made-up sources and numbers.
23. Built the cost calculator and the one-page brief. 28 tests pass.
24. Lowered the daily image limit from 60 to 50 to leave room for questions.
25. Tried the flow in a browser on desktop size, then shrank the window to phone size, with a stand-in for the AI. The phone menu itself was not tapped, which missed the bug in step 34. The brief prints on one page.
26. Wrote the 20-question test for the real AI. It was run in step 30.
27. Linked the GitHub copy to Cloudflare: **Workers & Pages > Create > Connect GitHub**, gave access to this repo only, build command `bun run build`, deploy command `bunx cf deploy --prebuilt`, then set the production branch to `feature/dubai-villa-advisor`.
28. Raised the per-visitor limits for a short time to run the real AI tests.
29. Turned on the free public address under **Domains** in the Worker's settings.
30. Ran 20 questions on the live app: 20 passed. Made 8 garden designs: the house stayed the same in all 8.
31. Put the visitor limits back to 2 designs and 10 questions a day.
32. Checked the app with the guidance in Cloudflare's security-audit skill, fixed 5 weak spots and updated the build tools. Details are in `docs/security.md`.
33. Added a check so only house photos and garden descriptions reach the image AI. Raised the limit for a short time, tried 12 cases on the live app (all handled correctly), then put it back to 2.
34. Fixed page buttons that did nothing on screens under 1024 px. The hidden progress dots had a `layoutId` animation that never finished, so the home page never closed. Afdhal found it with Test Companion. The bug was there before this project.
35. Fixed About, Features and Contact, which went to the wrong place when tapped from another page.
36. Tapped the menu on simulated iPhone, Android, iPad and desktop screens: 21 of 21 page changes worked. Not tested on real phones yet. Security review of the change: read by hand, nothing found, because it takes no visitor input.
37. The first pull request was merged on 30 December, before steps 34 to 36, so those went into a second one.
38. Fixed scrolling on laptop screens. After a photo was added, the page got taller but smooth scrolling kept the old limit, so "Render Vision" could sit out of reach. Checked at 7 window sizes, from 1024 x 768 to 1920 x 950. Found while recording the demo video.
39. Replaced the buying guide with a rent check, because a buying guide had little to do with the rest of the site. Afdhal chose this and asked to keep his friend's design and garden tool.
40. Checked the rent rules on official Dubai sources and wrote 19 facts with links. Left out the old two-year rule, which a 2008 law removed.
41. Built the rent check: plain arithmetic for the limit and notice date, fixed replies in English and Arabic, and AI only for reading a pasted message and answering questions.
42. Made the home page wording and examples about Dubai homes. Credited the original designer in About.
43. Wrote `bun run test:visitor`, which clicks through the site at phone, tablet, laptop and desktop sizes with a stand-in for the AI. Its first run found pages opening halfway down and menu links stopping short of their section. Fixed both, then every step passed.
44. Read the new code with Cloudflare's security guidance. The notes are in `docs/security.md`. Pushed it to its own branch, `feature/dubai-rent-checker`, so the live site didn't change.
45. Turned on **Builds for Preview branches** in Cloudflare (**Settings > Builds > Previews Base**), so a branch can be tried on the real AI before it goes live.
46. Found that test copies share the live site's daily counter. Used a separate counter on a throwaway branch for the test, so real visitors keep their free uses. The first try still used up part of that day's free questions.
47. Ran 21 questions and 8 landlord messages on the real AI: 29 of 29 passed after one fix (questions about a broken AC were refused at first).
48. Published the Dubai version on 30 December. It was merged into the original repo's `development` branch with the second pull request.
49. Rewrote the README to match the new site, with screenshots from the live site.
