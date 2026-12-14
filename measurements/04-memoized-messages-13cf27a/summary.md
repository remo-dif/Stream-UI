# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 287.5 [279.7, 306.4] | 374.9 [374.41, 375.42] | 13.6 [10.8, 24.3] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 313.9 [301.7, 338.9] | 242.62 [233.97, 247.79] | 941.7 [650.2, 1462.8] | 11259 [10973, 12218] | 51 [49, 55] | 46 [44, 49] |  |  |
| stream-mixed-fast | 15/15 | 287.2 [278.8, 300.5] | 982.23 [973.4, 994.7] | 125.2 [72.1, 153.8] | 480 [383, 734] | 27 [23, 34] | 21 [18, 26] |  |  |
| history-100 | 15/15 | 283.9 [265.2, 302.7] | 296.64 [295.19, 297.73] | 123.7 [65.8, 183.7] | 1044 [765, 1337] | 72 [65, 78] | 60 [50, 68] |  |  |
| type-while-streaming | 15/15 | 293.6 [263.1, 315.9] | 297.08 [296.08, 298.44] | 115.3 [67.9, 160.5] | 1162 [973, 1313] | 71 [64, 84] | 40 [34, 46] | 24 [16, 24] | 56 [16, 64] |
| stop-midstream | 15/15 | 286.4 [266.9, 298.1] | 341.11 [338.89, 343.75] |  | 0 [0, 53] | 0 [0, 2] | 0 [0, 2] |  |  |
| error-midstream | 15/15 | 289.3 [273.9, 312.9] | 423.79 [414.68, 432.23] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 287.5 | 279.7 | 298.2 | 306.4 |
| displayedCharsPerSecond | 15 | 374.9 | 374.41 | 375.02 | 375.42 |
| lastTextAfterServerMs | 15 | 13.6 | 10.8 | 16.5 | 24.3 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9422600 | 9414360 | 9445816 | 9452736 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 313.9 | 301.7 | 321.9 | 338.9 |
| displayedCharsPerSecond | 15 | 242.62 | 233.97 | 246.5 | 247.79 |
| lastTextAfterServerMs | 15 | 941.7 | 650.2 | 1073.6 | 1462.8 |
| blockingMs | 15 | 11259 | 10973 | 11438 | 12218 |
| longTaskCount | 15 | 51 | 49 | 52 | 55 |
| framesAbove50Ms | 15 | 46 | 44 | 47 | 49 |
| heapBytes | 15 | 11439656 | 11405676 | 11449320 | 11452084 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 287.2 | 278.8 | 291.1 | 300.5 |
| displayedCharsPerSecond | 15 | 982.23 | 973.4 | 991.89 | 994.7 |
| lastTextAfterServerMs | 15 | 125.2 | 72.1 | 146.7 | 153.8 |
| blockingMs | 15 | 480 | 383 | 525 | 734 |
| longTaskCount | 15 | 27 | 23 | 29 | 34 |
| framesAbove50Ms | 15 | 21 | 18 | 24 | 26 |
| heapBytes | 15 | 10680056 | 10667024 | 10681852 | 10701140 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 283.9 | 265.2 | 292.1 | 302.7 |
| displayedCharsPerSecond | 15 | 296.64 | 295.19 | 297.08 | 297.73 |
| lastTextAfterServerMs | 15 | 123.7 | 65.8 | 147.5 | 183.7 |
| blockingMs | 15 | 1044 | 765 | 1170 | 1337 |
| longTaskCount | 15 | 72 | 65 | 73 | 78 |
| framesAbove50Ms | 15 | 60 | 50 | 61 | 68 |
| heapBytes | 15 | 12709368 | 12701268 | 12736404 | 12743556 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 293.6 | 263.1 | 307.7 | 315.9 |
| displayedCharsPerSecond | 15 | 297.08 | 296.08 | 298.03 | 298.44 |
| lastTextAfterServerMs | 15 | 115.3 | 67.9 | 148.6 | 160.5 |
| blockingMs | 15 | 1162 | 973 | 1250 | 1313 |
| longTaskCount | 15 | 71 | 64 | 74 | 84 |
| framesAbove50Ms | 15 | 40 | 34 | 42 | 46 |
| heapBytes | 15 | 10964300 | 10952596 | 10983548 | 10989528 |
| inputDurationP75Ms | 15 | 24 | 16 | 24 | 24 |
| inputDurationMaxMs | 15 | 56 | 16 | 64 | 64 |
| event.inputDelayMs | 179 | 0.2 | 0 | 0.3 | 3.2 |
| event.processingMs | 179 | 3.5 | 2.2 | 4.1 | 11.1 |
| event.presentationDelayMs | 179 | 12.7 | 5.2 | 17.9 | 61 |
| event.durationMs | 179 | 16 | 16 | 24 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 286.4 | 266.9 | 289.7 | 298.1 |
| displayedCharsPerSecond | 15 | 341.11 | 338.89 | 343.16 | 343.75 |
| blockingMs | 15 | 0 | 0 | 3 | 53 |
| longTaskCount | 15 | 0 | 0 | 1 | 2 |
| framesAbove50Ms | 15 | 0 | 0 | 1 | 2 |
| heapBytes | 15 | 10273204 | 10265124 | 10274640 | 10303084 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 289.3 | 273.9 | 292.8 | 312.9 |
| displayedCharsPerSecond | 15 | 423.79 | 414.68 | 426.49 | 432.23 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9184904 | 9180648 | 9185948 | 9187024 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
