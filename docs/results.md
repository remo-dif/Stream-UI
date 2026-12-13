# Stream-UI performance results

The [optimization campaign](optimization-campaign.md) documents the measured
changes and gives a per-step comparison. The [cumulative benchmark](../measurements/10-stable-transport-c155223/comparison.md)
shows improvement in long-history first text and blocking, alongside worse
code-stream final-text lag and some first-text guard metrics.

The initial memoization regressions did not replicate. The long-history
benefit did replicate, and the sequence resumed after those repeat runs.
Both pairs remain in the record. See the [confirmation report](memoization-repeat.md).

The [throttle ablation](../measurements/throttle-ablation/comparison.md) found
a replicated improvement in first-text latency for stop and injected error
when throttling was removed. Its primary blocking metrics showed no
replicated clear difference. The [source-mapped diagnosis](stream-code-diagnosis.md)
found that syntax highlighting accounted for the largest sampled share of
renderer long-task time on both builds. The [closed-fence follow-up](../measurements/closed-fence-replay/comparison.md)
confirmed repeated highlighting and tested reuse of unchanged highlighted
blocks. The fix reduced blocking, long tasks, slow frames, and final-text
delay in both controlled pairs of the code-stream scenario.

## Controlled cumulative repeat

All four controlled runs passed every correctness check. The candidate
reproduced faster first text and less blocking with long history. It also
reproduced slower first text in prose and stop scenarios and a longer delay
between server completion and the final text mutation in the code scenario.
Displayed text rate improved in prose and stop in both pairs. The
injected-error first-text slowdown separated in only one pair.

All primary metric ranges overlapped between the two runs of each commit.
See the [controlled comparison](../measurements/final-controlled/comparison.md)
for all four pairings, raw measurements, and machine-condition records.

## Measurement limits

The lab runs a local mock backend on one machine with simulated CPU
throttling. Event Timing can omit or round short events. Profiled samples
include instrumentation overhead. Per-run summaries and machine-condition
records document power, detected browsers, and the extent to which the
machine was isolated. Before-and-after snapshots do not establish exclusive
use throughout a run. Consult the [protocol](measurement-protocol.md) for
metric definitions and comparison rules.

## Measurement folders

- [00-baseline-62414ea](../measurements/00-baseline-62414ea/summary.md)
- [01-baseline-repeat-62414ea](../measurements/01-baseline-repeat-62414ea/summary.md)
- [02-next16-composer-d89e6ea](../measurements/02-next16-composer-d89e6ea/summary.md)
- [03-optimization-reference-478c2c4](../measurements/03-optimization-reference-478c2c4/summary.md)
- [03-optimization-reference-repeat-478c2c4](../measurements/03-optimization-reference-repeat-478c2c4/summary.md)
- [04-memoized-messages-13cf27a](../measurements/04-memoized-messages-13cf27a/summary.md)
- [04-memoized-messages-repeat-13cf27a](../measurements/04-memoized-messages-repeat-13cf27a/summary.md)
- [05-highlight-on-close-d274da9](../measurements/05-highlight-on-close-d274da9/summary.md)
- [06-throttled-updates-13a2cc7](../measurements/06-throttled-updates-13a2cc7/summary.md)
- [07-throttled-updates-repeat-13a2cc7](../measurements/07-throttled-updates-repeat-13a2cc7/summary.md)
- [08-calm-scroll-dbf9734](../measurements/08-calm-scroll-dbf9734/summary.md)
- [09-content-visibility-091f3e9](../measurements/09-content-visibility-091f3e9/summary.md)
- [10-stable-transport-c155223](../measurements/10-stable-transport-c155223/summary.md)
- [10-throttle-ablation-a1-c155223](../measurements/10-throttle-ablation-a1-c155223/summary.md)
- [11-throttle-ablation-b1-5a93cd6](../measurements/11-throttle-ablation-b1-5a93cd6/summary.md)
- [12-throttle-ablation-a2-c155223](../measurements/12-throttle-ablation-a2-c155223/summary.md)
- [13-throttle-ablation-b2-5a93cd6](../measurements/13-throttle-ablation-b2-5a93cd6/summary.md)
- [stream-code-microbenchmark](../measurements/stream-code-microbenchmark/summary.md)
- [stream-code-profiles](../measurements/stream-code-profiles/summary.md)
- [throttle-ablation](../measurements/throttle-ablation/comparison.md)
- [03-final-controlled-a1-478c2c4](../measurements/03-final-controlled-a1-478c2c4/summary.md)
- [10-final-controlled-b1-c155223](../measurements/10-final-controlled-b1-c155223/summary.md)
- [11-final-controlled-a2-478c2c4](../measurements/11-final-controlled-a2-478c2c4/summary.md)
- [12-final-controlled-b2-c155223](../measurements/12-final-controlled-b2-c155223/summary.md)
