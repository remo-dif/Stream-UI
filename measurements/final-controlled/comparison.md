# Controlled cumulative comparison

On December 13, 2026, the runner alternated reference commit `478c2c4`
and candidate commit `c155223`. All 420 repetitions passed correctness.
All snapshots confirmed AC power, disabled AC sleep and screen saver,
and no detected external browsers or lab listeners. These snapshots
cannot establish exclusive machine use throughout the runs.

Both cross-commit pairs reproduced improvements in long-history first
text and blocking, and in prose and stop displayed text rate. Both
pairs showed worse prose and stop first-text latency and worse code
last-text delay after server completion. Neither same-commit pairing
had disjoint primary metric ranges.

The comparisons use the [measurement protocol](../../docs/measurement-protocol.md).

- [03-final-controlled-a1-478c2c4](../03-final-controlled-a1-478c2c4/summary.md) · [machine conditions](../03-final-controlled-a1-478c2c4/machine-conditions.json)
- [10-final-controlled-b1-c155223](../10-final-controlled-b1-c155223/summary.md) · [machine conditions](../10-final-controlled-b1-c155223/machine-conditions.json)
- [11-final-controlled-a2-478c2c4](../11-final-controlled-a2-478c2c4/summary.md) · [machine conditions](../11-final-controlled-a2-478c2c4/machine-conditions.json)
- [12-final-controlled-b2-c155223](../12-final-controlled-b2-c155223/summary.md) · [machine conditions](../12-final-controlled-b2-c155223/machine-conditions.json)

## A1 versus B1

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 288.1 | 316.5 | 28.4 | inconclusive |
| error-midstream | displayedCharsPerSecond | 421.91 | 438.86 | 16.95 | inconclusive |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 1447.5 | 341.2 | -1106.3 | clear improvement |
| history-100 | blockingMs | 12441 | 107 | -12334 | clear improvement |
| history-100 | longTaskCount | 35 | 17 | -18 | inconclusive |
| stop-midstream | firstTextMs | 280.9 | 313.7 | 32.8 | worse |
| stop-midstream | displayedCharsPerSecond | 341.96 | 348.23 | 6.27 | clear improvement |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 9496 | 9644 | 148 | inconclusive |
| stream-code | longTaskCount | 67 | 67 | 0 | inconclusive |
| stream-code | framesAbove50Ms | 58 | 57 | -1 | inconclusive |
| stream-code | lastTextAfterServerMs | 606.5 | 1596.8 | 990.3 | worse |
| stream-mixed-fast | blockingMs | 79 | 76 | -3 | inconclusive |
| stream-mixed-fast | longTaskCount | 7 | 8 | 1 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 16 | 7 | -9 | clear improvement |
| stream-mixed-fast | lastTextAfterServerMs | 74.4 | 71.5 | -2.9 | inconclusive |
| stream-prose | firstTextMs | 283.6 | 316.9 | 33.3 | worse |
| stream-prose | displayedCharsPerSecond | 374.98 | 375.79 | 0.81 | clear improvement |
| stream-prose | lastTextAfterServerMs | 10.1 | 10.5 | 0.4 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 66 | 33 | -33 | inconclusive |
| type-while-streaming | longTaskCount | 12 | 9 | -3 | inconclusive |
| type-while-streaming | framesAbove50Ms | 3 | 3 | 0 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 48.2 | 48.2 | 0 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 16 | 16 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 64 | 56 | -8 | inconclusive |

## A2 versus B2

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 285.5 | 315.8 | 30.3 | worse |
| error-midstream | displayedCharsPerSecond | 418.62 | 441.42 | 22.8 | clear improvement |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 1468.5 | 337.5 | -1131 | clear improvement |
| history-100 | blockingMs | 12480 | 81 | -12399 | clear improvement |
| history-100 | longTaskCount | 35 | 11 | -24 | clear improvement |
| stop-midstream | firstTextMs | 278.3 | 309.3 | 31 | worse |
| stop-midstream | displayedCharsPerSecond | 341.36 | 347.53 | 6.17 | clear improvement |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 9578 | 9414 | -164 | inconclusive |
| stream-code | longTaskCount | 67 | 67 | 0 | inconclusive |
| stream-code | framesAbove50Ms | 58 | 57 | -1 | inconclusive |
| stream-code | lastTextAfterServerMs | 717.3 | 1408 | 690.7 | worse |
| stream-mixed-fast | blockingMs | 123 | 76 | -47 | inconclusive |
| stream-mixed-fast | longTaskCount | 9 | 7 | -2 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 15 | 6 | -9 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 72.6 | 72.8 | 0.2 | inconclusive |
| stream-prose | firstTextMs | 277.5 | 314.5 | 37 | worse |
| stream-prose | displayedCharsPerSecond | 374.93 | 375.66 | 0.73 | clear improvement |
| stream-prose | lastTextAfterServerMs | 10.1 | 9.9 | -0.2 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 67 | 22 | -45 | inconclusive |
| type-while-streaming | longTaskCount | 9 | 8 | -1 | inconclusive |
| type-while-streaming | framesAbove50Ms | 3 | 3 | 0 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 49.1 | 49.2 | 0.1 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 16 | 16 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 64 | 64 | 0 | inconclusive |

## A1 versus A2 (same commit)

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 288.1 | 285.5 | -2.6 | inconclusive |
| error-midstream | displayedCharsPerSecond | 421.91 | 418.62 | -3.29 | inconclusive |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 1447.5 | 1468.5 | 21 | inconclusive |
| history-100 | blockingMs | 12441 | 12480 | 39 | inconclusive |
| history-100 | longTaskCount | 35 | 35 | 0 | inconclusive |
| stop-midstream | firstTextMs | 280.9 | 278.3 | -2.6 | inconclusive |
| stop-midstream | displayedCharsPerSecond | 341.96 | 341.36 | -0.6 | inconclusive |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 9496 | 9578 | 82 | inconclusive |
| stream-code | longTaskCount | 67 | 67 | 0 | inconclusive |
| stream-code | framesAbove50Ms | 58 | 58 | 0 | inconclusive |
| stream-code | lastTextAfterServerMs | 606.5 | 717.3 | 110.8 | inconclusive |
| stream-mixed-fast | blockingMs | 79 | 123 | 44 | inconclusive |
| stream-mixed-fast | longTaskCount | 7 | 9 | 2 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 16 | 15 | -1 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 74.4 | 72.6 | -1.8 | inconclusive |
| stream-prose | firstTextMs | 283.6 | 277.5 | -6.1 | inconclusive |
| stream-prose | displayedCharsPerSecond | 374.98 | 374.93 | -0.05 | inconclusive |
| stream-prose | lastTextAfterServerMs | 10.1 | 10.1 | 0 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 66 | 67 | 1 | inconclusive |
| type-while-streaming | longTaskCount | 12 | 9 | -3 | inconclusive |
| type-while-streaming | framesAbove50Ms | 3 | 3 | 0 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 48.2 | 49.1 | 0.9 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 16 | 16 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 64 | 64 | 0 | inconclusive |

## B1 versus B2 (same commit)

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 316.5 | 315.8 | -0.7 | inconclusive |
| error-midstream | displayedCharsPerSecond | 438.86 | 441.42 | 2.56 | inconclusive |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 341.2 | 337.5 | -3.7 | inconclusive |
| history-100 | blockingMs | 107 | 81 | -26 | inconclusive |
| history-100 | longTaskCount | 17 | 11 | -6 | inconclusive |
| stop-midstream | firstTextMs | 313.7 | 309.3 | -4.4 | inconclusive |
| stop-midstream | displayedCharsPerSecond | 348.23 | 347.53 | -0.7 | inconclusive |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 9644 | 9414 | -230 | inconclusive |
| stream-code | longTaskCount | 67 | 67 | 0 | inconclusive |
| stream-code | framesAbove50Ms | 57 | 57 | 0 | inconclusive |
| stream-code | lastTextAfterServerMs | 1596.8 | 1408 | -188.8 | inconclusive |
| stream-mixed-fast | blockingMs | 76 | 76 | 0 | inconclusive |
| stream-mixed-fast | longTaskCount | 8 | 7 | -1 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 7 | 6 | -1 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 71.5 | 72.8 | 1.3 | inconclusive |
| stream-prose | firstTextMs | 316.9 | 314.5 | -2.4 | inconclusive |
| stream-prose | displayedCharsPerSecond | 375.79 | 375.66 | -0.13 | inconclusive |
| stream-prose | lastTextAfterServerMs | 10.5 | 9.9 | -0.6 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 33 | 22 | -11 | inconclusive |
| type-while-streaming | longTaskCount | 9 | 8 | -1 | inconclusive |
| type-while-streaming | framesAbove50Ms | 3 | 3 | 0 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 48.2 | 49.2 | 1 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 16 | 16 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 64 | 8 | inconclusive |
