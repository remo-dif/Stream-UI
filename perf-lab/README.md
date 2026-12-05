# Streaming performance lab

Install the lockfile dependencies and Playwright's Chromium once.

```powershell
npm.cmd ci --no-audit
npx.cmd playwright install chromium
```

For browser behavior verification, build and run the lab checks.

```powershell
npm.cmd run lab:build
npm.cmd run lab:test
node --test perf-lab/mock-server/server.test.mjs
```

For a manual session, build and open a Chromium window managed by the runner.

```powershell
npm.cmd run lab:build
node perf-lab/open.mjs
```

The runner starts both loopback servers and supplies fresh per-run
credentials. The browser opens the empty conversation. Select **History
conversation** in the sidebar to load the seeded history. Close the window
before measuring. The mock starts with the first entry in
[scenarios.json](scenarios.json).

The measurement command starts its own servers, creates a production build
and runs each scenario sequentially.

```powershell
npm.cmd run measure -- --label baseline
npm.cmd run measure -- --label baseline-repeat
npm.cmd run compare -- <folderA> <folderB>
```

See the [measurement protocol](../docs/measurement-protocol.md) for run
conditions and metric definitions.
