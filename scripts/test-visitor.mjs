/**
 * Uses the site like a visitor: starts on the home page at phone, tablet and
 * desktop size and taps every menu item and main button. The AI is replaced
 * with fixed answers, so it costs nothing to run.
 *
 *   bun run build && bun run preview
 *   bun run test:visitor                      (or add another address at the end)
 *
 * It uses the Chrome on your computer. Set CHROME_PATH to use another one.
 */
import { chromium } from "playwright-core";

const site = process.argv[2] ?? "http://localhost:4173";
const SIZES = [
  { name: "phone", width: 390, height: 844, touch: true },
  { name: "tablet", width: 768, height: 1024, touch: true },
  { name: "laptop", width: 1280, height: 720, touch: false },
  { name: "desktop", width: 1440, height: 900, touch: false },
];
// A 1x1 white PNG
const IMAGE = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==";
const HOME = "#hero";
const PAGES = {
  "Rent Check": "#rent-check",
  "Widgets Demo": "#style-cards >> visible=true",
  "Get Started": "input[type=file]",
};

let failed = 0;
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH, args: ["--no-sandbox"] }
    : { channel: "chrome" }
);

for (const { name, width, height, touch } of SIZES) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch });
  await context.route("**/api/ask", (route) =>
    route.fulfill({ json: { answer: "Test answer.", sources: [], status: "covered" } })
  );
  await context.route("**/api/message", (route) =>
    route.fulfill({
      json: { currentRent: 60000, newRent: 80000, percent: null, contractEnd: "2027-06-30", sentOn: "2027-01-01" },
    })
  );
  await context.route("**/api/redesign", (route) => route.fulfill({ json: { image: IMAGE } }));
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  const press = (target) => (touch ? target.tap() : target.click());
  const button = (text) => page.getByRole("button", { name: text }).first();
  const home = async () => {
    await press(page.getByRole("button", { name: "Go to home page" }));
    await page.locator(HOME).waitFor();
  };
  const menu = async (item) => {
    const toggle = page.getByRole("button", { name: "Open menu" });
    if (await toggle.isVisible()) await press(toggle);
    await press(page.locator("nav button:visible", { hasText: item }).last());
  };
  const step = async (label, run) => {
    try {
      await run();
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (extra > 0) throw new Error(`the page is ${extra}px too wide`);
      console.log(`PASS  ${name}: ${label}`);
    } catch (error) {
      failed++;
      console.log(`FAIL  ${name}: ${label}\n      ${error.message.split("\n")[0]}`);
    }
  };
  const lands = (selector) =>
    page.waitForFunction((id) => Math.abs(document.querySelector(id)?.getBoundingClientRect().top ?? 1e6) < 100, selector);

  await page.goto(site, { waitUntil: "domcontentloaded" });
  await page.locator(HOME).waitFor();

  for (const [item, target] of Object.entries(PAGES)) {
    await step(`menu > ${item}`, async () => {
      await menu(item);
      await page.locator(target).first().waitFor({ state: "attached" });
      await page.locator(HOME).waitFor({ state: "detached" });
      await home();
    });
  }
  for (const [item, target] of [["About", "#about"], ["Features", "#services"], ["Contact", "#contact"]]) {
    await step(`menu > ${item}, from home and from the rent check`, async () => {
      await menu(item);
      await lands(target);
      await menu("Rent Check");
      await page.locator("#rent-check").waitFor();
      await menu(item);
      await lands(target);
      await home();
    });
  }
  for (const [text, target] of [
    ["Check My Rent", "#rent-check"],
    ["Redesign My Garden", "input[type=file]"],
    ["Check a rent increase", "#rent-check"],
    ["Start Drafting", "input[type=file]"],
  ]) {
    await step(`home button > ${text}`, async () => {
      await press(button(text));
      await page.locator(target).waitFor({ state: "attached" });
      await page.locator(HOME).waitFor({ state: "detached" });
      await page.waitForFunction(() => window.scrollY < 5);
      await home();
    });
  }

  const result = page.locator("#rent-check h2").filter({ hasText: /look|too|check the index|increase to/i }).first();
  const says = async (text) => {
    await page.locator("#rent-check h2", { hasText: text }).waitFor();
    await result.waitFor();
  };
  await step("rent check > example, languages and copy", async () => {
    await press(button("Check My Rent"));
    await press(button("Try an example"));
    await says("Too high, and told too late");
    await press(button("العربية"));
    if ((await page.locator("#rent-reply").getAttribute("dir")) !== "rtl") throw new Error("the Arabic isn't right to left");
    await press(button("English"));
    await page.locator("#rent-reply", { hasText: "AED 89,250" }).waitFor();
    await press(button("Copy the reply"));
  });
  await step("rent check > every kind of result", async () => {
    const [current, asked] = [page.getByLabel("Rent now"), page.getByLabel("New rent asked")];
    await page.getByLabel("Day you were told").fill("2027-01-01");
    await page.getByLabel("Contract ends on").fill("2027-06-30");
    await says("This increase looks too high");
    await asked.fill("89,250");
    await says("This increase looks allowed");
    await page.getByLabel("What did it show?").selectOption("unknown");
    await says("Check the index to be sure");
    await page.getByLabel("What did it show?").selectOption("average");
    await page.getByLabel("Average rent, AED a year").fill("80000");
    await current.fill("60000");
    await asked.fill("66000");
    await says("This increase looks allowed");
    await asked.fill("60000");
    await says("There's no increase to check");
  });
  await step("rent check > paste a message and ask a question", async () => {
    await page.getByLabel("Landlord's message").fill("New rent 80,000");
    await press(button("Fill in the form"));
    await page.getByText("Filled in 4 of 4 details").waitFor();
    await press(button("Who pays for repairs?"));
    await page.getByText("Test answer.").waitFor();
  });
  await step("garden > upload, design, then the rent check", async () => {
    await menu("Get Started");
    await page.locator("input[type=file]").setInputFiles({
      name: "house.png", mimeType: "image/png", buffer: Buffer.from(IMAGE, "base64"),
    });
    await page.getByLabel(/vision/i).first().fill("A desert garden");
    await press(button("Render Vision"));
    await press(button("Check My Rent Increase"));
    await page.locator("#rent-check").waitFor();
    await home();
  });
  await step("style card > opens the garden tool with that style", async () => {
    await press(page.getByText("Try This Style").first());
    await page.locator("input[type=file]").waitFor({ state: "attached" });
  });
  await step("no script errors", async () => {
    if (errors.length) throw new Error(errors.join("; "));
  });
  await context.close();
}
await browser.close();
console.log(failed ? `${failed} failed` : "Everything passed");
process.exitCode = failed ? 1 : 0;
