# Optimization campaign

All planned steps were implemented and measured on the experimental branch.
The sequence initially stopped after memoization. It resumed after the user
requested all remaining steps. Regressions from earlier runs remain in the
record.

The final code is `c155223`. Its stable-transport run is also the cumulative
measurement. The cumulative result improves long-history first text and
blocking time, and lowers blocking time in the code and fast mixed profiles.
It worsens time to first text in the stop and injected-error scenarios,
plus long-task count and final-text lag in the code profile. The cumulative
result includes the entire sequence and cannot assign a change to one step.
The full branch needs a promotion decision that accounts for these tradeoffs.

## Runs

The comparisons show each primary metric, its median and range verdict
against the operational reference repeat and the preceding measured step.
For memoization, the reference and preceding step are identical. Chat bundle
sizes are bytes from the same collector. The raw per-route assets and sizes
are in the `bundle.json` beside each summary.

| Step | Measured code | Measurement label | Results | Correct | Chat JS raw | Chat JS gzip |
|---|---|---|---|---:|---:|---:|
| Reference repeat | `478c2c4` | `optimization-reference-repeat` | [summary](../measurements/03-optimization-reference-repeat-478c2c4/summary.md), — | 105/105 | 2067356 | 634196 |
| 1 · Memoization | `13cf27a` | `memoized-messages-repeat` | [summary](../measurements/04-memoized-messages-repeat-13cf27a/summary.md), [comparison](memoization-repeat.md) | 105/105 | 2067373 | 634206 |
| 2 · Highlight on close | `d274da9` | `highlight-on-close` | [summary](../measurements/05-highlight-on-close-d274da9/summary.md), [comparison](../measurements/05-highlight-on-close-d274da9/comparison.md) | 105/105 | 2067828 | 634432 |
| 3 · Throttling | `13a2cc7` | `throttled-updates-repeat` | [summary](../measurements/07-throttled-updates-repeat-13a2cc7/summary.md), [comparison](../measurements/07-throttled-updates-repeat-13a2cc7/comparison.md) | 105/105 | 2067853 | 634448 |
| 4 · Calm scroll | `dbf9734` | `calm-scroll` | [summary](../measurements/08-calm-scroll-dbf9734/summary.md), [comparison](../measurements/08-calm-scroll-dbf9734/comparison.md) | 105/105 | 2068075 | 634516 |
| 5 · Content visibility | `091f3e9` | `content-visibility` | [summary](../measurements/09-content-visibility-091f3e9/summary.md), [comparison](../measurements/09-content-visibility-091f3e9/comparison.md) | 105/105 | 2068104 | 634532 |
| 6 · Stable transport | `c155223` | `stable-transport` | [summary](../measurements/10-stable-transport-c155223/summary.md), [comparison](../measurements/10-stable-transport-c155223/comparison.md) | 105/105 | 2068197 | 634587 |

- [Original memoization comparison](optimization-summary.md) and
  [confirmation runs](memoization-repeat.md) show which results reproduced.
- The [first throttling run](../measurements/06-throttled-updates-13a2cc7/summary.md)
  remains available with its two stop timeouts and long interruption.
- The content-visibility test stayed below the virtualization threshold,
  so list virtualization was not introduced.
- AC power was recorded in the runs listed above. Exclusive machine use
  was unconfirmed. Chromium event timing is approximate and can omit
  short events. No online provider measurements were performed.

To reproduce, start at the clean measured commit in the table, then run
`npm.cmd run measure -- --label <measurement-label>`. Use
`npm.cmd run compare -- <reference-folder> <candidate-folder>` for range
comparisons. The stable-transport check can also be run with
`node --test perf-lab/chat-transport.test.mjs`.
