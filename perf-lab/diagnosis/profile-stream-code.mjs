import { execFileSync } from "node:child_process";
import { once } from "node:events";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { SourceMap } from "node:module";
import { join } from "node:path";
import { build, origin, runScenario, scenarios, throttle, withLab } from "../browser.mjs";
import { expectedHtml } from "../markdown.mjs";

const samplingIntervalUs = 1000;
const traceCategories = ["devtools.timeline", "disabled-by-default-devtools.timeline", "blink.user_timing"];
const scenario = scenarios.find(({ name }) => name === "stream-code");
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const output = "measurements/stream-code-profiles";
const machineScript = await readFile(new URL("./machine-conditions.ps1", import.meta.url), "utf8");
const conditions = () => JSON.parse(execFileSync("powershell.exe", ["-NoProfile", "-Command",
  machineScript + "\nGet-Conditions | ConvertTo-Json -Depth 6"], { encoding: "utf8" }));
const references = [
  { original: "478c2c4", branch: "diagnosis-reference" },
  { original: "c155223", branch: "diagnosis-final" },
];

function proxy(target, overrides) {
  return new Proxy(target, {
    get(object, property) {
      if (Object.hasOwn(overrides, property)) return overrides[property];
      const value = Reflect.get(object, property, object);
      return typeof value === "function" ? value.bind(object) : value;
    },
  });
}

async function profileScenario(browser, headers, controlHeaders) {
  let cdp;
  let profile;
  const trace = [];
  const scopedBrowser = proxy(browser, {
    async newContext(options) {
      const context = await browser.newContext(options);
      return proxy(context, {
        async newCDPSession(page) {
          cdp = await context.newCDPSession(page);
          return cdp;
        },
        async newPage() {
          const page = await context.newPage();
          return proxy(page, {
            async evaluate(fn, ...args) {
              const capturing = fn.name === "installObservers";
              const finishing = fn.toString().includes("window.readLab()");
              if (!finishing) {
                const result = await page.evaluate(fn, ...args);
                if (capturing) {
                  cdp.on("Tracing.dataCollected", ({ value }) => trace.push(...value));
                  await cdp.send("Tracing.start", { categories: traceCategories.join(",") });
                  await cdp.send("Profiler.enable");
                  await cdp.send("Profiler.setSamplingInterval", { interval: samplingIntervalUs });
                  await cdp.send("Profiler.start");
                }
                return result;
              }
              const result = await page.evaluate(fn, ...args);
              await page.evaluate(() => performance.mark("perf-lab-profile-end"));
              ({ profile } = await cdp.send("Profiler.stop"));
              const finished = once(cdp, "Tracing.tracingComplete");
              await cdp.send("Tracing.end");
              await finished;
              return result;
            },
          });
        },
      });
    },
  });
  const result = await runScenario(scopedBrowser, scenario, expectedHtml, { headers, controlHeaders });
  if (!result.correctness.passed) throw new Error("Profiled stream failed correctness");
  if (!profile || !trace.length) throw new Error("No CPU profile or trace captured");
  return { profile, trace, metrics: result.metrics, correctness: result.correctness };
}

const urls = new Map();
async function sourceFor({ url, lineNumber, columnNumber }) {
  if (!url.startsWith(origin + "/_next/static/")) return null;
  if (!urls.has(url)) {
    const relative = decodeURIComponent(new URL(url).pathname.slice("/_next/".length));
    const map = await readFile(join(".next", relative + ".map"), "utf8")
      .then((json) => new SourceMap(JSON.parse(json)))
      .catch(() => null);
    urls.set(url, map);
  }
  if (lineNumber < 0 || columnNumber < 0) return null;
  return urls.get(url)?.findEntry(lineNumber, columnNumber)?.originalSource ?? null;
}

function sourceCategory(source) {
  if (!source) return "unmapped";
  if (/react-syntax-highlighter|prismjs|refractor/i.test(source)) return "syntaxHighlighting";
  if (/react-markdown|remark|micromark|mdast|hast|unified|unist|rehype|vfile|trough/i.test(source)) return "markdownParsing";
  if (/react-dom|react-reconciler|scheduler/i.test(source)) return "reactRendering";
  return "frameworkOrOther";
}

function timelineCategory(name) {
  if (/^(UpdateLayoutTree|RecalculateStyles|Layout|InvalidateLayout)$/.test(name)) return "styleAndLayout";
  if (/^(Paint|PrePaint|CompositeLayers|RasterTask)$/.test(name)) return "paint";
  if (/^Scroll/.test(name)) return "scroll";
  if (/GC|GarbageCollect/.test(name)) return "garbageCollection";
  return null;
}

async function attribute(profile, trace) {
  const start = trace.find(({ name }) => name === "perf-lab-submit");
  const end = trace.find(({ name }) => name === "perf-lab-profile-end");
  if (!start || !end || end.ts <= start.ts) throw new Error("Could not delimit the stream in the trace");
  const events = trace.filter((event) => event.pid === start.pid && event.tid === start.tid &&
    event.ph === "X" && event.ts < end.ts && event.ts + event.dur > start.ts);
  const tasks = events.filter((event) => event.name === "RunTask" && event.dur >= 50000)
    .sort((a, b) => a.ts - b.ts)
    .filter((task, index, all) => !all.some((outer, i) => i < index &&
      outer.ts <= task.ts && outer.ts + outer.dur >= task.ts + task.dur));
  if (!tasks.length) throw new Error("No renderer main-thread long tasks in the trace");
  const timeline = events.map((event) => ({ ...event, category: timelineCategory(event.name) }))
    .filter(({ category }) => category);
  const nodes = new Map();
  const parents = new Map();
  for (const node of profile.nodes) {
    nodes.set(node.id, await sourceFor(node.callFrame).then((source) => ({
      category: node.callFrame.functionName === "(garbage collector)" ? "garbageCollection" : sourceCategory(source),
    })));
    for (const child of node.children ?? []) parents.set(child, node.id);
  }
  const selfUs = {};
  const inclusiveUs = {};
  let time = profile.startTime;
  let coveredUs = 0;
  for (let index = 0; index < profile.samples.length; index++) {
    const delta = profile.timeDeltas[index];
    time += delta;
    const point = time - delta / 2;
    if (point < start.ts || point >= end.ts) continue;
    const task = tasks.find((event) => point >= event.ts && point < event.ts + event.dur);
    if (!task) continue;
    const weight = Math.max(0, Math.min(time, end.ts, task.ts + task.dur) -
      Math.max(time - delta, start.ts, task.ts));
    coveredUs += weight;
    const id = profile.samples[index];
    const browserWork = timeline.filter((event) => point >= event.ts && point < event.ts + event.dur)
      .sort((a, b) => a.dur - b.dur)[0]?.category;
    const category = browserWork ?? nodes.get(id)?.category ?? "unmapped";
    selfUs[category] = (selfUs[category] ?? 0) + weight;
    const stack = new Set([category]);
    for (let frame = id; frame !== undefined; frame = parents.get(frame)) {
      stack.add(nodes.get(frame)?.category ?? "unmapped");
    }
    for (const item of stack) inclusiveUs[item] = (inclusiveUs[item] ?? 0) + weight;
  }
  if (!coveredUs) throw new Error("CPU samples did not overlap trace long tasks");
  const longTaskUs = tasks.reduce((sum, task) => sum + Math.min(task.ts + task.dur, end.ts) -
    Math.max(task.ts, start.ts), 0);
  return { longTaskUs, coveredUs, unattributedUs: Math.max(0, longTaskUs - coveredUs), selfUs, inclusiveUs };
}

const initialBranch = git("branch", "--show-current");
if (!initialBranch || git("status", "--porcelain")) throw new Error("Start on a clean named branch");
const repetitions = Number(process.argv[2] ?? 5);
if (!Number.isSafeInteger(repetitions) || repetitions < 1 || repetitions > 5) throw new Error("Invalid repeat count");
const tag = repetitions === 5 ? "controlled" : "smoke";
await mkdir(output, { recursive: true });
process.env.PERF_LAB_SOURCEMAPS = "1";
try {
  for (let repetition = 1; repetition <= repetitions; repetition++) {
    for (const { original, branch } of references) {
      const file = join(output, `${tag}-${original}-${repetition}.json`);
      const sha = git("rev-parse", branch);
      git("switch", "--detach", sha);
      urls.clear();
      const base = { original, sha, repetition, samplingIntervalUs, traceCategories, throttle, scenario };
      try {
        const before = conditions();
        if (!before.acOnline || !before.acSleepDisabled || !before.screenSaverDisabled ||
            before.browsers.length || before.labListeners.length) {
          throw new Error("Machine preflight failed for profile " + original);
        }
        await build();
        const data = await withLab(async (browser, headers, controlHeaders) => {
          const { profile, trace, metrics, correctness } = await profileScenario(browser, headers, controlHeaders);
          return { chromium: browser.version(), metrics, correctness, attribution: await attribute(profile, trace) };
        });
        const after = conditions();
        await writeFile(file, JSON.stringify({ ...base, ...data, machineConditions: { before, after } }, null, 2) +
          "\n", { flag: "wx" });
        console.log("Profile saved:", original, repetition);
      } catch (error) {
        await writeFile(file + ".error.json", JSON.stringify({ ...base, error: error.message }, null, 2) + "\n");
        throw error;
      }
    }
  }
} finally {
  git("switch", initialBranch);
}
