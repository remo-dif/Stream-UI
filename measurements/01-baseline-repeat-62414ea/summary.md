# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| error-midstream | 15/15 | 296.8 [282.3, 309.7] | 427.72 [418.02, 440.89] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| history-100 | 15/15 | 2005.4 [1909.9, 2098.8] | 305.76 [301.61, 312.58] | 828.1 [547.2, 1016.6] | 13427 [13163, 13676] | 26 [25, 27] | 26 [25, 27] |  |  |
| stop-midstream | 15/15 | 301.9 [287.1, 308.8] | 343.32 [338.66, 346.33] |  | 0 [0, 0] | 0 [0, 1] | 0 [0, 1] |  |  |
| stream-code | 15/15 | 331.9 [320.3, 345.4] | 242.71 [238.3, 247.94] | 954.2 [662.7, 1210.4] | 11216 [11008, 11655] | 51 [49, 54] | 47 [43, 49] |  |  |
| stream-mixed-fast | 15/15 | 298.9 [284.2, 314.9] | 987.25 [976.16, 996.53] | 109.8 [76.7, 159.4] | 471 [406, 559] | 29 [26, 34] | 22 [21, 24] |  |  |
| stream-prose | 15/15 | 303 [293.9, 312.2] | 375.22 [374.76, 375.62] | 14.2 [10.1, 22] | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |
| type-while-streaming | 15/15 | 299.1 [284, 311.5] | 297.7 [295.84, 298.09] | 105.4 [75.5, 177.5] | 987 [765, 1660] | 69 [59, 88] | 40 [30, 56] | 32 [24, 40] | 56 [32, 80] |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 296.8 | 282.3 | 304.2 | 309.7 |
| displayedCharsPerSecond | 15 | 427.72 | 418.02 | 428.65 | 440.89 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9685748 | 9678560 | 9687792 | 9688972 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 2005.4 | 1909.9 | 2053 | 2098.8 |
| displayedCharsPerSecond | 15 | 305.76 | 301.61 | 308.29 | 312.58 |
| lastTextAfterServerMs | 15 | 828.1 | 547.2 | 940.1 | 1016.6 |
| blockingMs | 15 | 13427 | 13163 | 13573 | 13676 |
| longTaskCount | 15 | 26 | 25 | 26 | 27 |
| framesAbove50Ms | 15 | 26 | 25 | 27 | 27 |
| heapBytes | 15 | 13679692 | 13653564 | 13684388 | 13693468 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 301.9 | 287.1 | 305 | 308.8 |
| displayedCharsPerSecond | 15 | 343.32 | 338.66 | 344.91 | 346.33 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 1 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 10833908 | 10818760 | 10836316 | 10837492 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 331.9 | 320.3 | 340.1 | 345.4 |
| displayedCharsPerSecond | 15 | 242.71 | 238.3 | 245.05 | 247.94 |
| lastTextAfterServerMs | 15 | 954.2 | 662.7 | 1162.4 | 1210.4 |
| blockingMs | 15 | 11216 | 11008 | 11390 | 11655 |
| longTaskCount | 15 | 51 | 49 | 53 | 54 |
| framesAbove50Ms | 15 | 47 | 43 | 48 | 49 |
| heapBytes | 15 | 11899704 | 11888736 | 11909928 | 11929584 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 298.9 | 284.2 | 309.5 | 314.9 |
| displayedCharsPerSecond | 15 | 987.25 | 976.16 | 991.44 | 996.53 |
| lastTextAfterServerMs | 15 | 109.8 | 76.7 | 140.8 | 159.4 |
| blockingMs | 15 | 471 | 406 | 524 | 559 |
| longTaskCount | 15 | 29 | 26 | 33 | 34 |
| framesAbove50Ms | 15 | 22 | 21 | 23 | 24 |
| heapBytes | 15 | 11212884 | 11198536 | 11221720 | 11226340 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 303 | 293.9 | 305.7 | 312.2 |
| displayedCharsPerSecond | 15 | 375.22 | 374.76 | 375.47 | 375.62 |
| lastTextAfterServerMs | 15 | 14.2 | 10.1 | 15.6 | 22 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9954412 | 9943520 | 9955788 | 9957220 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 299.1 | 284 | 306.5 | 311.5 |
| displayedCharsPerSecond | 15 | 297.7 | 295.84 | 297.76 | 298.09 |
| lastTextAfterServerMs | 15 | 105.4 | 75.5 | 135.9 | 177.5 |
| blockingMs | 15 | 987 | 765 | 1052 | 1660 |
| longTaskCount | 15 | 69 | 59 | 74 | 88 |
| framesAbove50Ms | 15 | 40 | 30 | 43 | 56 |
| heapBytes | 15 | 11483584 | 11474652 | 11502248 | 11509196 |
| inputDurationP75Ms | 15 | 32 | 24 | 32 | 40 |
| inputDurationMaxMs | 15 | 56 | 32 | 64 | 80 |
| event.inputDelayMs | 273 | 0.4 | 0.1 | 0.6 | 3.5 |
| event.processingMs | 273 | 10 | 3.5 | 17.8 | 45.9 |
| event.presentationDelayMs | 273 | 8.6 | 1.2 | 10.7 | 74.9 |
| event.durationMs | 273 | 24 | 16 | 32 | 80 |
