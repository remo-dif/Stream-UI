# Closed code fence reuse

Prism replayed unchanged language-and-code inputs on successive Markdown
updates. Instrumenting Refractor in Chromium recorded 256 grammar calls
across the 12 tracked inputs on the previous renderer and 13 with the fix.
The count groups by language and code, so identical blocks share a counter.
All 20 streaming prefixes and the completed message produced identical HTML.
See the [instrumented replay](comparison.json).

The fix gives Markdown a stable code renderer and memoizes the highlighted
subtree on code and language. Open fences retain their existing rendering
behavior. The fix uses React reconciliation for reuse within each message.

The production benchmark alternated b0f95b3 and 9ba2f3d in A1, B1, A2, B2
order, with 15 repetitions of the existing code-stream scenario per run.
All 60 repetitions passed, including final Markdown text and highlighted
code markup checks. The builds differ only in the chat renderer. The
instrumentation was absent from both builds.

All four primary metrics had disjoint ranges favoring the fix in both
pairs. Same-commit ranges overlapped. This experiment measured code streaming
on one machine with a loopback mock backend. Other scenarios were outside
the timed runs. Machine snapshots bookend each run.

Replay with `node perf-lab/diagnosis/microbenchmark.mjs --fence-replay 9ba2f3d`.
Run the focused benchmark with
`./perf-lab/diagnosis/run-controlled.ps1 -Experiment closed-fence -FenceReference b0f95b3 -FenceCandidate 9ba2f3d`.
The [measurement protocol](../../docs/measurement-protocol.md) explains the
range comparison and metric definitions.

- [14-closed-fence-a1-b0f95b3](../14-closed-fence-a1-b0f95b3/summary.md) · [machine conditions](../14-closed-fence-a1-b0f95b3/machine-conditions.json)
- [15-closed-fence-b1-9ba2f3d](../15-closed-fence-b1-9ba2f3d/summary.md) · [machine conditions](../15-closed-fence-b1-9ba2f3d/machine-conditions.json)
- [16-closed-fence-a2-b0f95b3](../16-closed-fence-a2-b0f95b3/summary.md) · [machine conditions](../16-closed-fence-a2-b0f95b3/machine-conditions.json)
- [17-closed-fence-b2-9ba2f3d](../17-closed-fence-b2-9ba2f3d/summary.md) · [machine conditions](../17-closed-fence-b2-9ba2f3d/machine-conditions.json)

## A1 versus B1

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| stream-code | blockingMs | 9517 | 0 | -9517 | clear improvement |
| stream-code | longTaskCount | 66 | 0 | -66 | clear improvement |
| stream-code | framesAbove50Ms | 56 | 0 | -56 | clear improvement |
| stream-code | lastTextAfterServerMs | 1397.7 | 44.2 | -1353.5 | clear improvement |

## A2 versus B2

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| stream-code | blockingMs | 9475 | 0 | -9475 | clear improvement |
| stream-code | longTaskCount | 66 | 0 | -66 | clear improvement |
| stream-code | framesAbove50Ms | 57 | 0 | -57 | clear improvement |
| stream-code | lastTextAfterServerMs | 1407.1 | 44.5 | -1362.6 | clear improvement |

## A1 versus A2

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| stream-code | blockingMs | 9517 | 9475 | -42 | inconclusive |
| stream-code | longTaskCount | 66 | 66 | 0 | inconclusive |
| stream-code | framesAbove50Ms | 56 | 57 | 1 | inconclusive |
| stream-code | lastTextAfterServerMs | 1397.7 | 1407.1 | 9.4 | inconclusive |

## B1 versus B2

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| stream-code | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-code | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-code | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | lastTextAfterServerMs | 44.2 | 44.5 | 0.3 | inconclusive |
