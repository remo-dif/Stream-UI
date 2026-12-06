# Memoization confirmation run

Both repeat runs passed all correctness checks. They used the same measured
commits, harness, and scenario settings as the original pair. AC power was
recorded. No other supported browser process was detected before either run,
but exclusive use of the machine remained unconfirmed.

The history improvements in first text and blocking time replicated. The
repeat showed a clear improvement in long-task count during typing, where the
original comparison was inconclusive. The four original clear regressions
did not replicate. They remain part of the evidence. The repeat does not
establish that the variant is regression-free. Keep the sequence stopped
pending an explicit decision about how to treat conflicting runs.

- [Reference repeat summary](../measurements/03-optimization-reference-repeat-478c2c4/summary.md)
- [Memoization repeat summary](../measurements/04-memoized-messages-repeat-13cf27a/summary.md)

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 286.7 | 279.6 | -7.1 | inconclusive |
| error-midstream | displayedCharsPerSecond | 418.92 | 420.59 | 1.67 | inconclusive |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 1694.6 | 272.4 | -1422.2 | clear improvement |
| history-100 | blockingMs | 13229 | 170 | -13059 | clear improvement |
| history-100 | longTaskCount | 28 | 22 | -6 | inconclusive |
| stop-midstream | firstTextMs | 282.7 | 281.1 | -1.6 | inconclusive |
| stop-midstream | displayedCharsPerSecond | 341.07 | 341.4 | 0.33 | inconclusive |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 10764 | 10458 | -306 | inconclusive |
| stream-code | longTaskCount | 57 | 58 | 1 | inconclusive |
| stream-code | framesAbove50Ms | 51 | 51 | 0 | inconclusive |
| stream-code | lastTextAfterServerMs | 838.1 | 720 | -118.1 | inconclusive |
| stream-mixed-fast | blockingMs | 325 | 431 | 106 | inconclusive |
| stream-mixed-fast | longTaskCount | 22 | 22 | 0 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 20 | 22 | 2 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 91.9 | 106.6 | 14.7 | inconclusive |
| stream-prose | firstTextMs | 290.8 | 290 | -0.8 | inconclusive |
| stream-prose | displayedCharsPerSecond | 374.92 | 375 | 0.08 | inconclusive |
| stream-prose | lastTextAfterServerMs | 14.6 | 11.9 | -2.7 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 702 | 168 | -534 | inconclusive |
| type-while-streaming | longTaskCount | 53 | 22 | -31 | clear improvement |
| type-while-streaming | framesAbove50Ms | 30 | 10 | -20 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 83.1 | 53.2 | -29.9 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 24 | 16 | -8 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 56 | 0 | inconclusive |
