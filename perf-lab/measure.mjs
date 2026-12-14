import { execFileSync } from "node:child_process";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import os from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { build, origin, runScenario, scenarios, throttle, withLab } from "./browser.mjs";
import { expectedHtml } from "./markdown.mjs";
import { summary } from "./results.mjs";

const git = (...arguments_) => execFileSync("git", arguments_, { encoding: "utf8" }).trim();
const label = process.argv[3];
const scenarioName = process.argv[5];
const selected = scenarioName ? scenarios.filter(({ name }) => name === scenarioName) : scenarios;
if (process.argv[2] !== "--label" || !/^[a-z0-9][a-z0-9-]*$/.test(label ?? "") ||
    (process.argv.length !== 4 && (process.argv.length !== 6 || process.argv[4] !== "--scenario" || !scenarioName)) ||
    !selected.length) {
  throw new Error("Usage: npm run measure -- --label <name> [--scenario <name>]");
}
if (git("status", "--porcelain")) throw new Error("Commit working changes before measuring");
const gitSha = git("rev-parse", "HEAD");
const json = (value) => JSON.stringify(value, null, 2) + "\n";
await build();
await mkdir("measurements", { recursive: true });
const entries = await readdir("measurements");
const index = Math.max(-1, ...entries.filter((name) => /^\d+-/.test(name)).map((name) => parseInt(name, 10))) + 1;
const folder = join("measurements", String(index).padStart(2, "0") + "-" + label + "-" + gitSha.slice(0, 7));
await mkdir(folder);

const jsonFile = async (name) => JSON.parse(await readFile(join(".next", name), "utf8"));
const routeNames = await jsonFile("app-path-routes-manifest.json");
async function writeBundle(headers) {
  const bundle = {};
  for (const [page, route] of Object.entries(routeNames).sort()) {
    if (page.endsWith("/route") || route === "/_global-error") continue;
    const html = route === "/chat/[conversationId]"
      ? await (await fetch(origin + "/chat/empty", { headers })).text()
      : await readFile(join(".next", "server", "app", route === "/" ? "index.html" : route.slice(1) + ".html"), "utf8");
    const files = [...new Set([...html.matchAll(/<script\b[^>]*\bsrc="\/_next\/(static\/[^"]+?\.js)"/g)]
      .map((match) => decodeURIComponent(match[1])))].sort();
    if (!files.length) throw new Error("No initial JS assets found for " + route);
    const assets = await Promise.all(files.map(async (name) => {
      const buffer = await readFile(join(".next", name));
      return { name, rawBytes: buffer.length, gzipBytes: gzipSync(buffer).length };
    }));
    bundle[route] = {
      rawBytes: assets.reduce((sum, asset) => sum + asset.rawBytes, 0),
      gzipBytes: assets.reduce((sum, asset) => sum + asset.gzipBytes, 0),
      assets,
    };
  }
  await writeFile(join(folder, "bundle.json"), json({ gitSha, method: "initial HTML script sources", routes: bundle }));
}

const rows = [];
await withLab(async (browser, headers, controlHeaders) => {
  await writeBundle(headers);
  const environment = {
    gitSha, date: new Date().toISOString(), node: process.version, chromium: browser.version(),
    os: { platform: os.platform(), version: os.version(), release: os.release(), arch: os.arch() },
    cpu: { model: os.cpus()[0]?.model, count: os.cpus().length }, cpuThrottle: throttle,
    acPowerEnsured: process.env.PERF_LAB_AC_CONFIRMED === "1",
    idleMachineEnsured: process.env.PERF_LAB_IDLE_CONFIRMED === "1",
  };
  for (const scenario of selected) {
    const scenarioRows = [];
    const file = scenario.name + ".repetitions.json";
    for (let repetition = 1; repetition <= 15; repetition++) {
      let result;
      try {
        result = await runScenario(browser, scenario, expectedHtml, { headers, controlHeaders });
      } catch (error) {
        result = { correctness: { passed: false, error: error.message }, metrics: {}, inputEvents: [] };
      }
      const row = { environment, scenario, repetition, ...result };
      rows.push(row);
      scenarioRows.push(row);
      await writeFile(join(folder, file), JSON.stringify(scenarioRows) + "\n");
      console.log(scenario.name, repetition, result.correctness.passed ? "passed" : JSON.stringify(result.correctness));
    }
    await writeFile(join(folder, "summary.md"), summary(rows));
  }
});
if (rows.some((row) => !row.correctness.passed)) process.exitCode = 1;
