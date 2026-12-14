# Highlight on close

All correctness checks passed. Code blocking time improved against both
comparators. Code long-task count, slow frames and final-text lag worsened
against the previous step. The variant remains experimental. Per the
updated instruction, subsequent steps will still be measured and reported.

## Operational reference repeat versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 286.7 | 284.4 | -2.3 | inconclusive |
| error-midstream | displayedCharsPerSecond | 418.92 | 418.56 | -0.36 | inconclusive |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 1694.6 | 275.3 | -1419.3 | clear improvement |
| history-100 | blockingMs | 13229 | 155 | -13074 | clear improvement |
| history-100 | longTaskCount | 28 | 19 | -9 | inconclusive |
| stop-midstream | firstTextMs | 282.7 | 277.8 | -4.9 | inconclusive |
| stop-midstream | displayedCharsPerSecond | 341.07 | 341.26 | 0.19 | inconclusive |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 10764 | 9563 | -1201 | clear improvement |
| stream-code | longTaskCount | 57 | 66 | 9 | worse |
| stream-code | framesAbove50Ms | 51 | 57 | 6 | inconclusive |
| stream-code | lastTextAfterServerMs | 838.1 | 1480.6 | 642.5 | worse |
| stream-mixed-fast | blockingMs | 325 | 88 | -237 | clear improvement |
| stream-mixed-fast | longTaskCount | 22 | 8 | -14 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 20 | 15 | -5 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 91.9 | 72.9 | -19 | inconclusive |
| stream-prose | firstTextMs | 290.8 | 282.1 | -8.7 | inconclusive |
| stream-prose | displayedCharsPerSecond | 374.92 | 374.79 | -0.13 | inconclusive |
| stream-prose | lastTextAfterServerMs | 14.6 | 9.8 | -4.8 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 702 | 77 | -625 | clear improvement |
| type-while-streaming | longTaskCount | 53 | 10 | -43 | clear improvement |
| type-while-streaming | framesAbove50Ms | 30 | 3 | -27 | clear improvement |
| type-while-streaming | lastTextAfterServerMs | 83.1 | 49.5 | -33.6 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 24 | 16 | -8 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 64 | 8 | inconclusive |

## Memoization repeat versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 279.6 | 284.4 | 4.8 | inconclusive |
| error-midstream | displayedCharsPerSecond | 420.59 | 418.56 | -2.03 | inconclusive |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 272.4 | 275.3 | 2.9 | inconclusive |
| history-100 | blockingMs | 170 | 155 | -15 | inconclusive |
| history-100 | longTaskCount | 22 | 19 | -3 | inconclusive |
| stop-midstream | firstTextMs | 281.1 | 277.8 | -3.3 | inconclusive |
| stop-midstream | displayedCharsPerSecond | 341.4 | 341.26 | -0.14 | inconclusive |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 10458 | 9563 | -895 | clear improvement |
| stream-code | longTaskCount | 58 | 66 | 8 | worse |
| stream-code | framesAbove50Ms | 51 | 57 | 6 | worse |
| stream-code | lastTextAfterServerMs | 720 | 1480.6 | 760.6 | worse |
| stream-mixed-fast | blockingMs | 431 | 88 | -343 | inconclusive |
| stream-mixed-fast | longTaskCount | 22 | 8 | -14 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 22 | 15 | -7 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 106.6 | 72.9 | -33.7 | inconclusive |
| stream-prose | firstTextMs | 290 | 282.1 | -7.9 | inconclusive |
| stream-prose | displayedCharsPerSecond | 375 | 374.79 | -0.21 | inconclusive |
| stream-prose | lastTextAfterServerMs | 11.9 | 9.8 | -2.1 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 168 | 77 | -91 | inconclusive |
| type-while-streaming | longTaskCount | 22 | 10 | -12 | inconclusive |
| type-while-streaming | framesAbove50Ms | 10 | 3 | -7 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 53.2 | 49.5 | -3.7 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 16 | 16 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 64 | 8 | inconclusive |
