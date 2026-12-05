import assert from "node:assert/strict";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { createMockServer, generateTokens } from "./server.mjs";

const scenarios = JSON.parse(await readFile(new URL("../scenarios.json", import.meta.url)));

test("scenario profiles generate deterministic, bounded output", () => {
  for (const scenario of scenarios) {
    const tokens = generateTokens(scenario);
    assert.equal(tokens.length, scenario.totalTokens);
    assert.deepEqual(tokens, generateTokens(scenario));
    assert.notDeepEqual(tokens, generateTokens({ ...scenario, seed: scenario.seed + 1 }));
    if (scenario.profile === "code") {
      assert.ok((tokens.join("").match(/^```\w+/gm) ?? []).length >= 12);
    }
  }
});

test("mock serves history, SSE completion, and deterministic stream errors", async (t) => {
  const scenario = { ...scenarios[0], totalTokens: 8, firstChunkMs: 1, tokensPerSecond: 1000 };
  const controlToken = "a".repeat(64);
  const server = createMockServer(scenario, { controlToken }).listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");
  const origin = "http://127.0.0.1:" + server.address().port;
  const headers = { Authorization: "Bearer perf-lab-local-session", "Content-Type": "application/json" };
  const controlHeaders = { Authorization: "Bearer " + controlToken };
  const conversations = origin + "/api/v1/chat/conversations";
  const history = await fetch(conversations + "/history/messages?limit=100", { headers });
  const items = await history.json();
  assert.equal(items.length, 100);
  assert.equal(items[99].role, "assistant");
  const page = await fetch(conversations + "/history/messages?limit=2&before=" + items[4].created_at, { headers });
  assert.deepEqual((await page.json()).map(({ id }) => id), ["history-2", "history-3"]);

  const post = (url, body) => fetch(url, { method: "POST", headers, body: JSON.stringify(body) });
  const send = () => post(conversations + "/empty/messages", { content: "Start" });
  const response = await send();
  assert.match(response.headers.get("content-type"), /^text\/event-stream/);
  const events = (await response.text()).trim().split("\n\n");
  assert.equal(events.pop(), "data: [DONE]");
  assert.equal(events.map((event) => JSON.parse(event.slice(6)).text).join(""), generateTokens(scenario).join(""));
  const status = (headers) => fetch(origin + "/lab/status", { headers });
  const reset = (headers) => fetch(origin + "/lab/scenario", {
    method: "POST", headers, body: JSON.stringify({ ...scenario, errorAfterChunks: 1 }),
  });
  const completed = await status(controlHeaders);
  assert.equal(completed.status, 200);
  const { finishedAt } = await completed.json();
  assert.ok(finishedAt);

  for (const unauthorized of [{}, { Authorization: "Bearer " + "b".repeat(64) }, headers]) {
    assert.equal((await status(unauthorized)).status, 401);
    assert.equal((await reset(unauthorized)).status, 401);
  }
  assert.equal((await (await status(controlHeaders)).json()).finishedAt, finishedAt);
  assert.equal((await reset(controlHeaders)).status, 200);
  assert.equal((await (await status(controlHeaders)).json()).finishedAt, null);
  assert.match(await (await send()).text(), /data: \{"error":"Mock stream error"\}/);
});
