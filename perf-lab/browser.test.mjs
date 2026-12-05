import assert from "node:assert/strict";
import { runScenario, scenarios, withLab } from "./browser.mjs";
import { expectedHtml } from "./markdown.mjs";

await withLab(async (browser) => {
  for (const name of ["stream-code", "history-100", "stop-midstream", "error-midstream", "type-while-streaming"]) {
    const scenario = scenarios.find((entry) => entry.name === name);
    const result = await runScenario(browser, scenario, expectedHtml);
    console.log(name, result.correctness);
    assert.ok(result.metrics.firstTextMs > 0, name + " did not render response text");
    assert.ok(result.correctness.passed, name + " failed the UI checks");
  }
  const stop = scenarios.find(({ name }) => name === "stop-midstream");
  for (const width of [390, 1280]) {
    const result = await runScenario(browser, stop, expectedHtml, { width, keyboard: true });
    assert.ok(result.metrics.firstTextMs > 0 && result.correctness.passed,
      "Keyboard submission and stop failed at " + width + "px");
  }
});
