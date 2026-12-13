import { execFileSync } from "node:child_process";
import { once } from "node:events";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import ts from "typescript";
import { generateTokens } from "../mock-server/server.mjs";
import { scenarios, throttle } from "../browser.mjs";

const require = createRequire(import.meta.url);
const { webpack } = require("next/dist/compiled/webpack/webpack");
const scenario = scenarios.find(({ name }) => name === "stream-code");
const replay = process.argv[2] === "--fence-replay";
const commits = replay
  ? { final: "c155223", ...(process.argv[3] && { candidate: process.argv[3] }) }
  : { reference: "478c2c4", final: "c155223" };
const folder = replay ? "measurements/closed-fence-replay" : "measurements/stream-code-microbenchmark";
const machineScript = await readFile(new URL("./machine-conditions.ps1", import.meta.url), "utf8");
const conditions = () => JSON.parse(execFileSync("powershell.exe", ["-NoProfile", "-Command",
  machineScript + "\nGet-Conditions | ConvertTo-Json -Depth 6"], { encoding: "utf8" }));
const before = conditions();
if (!before.acOnline || !before.acSleepDisabled || !before.screenSaverDisabled ||
    before.browsers.length || before.labListeners.length) throw new Error("Machine preflight failed");

function extractRenderer(sha, name) {
  const source = execFileSync("git", ["show", sha + ":components/chat/ChatMessage.tsx"], { encoding: "utf8" });
  const tree = ts.createSourceFile("ChatMessage.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (name === "candidate") {
    const renderer = tree.statements.filter((node) =>
      (ts.isFunctionDeclaration(node) && ["hasOpenCodeFence", "AssistantMarkdown"].includes(node.name?.text)) ||
      (ts.isVariableStatement(node) && ["StreamingMarkdownContext", "HighlightedCode", "markdownComponents"]
        .includes(node.declarationList.declarations[0].name.getText(tree))))
      .map((node) => node.getText(tree)).join("\n");
    return "const candidate = (() => {\n" + renderer + "\nreturn AssistantMarkdown; })();";
  }
  let markdown;
  function visit(node) {
    if (ts.isJsxElement(node) && node.openingElement.tagName.getText(tree) === "ReactMarkdown") {
      markdown = node.getText(tree);
    }
    ts.forEachChild(node, visit);
  }
  visit(tree);
  if (!markdown) throw new Error("ReactMarkdown JSX not found in " + sha);
  const helper = tree.statements.find((node) =>
    ts.isFunctionDeclaration(node) && node.name?.text === "hasOpenCodeFence")?.getText(tree) ?? "";
  return "const " + name + " = (() => {\n" + helper +
    "\nreturn function " + name + "({ textContent, isStreaming }) { return (" + markdown + "); }; })();";
}

const temp = await mkdtemp(join(process.cwd(), "node_modules", ".stream-code-micro-"));
const entry = join(temp, "entry.mjs");
const browserModule = fileURLToPath(new URL("./micro-browser.mjs", import.meta.url)).replaceAll("\\", "/");
const source = `
import React from "react";
import { createContext, memo, useContext } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism/index.js";
import { installMicroBenchmark } from ${JSON.stringify(browserModule)};
${replay ? "" : extractRenderer(commits.reference, "reference")}
${extractRenderer(commits.final, "final")}
${commits.candidate ? extractRenderer(commits.candidate, "candidate") : ""}
installMicroBenchmark({ ${Object.keys(commits).join(", ")} }, ${replay});
`;
await writeFile(entry, ts.transpileModule(source, {
  fileName: "entry.tsx",
  compilerOptions: { jsx: ts.JsxEmit.React, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
}).outputText);
await new Promise((resolve, reject) => {
  const compiler = webpack({
    mode: "production", entry, output: { path: temp, filename: "micro.js" },
    optimization: { minimize: false },
    performance: { hints: false },
  });
  compiler.run((error, stats) => compiler.close(() => {
    if (error || stats.hasErrors()) reject(error ?? new Error(stats.toString("errors-only")));
    else resolve();
  }));
});

const bundle = await readFile(join(temp, "micro.js"));
const server = createServer((request, response) => {
  if (request.url === "/micro.js") {
    response.writeHead(200, { "Content-Type": "application/javascript" }).end(bundle);
  } else if (request.url === "/") {
    response.writeHead(200, { "Content-Type": "text/html" })
      .end('<!doctype html><meta charset="utf-8"><div id="target"></div><script src="/micro.js"></script>');
  } else {
    response.writeHead(404).end();
  }
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const address = "http://127.0.0.1:" + server.address().port;
let browser;
let result;
try {
  browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: "block" });
  await context.route("**/*", (route) => new URL(route.request().url()).origin === address ?
    route.continue() : route.abort());
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: throttle });
  await page.goto(address);
  await page.waitForFunction(() => typeof window.runMicroBenchmark === "function", undefined, { timeout: 10000 });
  const timings = await page.evaluate((tokens) => window.runMicroBenchmark(tokens), generateTokens(scenario));
  result = { ...timings, chromium: browser.version(), throttle, scenario, commits };
} finally {
  await browser?.close();
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
}
await mkdir(folder, { recursive: true });
await writeFile(join(folder, commits.candidate ? "comparison.json" : "samples.json"), JSON.stringify({
  ...result, machineConditions: { before, after: conditions() },
}, null, 2) + "\n", { flag: "wx" });
