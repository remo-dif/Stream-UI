# Optimization log

See [Stream-UI performance results](results.md) for the complete measurement index.
The sequence resumed after the [memoization repeat](memoization-repeat.md).

Use one change per commit and rerun the documented measurement protocol after
each commit. Keep unsuccessful results. Compare ranges and classify primary
metric changes as clear, inconclusive, or worse. If a primary metric is
clearly worse, report it prominently and pause the optimization sequence.

The historical reference `ref-1` is the combined framework upgrade and
composer accessibility change. The composer was a product change outside
the original lab-only baseline scope. The historical comparison against
[baseline and repeat](../measurements/02-next16-composer-d89e6ea/comparison.md)
found overlapping ranges for the metrics available at that time. The
original baseline remains tagged `step-00-baseline`.

Use the fresh post-merge reference for the optimization sequence. This
includes the lab hardening and the same harness used for the variants.
Compare each variant to that reference and to the preceding measured step.

| Commit | Hypothesis | Measurement folder | Result |
|---|---|---|---|
| `478c2c4` | Post-merge operational reference | [optimization-reference](../measurements/03-optimization-reference-478c2c4/summary.md) | All correctness checks passed. AC connected. Exclusive machine use unconfirmed. |
| `13cf27a` | Memoize unchanged chat messages | [memoized-messages](../measurements/04-memoized-messages-13cf27a/summary.md) | **Worse on primary metrics. Sequence stopped.** Correctness passed. AC connected. Exclusive machine use unconfirmed. See the [complete comparison](optimization-summary.md). |
| `d274da9` | Highlight code when the fence closes | [highlight-on-close](../measurements/05-highlight-on-close-d274da9/comparison.md) | Correctness passed. Code blocking time improved, while code long tasks, slow frames and final-text lag worsened against the preceding run. Continued measuring as requested. |
| `13a2cc7` | Bound message updates with AI SDK throttling | [first run](../measurements/06-throttled-updates-13a2cc7/summary.md), [repeat and comparison](../measurements/07-throttled-updates-repeat-13a2cc7/comparison.md) | First run timed out during stop after a long interruption. Repeat passed correctness and showed worse primary metrics against the previous step. |
| `dbf9734` | calm-scroll | [calm-scroll](../measurements/08-calm-scroll-dbf9734/comparison.md) | All correctness checks passed. All primary ranges overlap the preceding run. Browser checks verified that streaming preserves the reader's position up-thread. |
| `091f3e9` | content-visibility | [content-visibility](../measurements/09-content-visibility-091f3e9/comparison.md) | All correctness checks passed and primary ranges overlap the preceding run. History blocking median was 431 ms, under the agreed virtualization threshold. Browser checks passed for offscreen search and reader position. |
| `c155223` | stable-transport | [stable-transport](../measurements/10-stable-transport-c155223/comparison.md) | All correctness checks passed. No primary range worsened against the preceding run. The cumulative comparison still shows regressions against the operational reference. |
