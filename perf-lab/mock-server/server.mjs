import { createServer } from "node:http";
import { timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const prefix = "/api/v1";
const startsAt = Date.UTC(2025, 0, 1);
const stamp = (index = 0) => new Date(startsAt + index * 1000).toISOString();
const terms = ["orbit", "river", "cedar", "amber", "signal", "cloud", "field", "stone"];
const code = [
  ["js", "const value = VALUE;\nconsole.log(value);"],
  ["python", "value = VALUE\nprint(value)"],
  ["sql", "SELECT VALUE AS value;"],
  ["bash", "printf '%s\\n' VALUE"],
];

export function generateTokens({ seed, profile, totalTokens }) {
  let state = seed >>> 0;
  const next = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0);
  const paragraph = () =>
    Array.from({ length: 48 }, (_, index) =>
      terms[(next() >>> 16) % terms.length] + (index % 12 === 11 ? "." : ""),
    ).join(" ");
  let source = "";
  let tokens = [];
  for (let index = 0; tokens.length < totalTokens; index++) {
    const [language, snippet] = code[index % code.length];
    const block = "```" + language + "\n" + snippet.replace("VALUE", String(next() % 1000)) + "\n```";
    if (profile === "code") source += block + "\n\n";
    if (profile === "prose") source += paragraph() + "\n\n";
    if (profile === "mixed") {
      source += paragraph() + "\n\n- First item\n- Second item\n\n| Key | Value |\n| --- | --- |\n| Sample | " +
        index + " |\n\n" + block + "\n\n";
    }
    tokens = source.match(/\S+\s*/g) ?? [];
  }
  return tokens.slice(0, totalTokens);
}

function validate(scenario) {
  const { seed, profile, totalTokens, tokensPerChunk, tokensPerSecond,
    firstChunkMs, errorAfterChunks, abortAfterChunks } = scenario;
  const positiveInteger = (value) => Number.isSafeInteger(value) && value > 0;
  const optionalCount = (value) => value === null || positiveInteger(value);
  if (!Number.isSafeInteger(seed) || !["prose", "code", "mixed"].includes(profile) ||
      !positiveInteger(totalTokens) || !positiveInteger(tokensPerChunk) ||
      !Number.isFinite(tokensPerSecond) || tokensPerSecond <= 0 ||
      !Number.isFinite(firstChunkMs) || firstChunkMs < 0 ||
      !optionalCount(errorAfterChunks) || !optionalCount(abortAfterChunks)) {
    throw new Error("Invalid mock scenario");
  }
}

async function readJson(request) {
  let raw = "";
  for await (const chunk of request) raw += chunk;
  return JSON.parse(raw);
}

function stream(response, scenario, onFinished) {
  const tokens = generateTokens(scenario);
  const { firstChunkMs, tokensPerChunk, tokensPerSecond, errorAfterChunks, abortAfterChunks } = scenario;
  const started = performance.now();
  let offset = 0;
  let sent = 0;
  let timer;
  response.on("close", () => clearTimeout(timer));
  response.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache",
  });
  response.flushHeaders();
  function finish() {
    onFinished(Date.now());
    response.end("data: [DONE]\n\n");
  }
  function send() {
    if (response.destroyed) return;
    if (sent === abortAfterChunks) {
      onFinished(Date.now());
      response.destroy();
      return;
    }
    if (sent === errorAfterChunks) {
      onFinished(Date.now());
      response.end('data: {"error":"Mock stream error"}\n\n');
      return;
    }
    const text = tokens.slice(offset, offset + tokensPerChunk).join("");
    response.write("data: " + JSON.stringify({ text }) + "\n\n");
    offset += tokensPerChunk;
    sent++;
    if (offset >= tokens.length && sent !== errorAfterChunks && sent !== abortAfterChunks) {
      finish();
      return;
    }
    const due = started + firstChunkMs + offset / tokensPerSecond * 1000;
    timer = setTimeout(send, Math.max(0, due - performance.now()));
  }
  timer = setTimeout(send, firstChunkMs);
}

export function createMockServer(initialScenario, {
  browserOrigin = "http://127.0.0.1:3001",
  token = "perf-lab-local-session",
  controlToken,
} = {}) {
  validate(initialScenario);
  if (!controlToken || !/^[a-f0-9]{64}$/.test(controlToken) || controlToken === token) {
    throw new Error("Set a separate random mock control token");
  }
  const controlCredential = Buffer.from(controlToken, "hex");
  let scenario = initialScenario;
  let finishedAt = null;
  let generation = 0;
  let nextId = 0;
  const conversations = new Map();
  function addConversation(id, title, messages = []) {
    const conversation = { id, title, created_at: stamp(), updated_at: stamp() };
    conversations.set(id, { conversation, messages });
    return conversation;
  }
  function reset() {
    generation++;
    finishedAt = null;
    nextId = 0;
    conversations.clear();
    addConversation("empty", "Empty conversation");
    addConversation("history", "History conversation", Array.from({ length: 100 }, (_, index) => ({
      id: "history-" + index,
      role: index % 2 ? "assistant" : "user",
      content: generateTokens({ seed: index, profile: "mixed", totalTokens: 110 }).join(""),
      created_at: stamp(index),
    })));
  }
  reset();

  return createServer(async (request, response) => {
    const { pathname, searchParams } = new URL(request.url, "http://127.0.0.1");
    const { method } = request;
    response.setHeader("Access-Control-Allow-Origin", browserOrigin);
    response.setHeader("Access-Control-Allow-Headers", "authorization, content-type");
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    const json = (body, status = 200) => response.writeHead(status, {
      "Content-Type": "application/json",
    }).end(JSON.stringify(body));
    try {
      if (method === "OPTIONS") return response.writeHead(204).end();
      if (pathname.startsWith("/lab/")) {
        const supplied = /^Bearer ([a-f0-9]{64})$/.exec(request.headers.authorization ?? "")?.[1];
        if (!supplied || !timingSafeEqual(controlCredential, Buffer.from(supplied, "hex"))) {
          return json({ error: "Unauthorized" }, 401);
        }
      }
      if (pathname === "/lab/scenario" && method === "POST") {
        const proposed = await readJson(request);
        validate(proposed);
        scenario = proposed;
        reset();
        return json({ text: generateTokens(scenario).join("") });
      }
      if (pathname === "/lab/status" && method === "GET") return json({ finishedAt });
      if (request.headers.authorization !== "Bearer " + token) {
        return json({ error: "Unauthorized" }, 401);
      }
      if (pathname === prefix + "/usage/dashboard" && method === "GET") {
        return json({
          quota: { total: 1000000, used: 0, percentage: 0 },
          today: { tokens: 0 },
          last30Days: { totalTokens: 0, inputTokens: 0, outputTokens: 0, requestCount: 0 },
        });
      }
      if (pathname === prefix + "/chat/conversations") {
        if (method === "GET") return json([...conversations.values()].map(({ conversation }) => conversation));
        if (method === "POST") {
          const { title } = await readJson(request);
          return json(addConversation("new-" + ++nextId, title), 201);
        }
      }
      const match = pathname.match(/^\/api\/v1\/chat\/conversations\/([^/]+)(\/messages)?$/);
      const entry = match && conversations.get(match[1]);
      if (!entry) return json({ error: "Not found" }, 404);
      if (!match[2] && method === "GET") return json(entry.conversation);
      if (!match[2] && method === "DELETE") {
        conversations.delete(match[1]);
        return response.writeHead(204).end();
      }
      if (match[2] && method === "GET") {
        const limit = Number(searchParams.get("limit") ?? 50);
        if (!Number.isSafeInteger(limit) || limit < 1) return json({ error: "Invalid limit" }, 400);
        const before = searchParams.get("before");
        const messages = before ? entry.messages.filter(({ created_at }) => created_at < before) : entry.messages;
        return json(messages.slice(-limit));
      }
      if (match[2] && method === "POST") {
        const { content } = await readJson(request);
        if (typeof content !== "string" || !content.trim()) return json({ error: "Content required" }, 400);
        const activeGeneration = generation;
        return stream(response, scenario, (time) => {
          if (activeGeneration === generation) finishedAt = time;
        });
      }
      return json({ error: "Method not allowed" }, 405);
    } catch (error) {
      if (response.headersSent) response.destroy();
      else json({ error: error.message }, 400);
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.env.PERF_LAB !== "1") throw new Error("Set PERF_LAB=1 to run the mock");
  const source = process.argv[2] ?? new URL("../scenarios.json", import.meta.url);
  const config = JSON.parse(await readFile(source, "utf8"));
  const scenario = Array.isArray(config) ? config[0] : config;
  const port = Number(process.env.PERF_LAB_MOCK_PORT ?? 3000);
  const token = process.env.PERF_LAB_TOKEN;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) throw new Error("Set a random PERF_LAB_TOKEN");
  const controlToken = process.env.PERF_LAB_CONTROL_TOKEN;
  createMockServer(scenario, { token, controlToken }).listen(port, "127.0.0.1", () => {
    console.log("Performance lab mock listening on 127.0.0.1:" + port);
  });
}
