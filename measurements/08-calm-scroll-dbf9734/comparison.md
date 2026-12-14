# calm-scroll

All correctness checks passed. All primary ranges overlap the preceding run. Browser checks verified that streaming preserves the reader's position up-thread.

## Operational reference repeat versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 286.7 | 315.2 | 28.5 | inconclusive |
| error-midstream | displayedCharsPerSecond | 418.92 | 441.68 | 22.77 | clear improvement |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 1694.6 | 337.3 | -1357.3 | clear improvement |
| history-100 | blockingMs | 13229 | 597 | -12632 | clear improvement |
| history-100 | longTaskCount | 28 | 51 | 23 | worse |
| stop-midstream | firstTextMs | 282.7 | 317.8 | 35.1 | worse |
| stop-midstream | displayedCharsPerSecond | 341.07 | 348.69 | 7.62 | clear improvement |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 10764 | 10704 | -60 | inconclusive |
| stream-code | longTaskCount | 57 | 56 | -1 | inconclusive |
| stream-code | framesAbove50Ms | 51 | 50 | -1 | inconclusive |
| stream-code | lastTextAfterServerMs | 838.1 | 2009.6 | 1171.5 | worse |
| stream-mixed-fast | blockingMs | 325 | 280 | -45 | inconclusive |
| stream-mixed-fast | longTaskCount | 22 | 20 | -2 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 20 | 13 | -7 | clear improvement |
| stream-mixed-fast | lastTextAfterServerMs | 91.9 | 85.5 | -6.4 | inconclusive |
| stream-prose | firstTextMs | 290.8 | 314.8 | 24 | inconclusive |
| stream-prose | displayedCharsPerSecond | 374.92 | 375.78 | 0.85 | clear improvement |
| stream-prose | lastTextAfterServerMs | 14.6 | 13.1 | -1.5 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 702 | 370 | -332 | inconclusive |
| type-while-streaming | longTaskCount | 53 | 44 | -9 | inconclusive |
| type-while-streaming | framesAbove50Ms | 30 | 23 | -7 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 83.1 | 67.2 | -15.9 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 24 | 24 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 56 | 0 | inconclusive |

## Prior step versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 315.2 | 315.2 | 0 | inconclusive |
| error-midstream | displayedCharsPerSecond | 444.08 | 441.68 | -2.39 | inconclusive |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 340.3 | 337.3 | -3 | inconclusive |
| history-100 | blockingMs | 723 | 597 | -126 | inconclusive |
| history-100 | longTaskCount | 63 | 51 | -12 | inconclusive |
| stop-midstream | firstTextMs | 313.3 | 317.8 | 4.5 | inconclusive |
| stop-midstream | displayedCharsPerSecond | 347.75 | 348.69 | 0.94 | inconclusive |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 10812 | 10704 | -108 | inconclusive |
| stream-code | longTaskCount | 55 | 56 | 1 | inconclusive |
| stream-code | framesAbove50Ms | 49 | 50 | 1 | inconclusive |
| stream-code | lastTextAfterServerMs | 1978.9 | 2009.6 | 30.7 | inconclusive |
| stream-mixed-fast | blockingMs | 389 | 280 | -109 | inconclusive |
| stream-mixed-fast | longTaskCount | 24 | 20 | -4 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 16 | 13 | -3 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 109.3 | 85.5 | -23.8 | inconclusive |
| stream-prose | firstTextMs | 321.4 | 314.8 | -6.6 | inconclusive |
| stream-prose | displayedCharsPerSecond | 375.89 | 375.78 | -0.12 | inconclusive |
| stream-prose | lastTextAfterServerMs | 13.6 | 13.1 | -0.5 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 600 | 370 | -230 | inconclusive |
| type-while-streaming | longTaskCount | 55 | 44 | -11 | inconclusive |
| type-while-streaming | framesAbove50Ms | 33 | 23 | -10 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 102.5 | 67.2 | -35.3 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 24 | 24 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 56 | 0 | inconclusive |
