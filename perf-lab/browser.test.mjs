import assert from "node:assert/strict";
import { origin, restrictLabRequests, runScenario, scenarios, withLab } from "./browser.mjs";
import { expectedHtml } from "./markdown.mjs";

await withLab(async (browser, headers, controlHeaders) => {
  for (const pathname of ["/chat/empty", "/api/perf-lab/session"]) {
    for (const secret of [undefined, "0".repeat(64)]) {
      const response = await fetch(origin + pathname, {
        headers: secret ? { "x-perf-lab-secret": secret } : {},
        redirect: "manual",
      });
      assert.equal(response.status, 404, pathname + " accepted a missing or incorrect secret");
    }
  }
  const session = await fetch(origin + "/api/perf-lab/session", { headers });
  assert.equal(session.status, 200);
  assert.equal(session.headers.get("cache-control"), "no-store");
  assert.notEqual((await session.json()).token, headers["x-perf-lab-secret"]);

  const context = await browser.newContext();
  try {
    await restrictLabRequests(context, headers);
    const page = await context.newPage();
    const requests = [];
    page.on("request", (request) => {
      if (request.method() === "POST" && request.url() === origin + "/api/chat") requests.push(request);
    });
    await page.goto(origin + "/chat/empty");
    await page.getByText("How can I help you?", { exact: true }).waitFor();
    const input = page.getByRole("textbox", { name: "Message", exact: true });
    await input.fill("First line");
    await input.press("End");
    await input.press("Shift+Enter");
    assert.equal(await input.inputValue(), "First line\n");
    const submissions = await input.evaluate((element) => {
      let count = 0;
      const onSubmit = (event) => {
        count++;
        event.preventDefault();
        event.stopImmediatePropagation();
      };
      element.form.addEventListener("submit", onSubmit, true);
      element.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true }));
      element.dispatchEvent(new KeyboardEvent("keydown", {
        key: "Enter", isComposing: true, bubbles: true, cancelable: true,
      }));
      element.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true }));
      element.form.removeEventListener("submit", onSubmit, true);
      return count;
    });
    assert.equal(submissions, 0, "Enter during composition submitted the form");
    assert.equal(await input.inputValue(), "First line\n");
    assert.equal(requests.length, 0);
  } finally {
    await context.close();
  }

  const scrollContext = await browser.newContext();
  try {
    await restrictLabRequests(scrollContext, headers);
    const page = await scrollContext.newPage();
    await page.goto(origin + "/chat/history");
    const messages = page.locator(".chat-prose");
    await messages.nth(49).waitFor({ state: "attached" });
    const scroll = page.locator(".overflow-y-auto").filter({ has: messages.first() }).last();
    await scroll.evaluate((element) => { element.scrollTop = 0; });
    await scroll.evaluate(() => new Promise(requestAnimationFrame));
    const input = page.getByRole("textbox", { name: "Message", exact: true });
    await input.fill("Keep my place in the history");
    await input.press("Enter");
    await messages.nth(50).waitFor({ state: "attached" });
    assert.ok(await scroll.evaluate((element) => element.scrollTop <= 64),
      "Streaming moved the reader away from the top of history");
    await page.getByRole("button", { name: "Stop generation", exact: true }).click();
    const searchText = (await messages.nth(49).locator("p").first().textContent()).slice(0, 100);
    assert.ok(await page.evaluate((query) => window.find(query, false, false, true), searchText),
      "Browser text search could not find a message outside the scroll viewport");
    const regenerate = page.getByTitle("Regenerate", { exact: true });
    const [request] = await Promise.all([
      page.waitForRequest((request) => request.url() === origin + "/api/chat" &&
        request.method() === "POST" && request.postDataJSON().trigger === "regenerate-message"),
      regenerate.click(),
    ]);
    assert.equal(request.postDataJSON().conversationId, "history");
    await page.getByRole("button", { name: "Stop generation", exact: true }).click();
  } finally {
    await scrollContext.close();
  }

  for (const name of ["stream-prose", "stream-code", "history-100", "stop-midstream", "error-midstream", "type-while-streaming"]) {
    const scenario = scenarios.find((entry) => entry.name === name);
    const result = await runScenario(browser, scenario, expectedHtml, { headers, controlHeaders });
    console.log(name, result.correctness);
    assert.ok(result.metrics.firstTextMs > 0, name + " did not render response text");
    assert.ok(result.correctness.passed, name + " failed the UI checks");
  }
  const stop = scenarios.find(({ name }) => name === "stop-midstream");
  for (const width of [390, 1280]) {
    const result = await runScenario(browser, stop, expectedHtml, { headers, controlHeaders, width, keyboard: true });
    assert.ok(result.metrics.firstTextMs > 0 && result.correctness.passed,
      "Keyboard submission and stop failed at " + width + "px");
  }
});
