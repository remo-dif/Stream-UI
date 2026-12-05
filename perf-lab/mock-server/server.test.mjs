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
  const server = createMockServer(scenario).listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");
  const origin = "http://127.0.0.1:" + server.address().port;
  const headers = { Authorization: "Bearer perf-lab-local-session", "Content-Type": "application/json" };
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
  assert.ok((await (await fetch(origin + "/lab/status")).json()).finishedAt);

  await post(origin + "/lab/scenario", { ...scenario, errorAfterChunks: 1 });
  assert.match(await (await send()).text(), /data: \{"error":"Mock stream error"\}/);
});
