# content-visibility

All correctness checks passed and primary ranges overlap the preceding run. History blocking median was 431 ms, under the agreed virtualization threshold. Browser checks passed for offscreen search and reader position.

## Operational reference repeat versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 286.7 | 320.8 | 34.1 | worse |
| error-midstream | displayedCharsPerSecond | 418.92 | 439.64 | 20.73 | clear improvement |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 1694.6 | 349.9 | -1344.7 | clear improvement |
| history-100 | blockingMs | 13229 | 431 | -12798 | clear improvement |
| history-100 | longTaskCount | 28 | 44 | 16 | worse |
| stop-midstream | firstTextMs | 282.7 | 315.2 | 32.5 | worse |
| stop-midstream | displayedCharsPerSecond | 341.07 | 348.25 | 7.18 | clear improvement |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 10764 | 10396 | -368 | inconclusive |
| stream-code | longTaskCount | 57 | 61 | 4 | inconclusive |
| stream-code | framesAbove50Ms | 51 | 52 | 1 | inconclusive |
| stream-code | lastTextAfterServerMs | 838.1 | 1747.1 | 909 | worse |
| stream-mixed-fast | blockingMs | 325 | 203 | -122 | inconclusive |
| stream-mixed-fast | longTaskCount | 22 | 18 | -4 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 20 | 13 | -7 | clear improvement |
| stream-mixed-fast | lastTextAfterServerMs | 91.9 | 99.5 | 7.6 | inconclusive |
| stream-prose | firstTextMs | 290.8 | 320.8 | 30 | inconclusive |
| stream-prose | displayedCharsPerSecond | 374.92 | 375.87 | 0.95 | clear improvement |
| stream-prose | lastTextAfterServerMs | 14.6 | 12.3 | -2.3 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 702 | 418 | -284 | clear improvement |
| type-while-streaming | longTaskCount | 53 | 46 | -7 | inconclusive |
| type-while-streaming | framesAbove50Ms | 30 | 26 | -4 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 83.1 | 73.9 | -9.2 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 24 | 24 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 64 | 8 | inconclusive |

## Prior step versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 315.2 | 320.8 | 5.6 | inconclusive |
| error-midstream | displayedCharsPerSecond | 441.68 | 439.64 | -2.04 | inconclusive |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 337.3 | 349.9 | 12.6 | inconclusive |
| history-100 | blockingMs | 597 | 431 | -166 | inconclusive |
| history-100 | longTaskCount | 51 | 44 | -7 | inconclusive |
| stop-midstream | firstTextMs | 317.8 | 315.2 | -2.6 | inconclusive |
| stop-midstream | displayedCharsPerSecond | 348.69 | 348.25 | -0.44 | inconclusive |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 10704 | 10396 | -308 | inconclusive |
| stream-code | longTaskCount | 56 | 61 | 5 | inconclusive |
| stream-code | framesAbove50Ms | 50 | 52 | 2 | inconclusive |
| stream-code | lastTextAfterServerMs | 2009.6 | 1747.1 | -262.5 | inconclusive |
| stream-mixed-fast | blockingMs | 280 | 203 | -77 | inconclusive |
| stream-mixed-fast | longTaskCount | 20 | 18 | -2 | inconclusive |
| stream-mixed-fast | framesAbove50Ms | 13 | 13 | 0 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 85.5 | 99.5 | 14 | inconclusive |
| stream-prose | firstTextMs | 314.8 | 320.8 | 6 | inconclusive |
| stream-prose | displayedCharsPerSecond | 375.78 | 375.87 | 0.1 | inconclusive |
| stream-prose | lastTextAfterServerMs | 13.1 | 12.3 | -0.8 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 370 | 418 | 48 | inconclusive |
| type-while-streaming | longTaskCount | 44 | 46 | 2 | inconclusive |
| type-while-streaming | framesAbove50Ms | 23 | 26 | 3 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 67.2 | 73.9 | 6.7 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 24 | 24 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 64 | 8 | inconclusive |
