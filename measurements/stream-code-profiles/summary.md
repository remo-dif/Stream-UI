# Stream-code profile attribution

Five alternating repetitions per code state. The original source commits are
`478c2c4` and `c155223`. The source-map build commits are `035b5ba` and
`fdd3c1b` respectively. The CPU throttle was 4× and the sampling interval
was 1,000 µs. The smoke profiles are retained and excluded from aggregation.

| Bucket | Reference self share (%) | Reference inclusive (ms) | Final self share (%) | Final inclusive (ms) |
|---|---:|---:|---:|---:|
| syntaxHighlighting | 71.76 | 48457.1 | 71.41 | 48723.4 |
| reactRendering | 9.11 | 63881.0 | 9.04 | 59524.0 |
| styleAndLayout | 7.47 | 4885.5 | 7.57 | 5003.2 |
| markdownParsing | 3.96 | 2716.2 | 3.99 | 2771.0 |
| garbageCollection | 1.52 | 1001.0 | 1.45 | 956.7 |
| frameworkOrOther | 1.70 | 5832.4 | 1.48 | 1072.6 |
| paint | 0.00 | 0.0 | 0.00 | 0.0 |
| scroll | 0.00 | 0.0 | 0.00 | 0.0 |
| unmapped | 4.30 | 65326.8 | 4.91 | 65959.0 |
| unattributedUs | 0.17 | — | 0.16 | — |

Self shares use the combined duration of traced renderer main-thread tasks
of at least 50 ms, clipped to event marks. The smallest matching browser
timeline event takes precedence over the sampled source category. Library
buckets use the mapped source path. Unmapped samples lack a source mapping;
unattributed time is the remainder with no sampled interval. Inclusive
totals include stack ancestors and overlap across categories. Paint and
scroll have no assigned task samples here; activity outside these traced
tasks and activity below the sampling resolution are unmeasured.
