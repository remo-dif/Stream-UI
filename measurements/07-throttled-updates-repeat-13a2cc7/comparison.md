# Throttled updates

This repeat passed all correctness checks. The [first run](../06-throttled-updates-13a2cc7/summary.md)
is retained with two stop timeouts and a long interruption. The repeat
shows worse primary metrics in several scenarios against the prior step.
The variant remains experimental. Subsequent steps will still be measured
as requested.

## Reference repeat versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 286.7 | 315.2 | 28.5 | worse |
| error-midstream | displayedCharsPerSecond | 418.92 | 444.08 | 25.16 | clear improvement |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 1694.6 | 340.3 | -1354.3 | clear improvement |
| history-100 | blockingMs | 13229 | 723 | -12506 | clear improvement |
| history-100 | longTaskCount | 28 | 63 | 35 | worse |
| stop-midstream | firstTextMs | 282.7 | 313.3 | 30.6 | worse |
| stop-midstream | displayedCharsPerSecond | 341.07 | 347.75 | 6.68 | clear improvement |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 10764 | 10812 | 48 | inconclusive |
| stream-code | longTaskCount | 57 | 55 | -2 | inconclusive |
| stream-code | framesAbove50Ms | 51 | 49 | -2 | inconclusive |
| stream-code | lastTextAfterServerMs | 838.1 | 1978.9 | 1140.8 | worse |
| stream-mixed-fast | blockingMs | 325 | 389 | 64 | inconclusive |
| stream-mixed-fast | longTaskCount | 22 | 24 | 2 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 20 | 16 | -4 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 91.9 | 109.3 | 17.4 | inconclusive |
| stream-prose | firstTextMs | 290.8 | 321.4 | 30.6 | inconclusive |
| stream-prose | displayedCharsPerSecond | 374.92 | 375.89 | 0.97 | clear improvement |
| stream-prose | lastTextAfterServerMs | 14.6 | 13.6 | -1 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 702 | 600 | -102 | inconclusive |
| type-while-streaming | longTaskCount | 53 | 55 | 2 | inconclusive |
| type-while-streaming | framesAbove50Ms | 30 | 33 | 3 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 83.1 | 102.5 | 19.4 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 24 | 24 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 56 | 0 | inconclusive |

## Highlight on close versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 284.4 | 315.2 | 30.8 | worse |
| error-midstream | displayedCharsPerSecond | 418.56 | 444.08 | 25.52 | clear improvement |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 275.3 | 340.3 | 65 | worse |
| history-100 | blockingMs | 155 | 723 | 568 | worse |
| history-100 | longTaskCount | 19 | 63 | 44 | worse |
| stop-midstream | firstTextMs | 277.8 | 313.3 | 35.5 | worse |
| stop-midstream | displayedCharsPerSecond | 341.26 | 347.75 | 6.48 | clear improvement |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 9563 | 10812 | 1249 | worse |
| stream-code | longTaskCount | 66 | 55 | -11 | clear improvement |
| stream-code | framesAbove50Ms | 57 | 49 | -8 | clear improvement |
| stream-code | lastTextAfterServerMs | 1480.6 | 1978.9 | 498.3 | inconclusive |
| stream-mixed-fast | blockingMs | 88 | 389 | 301 | worse |
| stream-mixed-fast | longTaskCount | 8 | 24 | 16 | worse |
| stream-mixed-fast | framesAbove50Ms | 15 | 16 | 1 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 72.9 | 109.3 | 36.4 | inconclusive |
| stream-prose | firstTextMs | 282.1 | 321.4 | 39.3 | worse |
| stream-prose | displayedCharsPerSecond | 374.79 | 375.89 | 1.1 | clear improvement |
| stream-prose | lastTextAfterServerMs | 9.8 | 13.6 | 3.8 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 77 | 600 | 523 | worse |
| type-while-streaming | longTaskCount | 10 | 55 | 45 | worse |
| type-while-streaming | framesAbove50Ms | 3 | 33 | 30 | worse |
| type-while-streaming | lastTextAfterServerMs | 49.5 | 102.5 | 53 | worse |
| type-while-streaming | inputDurationP75Ms | 16 | 24 | 8 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 64 | 56 | -8 | inconclusive |
