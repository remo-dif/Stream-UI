# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| error-midstream | 15/15 | 300 [272.4, 308.4] | 426.61 [419.81, 436.07] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| history-100 | 15/15 | 2159.9 [1756, 2904.1] | 305.32 [294.86, 318.93] | 928.6 [569.1, 1510.3] | 13828 [13085, 14809] | 24 [21, 26] | 25 [22, 28] |  |  |
| stop-midstream | 15/15 | 289.8 [275.5, 304.9] | 342.66 [338.43, 344.69] |  | 0 [0, 51] | 0 [0, 2] | 0 [0, 2] |  |  |
| stream-code | 15/15 | 320.4 [307.6, 327.9] | 245.15 [236.9, 250.18] | 799 [536.9, 1291.5] | 10996 [9716, 11999] | 60 [44, 67] | 49 [43, 56] |  |  |
| stream-mixed-fast | 15/15 | 292 [277.3, 312.7] | 984.84 [958.64, 1002.2] | 111.3 [60.9, 240.6] | 471 [100, 743] | 24 [10, 42] | 21 [17, 24] |  |  |
| stream-prose | 15/15 | 297.4 [285.1, 326.1] | 375.08 [374.5, 375.56] | 14 [11.4, 24.3] | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |
| type-while-streaming | 15/15 | 290.7 [278.9, 318] | 297.65 [296.14, 298.35] | 103.9 [60.6, 154.1] | 966 [548, 1636] | 62 [52, 74] | 35 [31, 53] | 24 [24, 40] | 56 [40, 64] |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 300 | 272.4 | 307.2 | 308.4 |
| displayedCharsPerSecond | 15 | 426.61 | 419.81 | 432.74 | 436.07 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9181836 | 9178948 | 9185132 | 9186732 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 2159.9 | 1756 | 2271.2 | 2904.1 |
| displayedCharsPerSecond | 15 | 305.32 | 294.86 | 307.12 | 318.93 |
| lastTextAfterServerMs | 15 | 928.6 | 569.1 | 1209.7 | 1510.3 |
| blockingMs | 15 | 13828 | 13085 | 14056 | 14809 |
| longTaskCount | 15 | 24 | 21 | 24 | 26 |
| framesAbove50Ms | 15 | 25 | 22 | 26 | 28 |
| heapBytes | 15 | 13182564 | 13141956 | 13184816 | 13209264 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 289.8 | 275.5 | 296.6 | 304.9 |
| displayedCharsPerSecond | 15 | 342.66 | 338.43 | 343.79 | 344.69 |
| blockingMs | 15 | 0 | 0 | 1 | 51 |
| longTaskCount | 15 | 0 | 0 | 1 | 2 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 2 |
| heapBytes | 15 | 10281420 | 10271296 | 10286080 | 10290292 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 320.4 | 307.6 | 323.7 | 327.9 |
| displayedCharsPerSecond | 15 | 245.15 | 236.9 | 247.64 | 250.18 |
| lastTextAfterServerMs | 15 | 799 | 536.9 | 1013.4 | 1291.5 |
| blockingMs | 15 | 10996 | 9716 | 11414 | 11999 |
| longTaskCount | 15 | 60 | 44 | 63 | 67 |
| framesAbove50Ms | 15 | 49 | 43 | 55 | 56 |
| heapBytes | 15 | 11407584 | 11387272 | 11416856 | 11422256 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 292 | 277.3 | 305.6 | 312.7 |
| displayedCharsPerSecond | 15 | 984.84 | 958.64 | 991.3 | 1002.2 |
| lastTextAfterServerMs | 15 | 111.3 | 60.9 | 138 | 240.6 |
| blockingMs | 15 | 471 | 100 | 608 | 743 |
| longTaskCount | 15 | 24 | 10 | 27 | 42 |
| framesAbove50Ms | 15 | 21 | 17 | 23 | 24 |
| heapBytes | 15 | 10676752 | 10655164 | 10683512 | 10695772 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 297.4 | 285.1 | 310.6 | 326.1 |
| displayedCharsPerSecond | 15 | 375.08 | 374.5 | 375.38 | 375.56 |
| lastTextAfterServerMs | 15 | 14 | 11.4 | 16.9 | 24.3 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9423672 | 9413576 | 9425168 | 9426104 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 290.7 | 278.9 | 296.7 | 318 |
| displayedCharsPerSecond | 15 | 297.65 | 296.14 | 298.01 | 298.35 |
| lastTextAfterServerMs | 15 | 103.9 | 60.6 | 122.3 | 154.1 |
| blockingMs | 15 | 966 | 548 | 1012 | 1636 |
| longTaskCount | 15 | 62 | 52 | 68 | 74 |
| framesAbove50Ms | 15 | 35 | 31 | 37 | 53 |
| heapBytes | 15 | 10961972 | 10932584 | 10964912 | 10970620 |
| inputDurationP75Ms | 15 | 24 | 24 | 32 | 40 |
| inputDurationMaxMs | 15 | 56 | 40 | 64 | 64 |
| event.inputDelayMs | 281 | 0.2 | 0 | 0.3 | 2.2 |
| event.processingMs | 281 | 9.1 | 3.3 | 17 | 51.8 |
| event.presentationDelayMs | 281 | 9 | 1.5 | 11.1 | 59.9 |
| event.durationMs | 281 | 24 | 16 | 32 | 64 |
