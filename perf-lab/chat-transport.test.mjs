import assert from "node:assert/strict";
import test from "node:test";
import { createChatTransport } from "../lib/chat-transport.ts";

test("one transport reads the current token on submit and regenerate", async (t) => {
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    requests.push({ url, options });
    return new Response("Mock response");
  });
  let token = "initial";
  const transport = createChatTransport("/api/chat", "conversation", () => token, () => {
    assert.fail("successful responses must not set the quota error");
  });
  const signal = new AbortController().signal;
  for (const trigger of ["submit-message", "regenerate-message"]) {
    const stream = await transport.sendMessages({
      chatId: "conversation", messages: [], trigger, abortSignal: signal,
    });
    await stream.cancel();
    token = "refreshed";
  }
  assert.deepEqual(requests.map(({ options }) => new Headers(options.headers).get("authorization")),
    ["Bearer initial", "Bearer refreshed"]);
  for (const { url, options } of requests) {
    assert.equal(url, "/api/chat");
    assert.equal(options.signal, signal);
    assert.equal(JSON.parse(options.body).conversationId, "conversation");
  }
  assert.equal(JSON.parse(requests[1].options.body).trigger, "regenerate-message");
});
