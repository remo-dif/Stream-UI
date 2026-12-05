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

For a manual session, run the mock in one PowerShell window.

```powershell
$env:PERF_LAB = '1'
node perf-lab/mock-server/server.mjs
```

The mock uses the first entry in [scenarios.json](scenarios.json) by default.
Pass a path to a JSON object as the command argument to choose custom settings.
In a second window, build and serve the frontend on loopback.

```powershell
npm.cmd run lab:build
$env:PERF_LAB = '1'
$env:NEXT_PUBLIC_API_URL = 'http://127.0.0.1:3000'
$env:NEXT_TELEMETRY_DISABLED = '1'
node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3001
```

Open `http://127.0.0.1:3001/chat/empty` or
`http://127.0.0.1:3001/chat/history`. The latter loads the seeded history.
Stop the manual servers before measuring. The measurement command owns both
ports, creates its own production build and runs each scenario sequentially.

```powershell
npm.cmd run measure -- --label baseline
npm.cmd run measure -- --label baseline-repeat
npm.cmd run compare -- <folderA> <folderB>
```

See the [measurement protocol](../docs/measurement-protocol.md) for run
conditions and metric definitions.
