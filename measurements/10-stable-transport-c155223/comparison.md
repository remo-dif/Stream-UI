# stable-transport

All correctness checks passed. No primary range worsened against the preceding run. The cumulative comparison still shows regressions against the operational reference.

## Operational reference repeat versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 286.7 | 317.1 | 30.4 | worse |
| error-midstream | displayedCharsPerSecond | 418.92 | 439.58 | 20.66 | clear improvement |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 1694.6 | 328.9 | -1365.7 | clear improvement |
| history-100 | blockingMs | 13229 | 141 | -13088 | clear improvement |
| history-100 | longTaskCount | 28 | 21 | -7 | inconclusive |
| stop-midstream | firstTextMs | 282.7 | 314.7 | 32 | worse |
| stop-midstream | displayedCharsPerSecond | 341.07 | 348.41 | 7.34 | clear improvement |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 10764 | 9669 | -1095 | clear improvement |
| stream-code | longTaskCount | 57 | 66 | 9 | worse |
| stream-code | framesAbove50Ms | 51 | 56 | 5 | inconclusive |
| stream-code | lastTextAfterServerMs | 838.1 | 1522.4 | 684.3 | worse |
| stream-mixed-fast | blockingMs | 325 | 104 | -221 | clear improvement |
| stream-mixed-fast | longTaskCount | 22 | 11 | -11 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 20 | 8 | -12 | clear improvement |
| stream-mixed-fast | lastTextAfterServerMs | 91.9 | 91 | -0.9 | inconclusive |
| stream-prose | firstTextMs | 290.8 | 317 | 26.2 | inconclusive |
| stream-prose | displayedCharsPerSecond | 374.92 | 375.97 | 1.05 | clear improvement |
| stream-prose | lastTextAfterServerMs | 14.6 | 10.2 | -4.4 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 702 | 83 | -619 | clear improvement |
| type-while-streaming | longTaskCount | 53 | 15 | -38 | clear improvement |
| type-while-streaming | framesAbove50Ms | 30 | 4 | -26 | clear improvement |
| type-while-streaming | lastTextAfterServerMs | 83.1 | 51.4 | -31.7 | clear improvement |
| type-while-streaming | inputDurationP75Ms | 24 | 16 | -8 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 56 | 0 | inconclusive |

## Prior step versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 320.8 | 317.1 | -3.7 | inconclusive |
| error-midstream | displayedCharsPerSecond | 439.64 | 439.58 | -0.07 | inconclusive |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 349.9 | 328.9 | -21 | inconclusive |
| history-100 | blockingMs | 431 | 141 | -290 | inconclusive |
| history-100 | longTaskCount | 44 | 21 | -23 | clear improvement |
| stop-midstream | firstTextMs | 315.2 | 314.7 | -0.5 | inconclusive |
| stop-midstream | displayedCharsPerSecond | 348.25 | 348.41 | 0.16 | inconclusive |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 10396 | 9669 | -727 | clear improvement |
| stream-code | longTaskCount | 61 | 66 | 5 | inconclusive |
| stream-code | framesAbove50Ms | 52 | 56 | 4 | inconclusive |
| stream-code | lastTextAfterServerMs | 1747.1 | 1522.4 | -224.7 | inconclusive |
| stream-mixed-fast | blockingMs | 203 | 104 | -99 | inconclusive |
| stream-mixed-fast | longTaskCount | 18 | 11 | -7 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 13 | 8 | -5 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 99.5 | 91 | -8.5 | inconclusive |
| stream-prose | firstTextMs | 320.8 | 317 | -3.8 | inconclusive |
| stream-prose | displayedCharsPerSecond | 375.87 | 375.97 | 0.09 | inconclusive |
| stream-prose | lastTextAfterServerMs | 12.3 | 10.2 | -2.1 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 418 | 83 | -335 | clear improvement |
| type-while-streaming | longTaskCount | 46 | 15 | -31 | clear improvement |
| type-while-streaming | framesAbove50Ms | 26 | 4 | -22 | clear improvement |
| type-while-streaming | lastTextAfterServerMs | 73.9 | 51.4 | -22.5 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 24 | 16 | -8 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 64 | 56 | -8 | inconclusive |
