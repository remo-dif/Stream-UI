import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { createMockServer } from "./mock-server/server.mjs";

const require = createRequire(import.meta.url);
export const scenarios = JSON.parse(await readFile(new URL("./scenarios.json", import.meta.url)));
export const origin = "http://127.0.0.1:3001";
const backend = "http://127.0.0.1:3000";
export const throttle = 4;

function next(command, args = [], labEnv = {}) {
  return spawn(process.execPath, [require.resolve("next/dist/bin/next"), command, ...args], {
    stdio: "inherit",
    env: {
      ...process.env,
      PERF_LAB: "1",
      NEXT_PUBLIC_API_URL: backend,
      NEXT_TELEMETRY_DISABLED: "1",
      NEXT_FONT_GOOGLE_MOCKED_RESPONSES: fileURLToPath(new URL("./google-fonts.cjs", import.meta.url)),
      ...labEnv,
    },
  });
}

export async function build() {
  const [code] = await once(next("build", ["--webpack"]), "exit");
  if (code !== 0) throw new Error("Production build failed");
}

export async function withLab(callback, { headed = false } = {}) {
  const secret = randomBytes(32).toString("hex");
  const token = randomBytes(32).toString("hex");
  const controlToken = randomBytes(32).toString("hex");
  const controlHeaders = { Authorization: "Bearer " + controlToken };
  const headers = { "x-perf-lab-secret": secret };
  const mock = createMockServer(scenarios[0], { token, controlToken });
  mock.listen(3000, "127.0.0.1");
  await once(mock, "listening");
  let app;
  let browser;
  let readiness = "no HTTP response";
  try {
    app = next("start", ["-H", "127.0.0.1", "-p", "3001"], {
      PERF_LAB_SECRET: secret, PERF_LAB_TOKEN: token,
    });
    for (let attempt = 0; ; attempt++) {
      if (app.exitCode !== null || attempt >= 120) {
        throw new Error("Production frontend failed to start (" + readiness + ")");
      }
      try {
        const response = await fetch(origin + "/chat", { headers, redirect: "manual" });
        if (response.ok) break;
        const location = response.headers.get("location");
        readiness = "HTTP " + response.status + (location ? " → " + new URL(location, origin).pathname : "");
      } catch (error) {
        readiness = error.cause?.code ?? error.message;
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
    browser = await chromium.launch({ headless: !headed });
    return await callback(browser, headers, controlHeaders);
  } finally {
    await browser?.close();
    if (app && app.exitCode === null) app.kill();
    mock.closeAllConnections();
    await new Promise((resolve) => mock.close(resolve));
  }
}

function installObservers(historyCount) {
  const selector = ".chat-prose";
  const samples = [];
  const longTasks = [];
  const events = [];
  const frames = [];
  const capture = () => {
    const nodes = document.querySelectorAll(selector);
    const node = nodes[historyCount];
    if (!node?.getClientRects().length) return;
    const value = node.textContent;
    if (!value.trim() || value === samples.at(-1)?.value) return;
    samples.push({ time: performance.now(), value });
  };
  const observer = new MutationObserver(capture);
  const longObserver = new PerformanceObserver((list) => longTasks.push(...list.getEntries().map((entry) => entry.toJSON())));
  const eventObserver = new PerformanceObserver((list) => events.push(...list.getEntries().map((entry) => entry.toJSON())));
  let lastFrame;
  let frameId;
  function frame(time) {
    if (lastFrame !== undefined) frames.push({ time, delta: time - lastFrame });
    lastFrame = time;
    frameId = requestAnimationFrame(frame);
  }
  document.querySelector("textarea").form.addEventListener("submit", () => {
    performance.mark("perf-lab-submit");
    observer.observe(document.querySelector("main") ?? document.body, {
      childList: true, subtree: true, characterData: true,
    });
    longObserver.observe({ type: "longtask" });
    eventObserver.observe({ type: "event", durationThreshold: 16 });
    frameId = requestAnimationFrame(frame);
  }, { capture: true, once: true });
  window.readLab = () => {
    const submit = performance.getEntriesByName("perf-lab-submit")[0]?.startTime;
    const ended = performance.now();
    observer.disconnect();
    longTasks.push(...longObserver.takeRecords().map((entry) => entry.toJSON()));
    events.push(...eventObserver.takeRecords().map((entry) => entry.toJSON()));
    longObserver.disconnect();
    eventObserver.disconnect();
    cancelAnimationFrame(frameId);
    return {
      submit, ended, timeOrigin: performance.timeOrigin,
      first: samples[0]?.time ?? null,
      last: samples.at(-1)?.time ?? null,
      text: samples.at(-1)?.value ?? "",
      longTasks, events, frames,
    };
  };
}

export async function restrictLabRequests(context, headers) {
  await context.route("**/*", (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === origin) {
      const needsSecret = url.pathname === "/chat" || url.pathname.startsWith("/chat/") ||
        url.pathname === "/api/perf-lab/session";
      return needsSecret ? route.continue({ headers: { ...request.headers(), ...headers } }) : route.continue();
    }
    return url.origin === backend && !url.pathname.startsWith("/lab/")
      ? route.continue()
      : route.abort();
  });
}

export async function runScenario(browser, scenario, expectedHtml, { headers, controlHeaders, width = 1280, keyboard = false }) {
  const response = await fetch(backend + "/lab/scenario", {
    method: "POST",
    headers: controlHeaders,
    body: JSON.stringify(scenario),
  });
  if (!response.ok) throw new Error(await response.text());
  const { text } = await response.json();
  const context = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: "block" });
  try {
    await restrictLabRequests(context, headers);
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    const cdp = await context.newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: throttle });
    await page.goto(origin + "/chat/" + scenario.conversationId);
    const historyCount = scenario.conversationId === "history" ? 50 : 0;
    if (historyCount) await page.waitForFunction(() => document.querySelectorAll(".chat-prose").length === 50);
    else await page.getByText("How can I help you?", { exact: true }).waitFor();
    const input = page.getByRole("textbox", { name: "Message", exact: true });
    await input.fill("Run performance lab scenario");
    await page.evaluate(installObservers, historyCount);
    const send = page.getByRole("button", { name: "Send message", exact: true });
    const stop = page.getByRole("button", { name: "Stop generation", exact: true });
    if (keyboard) await input.press("Enter");
    else await send.click();
    await stop.waitFor({ timeout: 5000 });
    if (scenario.typingText) {
      await input.pressSequentially(scenario.typingText, { delay: scenario.typingIntervalMs });
    }
    if (scenario.stopAfterMs !== null) {
      await page.waitForFunction((ms) => performance.now() -
        performance.getEntriesByName("perf-lab-submit")[0].startTime >= ms, scenario.stopAfterMs);
      await stop.click();
    }
    await stop.waitFor({ state: "hidden", timeout: 45000 });
    const data = await page.evaluate(() => window.readLab());
    const status = await fetch(backend + "/lab/status", { headers: controlHeaders });
    if (!status.ok) throw new Error("Could not read lab stream status: HTTP " + status.status);
    const { finishedAt } = await status.json();
    const message = page.locator(".chat-prose").nth(historyCount);
    const visible = await message.count() ? (await message.textContent()) ?? "" : "";
    const banner = await page.getByText("Something went wrong", { exact: false }).first().isVisible();
    const typed = await input.inputValue();
    const normalize = (value) => value.replace(/\s+/g, "");
    const { expected, codeMatches } = await page.evaluate(({ html, historyCount }) => {
      const expected = new DOMParser().parseFromString(html, "text/html").body;
      const actual = document.querySelectorAll(".chat-prose")[historyCount];
      const codeBlocks = (root) => Array.from(root?.querySelectorAll('code[class*="language-"]') ?? [],
        (block) => [block.className, block.parentElement.tagName, block.textContent,
          Array.from(block.querySelectorAll("span"), (span) => [span.textContent, span.style.color])]);
      return {
        expected: expected.textContent,
        codeMatches: JSON.stringify(codeBlocks(actual)) === JSON.stringify(codeBlocks(expected)),
      };
    }, { html: expectedHtml(text), historyCount });
    const displayedTextMatches = normalize(visible) === normalize(expected);
    const state = scenario.errorAfterChunks !== null ? banner
      : scenario.stopAfterMs !== null ? !banner && visible.length > 0 && finishedAt === null
      : !banner && displayedTextMatches && codeMatches;
    await cdp.send("HeapProfiler.collectGarbage");
    const heap = await cdp.send("Runtime.getHeapUsage");
    const withinStream = ({ startTime }) => startTime >= data.submit && startTime <= data.ended;
    const longTasks = data.longTasks.filter(withinStream);
    const inputEvents = data.events.filter((entry) => withinStream(entry) && entry.name === "input")
      .map((entry) => ({
        inputDelayMs: entry.processingStart - entry.startTime,
        processingMs: entry.processingEnd - entry.processingStart,
        presentationDelayMs: Math.max(0, entry.startTime + entry.duration - entry.processingEnd),
        durationMs: entry.duration,
      }));
    return {
      correctness: {
        passed: state && typed === scenario.typingText, state, typed, banner,
        displayedTextMatches, codeMatches, expectedCharacters: normalize(expected).length,
        displayedCharacters: normalize(visible).length,
      },
      metrics: {
        firstTextMs: data.first === null ? null : data.first - data.submit,
        displayedCharsPerSecond: data.last > data.first ? data.text.length * 1000 / (data.last - data.first) : null,
        lastTextAfterServerMs: finishedAt !== null && data.last !== null ? data.timeOrigin + data.last - finishedAt : null,
        longTaskCount: longTasks.length,
        blockingMs: longTasks.reduce((sum, task) => sum + Math.max(0, task.duration - 50), 0),
        framesAbove50Ms: data.frames.filter(({ delta }) => delta > 50).length,
        heapBytes: heap.usedSize,
      },
      inputEvents,
    };
  } finally {
    await context.close();
  }
}
