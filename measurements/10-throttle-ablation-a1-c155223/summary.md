# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 315.3 [305.3, 334.8] | 375.68 [375.51, 376.37] | 10.5 [9.1, 13.4] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 317.7 [305, 358.9] | 233.28 [230.46, 235.92] | 1506.7 [1353.7, 1678] | 9693 [9500, 9814] | 65 [64, 68] | 56 [54, 58] |  |  |
| stream-mixed-fast | 15/15 | 314.7 [300.7, 338.5] | 998.21 [990.55, 1004.77] | 90.1 [62.1, 121.7] | 103 [90, 179] | 11 [7, 13] | 9 [7, 11] |  |  |
| history-100 | 15/15 | 330.9 [306.5, 353] | 298.77 [298.26, 299.74] | 82.4 [52.3, 94.7] | 176 [139, 504] | 23 [18, 55] | 20 [11, 47] |  |  |
| type-while-streaming | 15/15 | 300.6 [288.4, 316.2] | 298.87 [298.49, 299.25] | 55.3 [49, 77.3] | 120 [38, 456] | 19 [13, 25] | 7 [3, 13] | 16 [16, 24] | 64 [48, 64] |
| stop-midstream | 15/15 | 309.6 [295.8, 319.1] | 348.01 [345.06, 349.44] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 315.4 [300.8, 326.1] | 443.74 [432.36, 452.32] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 315.3 | 305.3 | 318.8 | 334.8 |
| displayedCharsPerSecond | 15 | 375.68 | 375.51 | 376.01 | 376.37 |
| lastTextAfterServerMs | 15 | 10.5 | 9.1 | 11.1 | 13.4 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9458200 | 9427428 | 9463080 | 9465624 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 317.7 | 305 | 345.1 | 358.9 |
| displayedCharsPerSecond | 15 | 233.28 | 230.46 | 234.9 | 235.92 |
| lastTextAfterServerMs | 15 | 1506.7 | 1353.7 | 1627.3 | 1678 |
| blockingMs | 15 | 9693 | 9500 | 9774 | 9814 |
| longTaskCount | 15 | 65 | 64 | 67 | 68 |
| framesAbove50Ms | 15 | 56 | 54 | 57 | 58 |
| heapBytes | 15 | 11458860 | 11435136 | 11461948 | 11486344 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 314.7 | 300.7 | 318 | 338.5 |
| displayedCharsPerSecond | 15 | 998.21 | 990.55 | 1000.05 | 1004.77 |
| lastTextAfterServerMs | 15 | 90.1 | 62.1 | 97.3 | 121.7 |
| blockingMs | 15 | 103 | 90 | 152 | 179 |
| longTaskCount | 15 | 11 | 7 | 12 | 13 |
| framesAbove50Ms | 15 | 9 | 7 | 9 | 11 |
| heapBytes | 15 | 10684912 | 10678028 | 10691836 | 10711932 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 330.9 | 306.5 | 341.3 | 353 |
| displayedCharsPerSecond | 15 | 298.77 | 298.26 | 299 | 299.74 |
| lastTextAfterServerMs | 15 | 82.4 | 52.3 | 90.8 | 94.7 |
| blockingMs | 15 | 176 | 139 | 265 | 504 |
| longTaskCount | 15 | 23 | 18 | 30 | 55 |
| framesAbove50Ms | 15 | 20 | 11 | 21 | 47 |
| heapBytes | 15 | 12753372 | 12734448 | 12778836 | 12805556 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 300.6 | 288.4 | 304.3 | 316.2 |
| displayedCharsPerSecond | 15 | 298.87 | 298.49 | 299.07 | 299.25 |
| lastTextAfterServerMs | 15 | 55.3 | 49 | 59.1 | 77.3 |
| blockingMs | 15 | 120 | 38 | 140 | 456 |
| longTaskCount | 15 | 19 | 13 | 21 | 25 |
| framesAbove50Ms | 15 | 7 | 3 | 9 | 13 |
| heapBytes | 15 | 10987276 | 10979616 | 11011084 | 11019440 |
| inputDurationP75Ms | 15 | 16 | 16 | 16 | 24 |
| inputDurationMaxMs | 15 | 64 | 48 | 64 | 64 |
| event.inputDelayMs | 216 | 0.2 | 0 | 0.3 | 2.3 |
| event.processingMs | 216 | 3 | 2.1 | 3.5 | 14.9 |
| event.presentationDelayMs | 216 | 13 | 1.9 | 13.5 | 61.2 |
| event.durationMs | 216 | 16 | 16 | 16 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 309.6 | 295.8 | 315 | 319.1 |
| displayedCharsPerSecond | 15 | 348.01 | 345.06 | 348.81 | 349.44 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10279480 | 10275492 | 10281264 | 10284428 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 315.4 | 300.8 | 320.6 | 326.1 |
| displayedCharsPerSecond | 15 | 443.74 | 432.36 | 447.24 | 452.32 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9189552 | 9185020 | 9192768 | 9193988 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
