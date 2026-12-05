import { origin, restrictLabRequests, withLab } from "./browser.mjs";

await withLab(async (browser, headers) => {
  const context = await browser.newContext();
  await restrictLabRequests(context, headers);
  const page = await context.newPage();
  await page.goto(origin + "/chat/empty");
  await page.waitForEvent("close", { timeout: 0 });
}, { headed: true });
