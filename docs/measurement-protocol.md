# Measurement protocol

Use the commands in [the lab README](../perf-lab/README.md) from the repository root.
Start from a clean Git checkout. Connect AC power, close other browsers and
heavy programs, and keep builds and measurements sequential. After confirming
these conditions, set `PERF_LAB_AC_CONFIRMED=1` and
`PERF_LAB_IDLE_CONFIRMED=1` in the measurement shell. An unset flag records
that the corresponding condition could not be ensured.

The runner uses `next build --webpack` and `next start` with telemetry
disabled. The explicit webpack option keeps the build tooling comparable to
the tagged Next.js 15 baseline. The
build uses the Geist Latin fonts shipped with the pinned Next package so it
can run offline. The mock uses deterministic, whitespace-delimited units
instead of model tokenizer IDs. Each scenario runs fifteen times in a fresh
Chromium context and page, using fourfold CPU throttling via CDP. Mock and
frontend run on loopback, and Chromium blocks requests outside those origins.

- First text is the elapsed time between the form submit mark and the first
  mutation with nonempty assistant text in an element with layout boxes.
  This approximates when the text becomes visible and can precede paint.
  In the history scenario, the runner waits for the seeded history to mount
  before submitting. Initial history loading and rendering are excluded,
  while the cost of updating the populated list during the stream is included.
- Display rate is the final observed character count divided by the time
  between the first and last text mutations. Markdown rendering can change
  the displayed character count nonmonotonically.
- Last text after server is the last mutation time on the browser wall clock
  minus mock EOF time on the same host. Negative values are possible when
  text renders before EOF. The summary and comparator exclude this metric
  for the stop and injected-error scenarios because their termination is not
  normal EOF. Historical raw data is retained.
- `longTaskCount` counts long-task entries whose start time is between the
  submit mark and collection. `blockingMs` sums
  `max(0, duration - 50 ms)` for those entries.
- Event Timing uses browser-reported input entries over the available
  threshold. Processing includes handler execution. Presentation delay is
  the difference between event duration and handler completion. Chromium
  rounds durations and may omit fast events.
  The input duration p75 and maximum are calculated per repetition before
  comparing ranges across repetitions.
- `framesAbove50Ms` counts animation frame callback gaps strictly above
  fifty milliseconds between submission and collection.
  It approximates cadence without GPU or paint instrumentation.
- `heapBytes` is Chromium's `Runtime.getHeapUsage().usedSize` in bytes
  after `HeapProfiler.collectGarbage` completes.
- Correctness compares whitespace-normalized rendered Markdown text, checks
  for the expected error or stop state, and verifies the typed value. Failed
  repetitions are preserved and excluded from metric summaries.
- Bundle sizes sum deduplicated JavaScript script sources in initial route
  HTML. Gzip sizes are compressed file by file. The tagged Next.js 15 run used
  the route and layout build manifests, so bundle totals from the two
  collection methods are not directly comparable.

These are laboratory measurements on a single machine with a mock backend.
They do not estimate real provider latency. Compare both baseline folders
using `npm.cmd run compare -- <folderA> <folderB>`. A disjoint range is a
clear improvement or worse, according to metric direction. Overlapping
ranges are inconclusive. A failed correctness check blocks a verdict. A
missing applicable metric is unavailable and cannot support promotion.
For comparing separate commits, run the same protocol and settings at each
clean commit. Local output is ignored until explicitly added with
`git add -f -- <reviewed folders>`. New folders store one compact
repetition array per scenario. The comparison tool also reads the
historical per-repetition files.
