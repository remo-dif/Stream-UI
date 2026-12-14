# Throttle ablation

The runs alternated final code and the single-change no-throttle branch.
All 420 correctness checks passed. No primary range separated between the
two throttled runs.

**Confirmed under these lab conditions:** removing throttling improved time
to first text for stop and injected error in both pairs. The remaining
primary metrics do not show a replicated clear difference. Long-history
first text improved only in the second pair. Fast mixed slow-frame count,
a secondary metric for this experiment, worsened in both pairs.

The per-run `machine-conditions.json` files record power, sleep, screen
saver, detected browsers, and process snapshots with sampled CPU. These
checks do not establish exclusive use throughout a run. Keep both pairs
and keep the candidate experimental.

- [A1](../10-throttle-ablation-a1-c155223/summary.md) · [machine conditions](../10-throttle-ablation-a1-c155223/machine-conditions.json)
- [B1](../11-throttle-ablation-b1-5a93cd6/summary.md) · [machine conditions](../11-throttle-ablation-b1-5a93cd6/machine-conditions.json)
- [A2](../12-throttle-ablation-a2-c155223/summary.md) · [machine conditions](../12-throttle-ablation-a2-c155223/machine-conditions.json)
- [B2](../13-throttle-ablation-b2-5a93cd6/summary.md) · [machine conditions](../13-throttle-ablation-b2-5a93cd6/machine-conditions.json)

## A1 versus B1

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 315.4 | 284.1 | -31.3 | clear improvement |
| history-100 | firstTextMs | 330.9 | 277.5 | -53.4 | inconclusive |
| history-100 | blockingMs | 176 | 159 | -17 | inconclusive |
| stop-midstream | firstTextMs | 309.6 | 277.9 | -31.7 | clear improvement |
| stream-code | blockingMs | 9693 | 9913 | 220 | inconclusive |
| stream-code | longTaskCount | 65 | 64 | -1 | inconclusive |
| stream-code | framesAbove50Ms | 56 | 55 | -1 | inconclusive |
| stream-code | lastTextAfterServerMs | 1506.7 | 1589.5 | 82.8 | inconclusive |
| stream-mixed-fast | blockingMs | 103 | 118 | 15 | inconclusive |
| stream-mixed-fast | longTaskCount | 11 | 12 | 1 | inconclusive |
| type-while-streaming | blockingMs | 120 | 99 | -21 | inconclusive |
| type-while-streaming | longTaskCount | 19 | 18 | -1 | inconclusive |
| type-while-streaming | framesAbove50Ms | 7 | 5 | -2 | inconclusive |

## A2 versus B2

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 315.5 | 281.5 | -34 | clear improvement |
| history-100 | firstTextMs | 337 | 279.4 | -57.6 | clear improvement |
| history-100 | blockingMs | 141 | 170 | 29 | inconclusive |
| stop-midstream | firstTextMs | 313.5 | 277.8 | -35.7 | clear improvement |
| stream-code | blockingMs | 9742 | 9784 | 42 | inconclusive |
| stream-code | longTaskCount | 66 | 65 | -1 | inconclusive |
| stream-code | framesAbove50Ms | 57 | 55 | -2 | inconclusive |
| stream-code | lastTextAfterServerMs | 1484.5 | 1614.7 | 130.2 | inconclusive |
| stream-mixed-fast | blockingMs | 114 | 116 | 2 | inconclusive |
| stream-mixed-fast | longTaskCount | 10 | 11 | 1 | inconclusive |
| type-while-streaming | blockingMs | 110 | 116 | 6 | inconclusive |
| type-while-streaming | longTaskCount | 19 | 19 | 0 | inconclusive |
| type-while-streaming | framesAbove50Ms | 5 | 7 | 2 | inconclusive |

## A1 versus A2 (same code)

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 315.4 | 315.5 | 0.1 | inconclusive |
| history-100 | firstTextMs | 330.9 | 337 | 6.1 | inconclusive |
| history-100 | blockingMs | 176 | 141 | -35 | inconclusive |
| stop-midstream | firstTextMs | 309.6 | 313.5 | 3.9 | inconclusive |
| stream-code | blockingMs | 9693 | 9742 | 49 | inconclusive |
| stream-code | longTaskCount | 65 | 66 | 1 | inconclusive |
| stream-code | framesAbove50Ms | 56 | 57 | 1 | inconclusive |
| stream-code | lastTextAfterServerMs | 1506.7 | 1484.5 | -22.2 | inconclusive |
| stream-mixed-fast | blockingMs | 103 | 114 | 11 | inconclusive |
| stream-mixed-fast | longTaskCount | 11 | 10 | -1 | inconclusive |
| type-while-streaming | blockingMs | 120 | 110 | -10 | inconclusive |
| type-while-streaming | longTaskCount | 19 | 19 | 0 | inconclusive |
| type-while-streaming | framesAbove50Ms | 7 | 5 | -2 | inconclusive |

## B1 versus B2 (same code)

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 284.1 | 281.5 | -2.6 | inconclusive |
| history-100 | firstTextMs | 277.5 | 279.4 | 1.9 | inconclusive |
| history-100 | blockingMs | 159 | 170 | 11 | inconclusive |
| stop-midstream | firstTextMs | 277.9 | 277.8 | -0.1 | inconclusive |
| stream-code | blockingMs | 9913 | 9784 | -129 | inconclusive |
| stream-code | longTaskCount | 64 | 65 | 1 | inconclusive |
| stream-code | framesAbove50Ms | 55 | 55 | 0 | inconclusive |
| stream-code | lastTextAfterServerMs | 1589.5 | 1614.7 | 25.2 | inconclusive |
| stream-mixed-fast | blockingMs | 118 | 116 | -2 | inconclusive |
| stream-mixed-fast | longTaskCount | 12 | 11 | -1 | inconclusive |
| type-while-streaming | blockingMs | 99 | 116 | 17 | inconclusive |
| type-while-streaming | longTaskCount | 18 | 19 | 1 | inconclusive |
| type-while-streaming | framesAbove50Ms | 5 | 7 | 2 | inconclusive |
