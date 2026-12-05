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
- Display rate is the final observed character count divided by the time
  between the first and last text mutations. Markdown rendering can change
  the displayed character count nonmonotonically.
- Last text after server is the last mutation time on the browser wall clock
  minus mock EOF time on the same host. Negative values are possible when
  text renders before EOF. Stopped responses may have no EOF value.
- Long tasks are entries that start during the observation window. Blocking
  time is the sum of each entry's duration above fifty milliseconds.
- Event Timing uses browser-reported input entries over the available
  threshold. Processing includes handler execution. Presentation delay is
  the difference between event duration and handler completion. Chromium
  rounds durations and may omit fast events.
- Frame cadence uses animation frame callback gaps above fifty milliseconds.
  It approximates cadence without GPU or paint instrumentation.
- Heap is Chromium's approximate reported JS heap after forced garbage
  collection.
- Correctness compares whitespace-normalized rendered Markdown text, checks
  for the expected error or stop state, and verifies the typed value. Failed
  repetitions are preserved and excluded from metric summaries.
- Bundle sizes sum deduplicated JavaScript script sources in initial route
  HTML. Gzip sizes are compressed file by file. The tagged Next.js 15 run used
  the route and layout build manifests, so bundle totals from the two
  collection methods are not directly comparable.

These are laboratory measurements on a single machine with a mock backend.
They do not estimate real provider latency. Compare both baseline folders
using `npm.cmd run compare -- <folderA> <folderB>`. Disjoint min–max ranges
are labeled clear. Overlapping ranges are inconclusive. Keep both runs.
For comparing separate commits, run the same protocol and settings at each
clean commit. Local output is ignored until explicitly added with
`git add -f -- <reviewed folders>`.
