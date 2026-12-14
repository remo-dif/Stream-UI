# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 290.8 [280.1, 318.9] | 374.92 [374.6, 375.21] | 14.6 [11.1, 29] | 0 [0, 0] | 0 [0, 0] | 0 [0, 2] |  |  |
| stream-code | 15/15 | 313.3 [301.7, 328.6] | 244.5 [239.46, 249.78] | 838.1 [544.1, 1121.1] | 10764 [10248, 11288] | 57 [51, 59] | 51 [48, 56] |  |  |
| stream-mixed-fast | 15/15 | 288.2 [276.4, 298.5] | 990.43 [977.05, 998.92] | 91.9 [57.7, 156.9] | 325 [236, 469] | 22 [14, 30] | 20 [18, 25] |  |  |
| history-100 | 15/15 | 1694.6 [1624.7, 2095.3] | 302.91 [295.06, 308.61] | 892.1 [545.1, 1118] | 13229 [12903, 13664] | 28 [23, 30] | 28 [26, 31] |  |  |
| type-while-streaming | 15/15 | 290.1 [276.6, 320.4] | 297.91 [296.16, 298.72] | 83.1 [57.8, 153.7] | 702 [535, 1275] | 53 [46, 89] | 30 [21, 52] | 24 [24, 32] | 56 [40, 64] |
| stop-midstream | 15/15 | 282.7 [274.3, 294.3] | 341.07 [338.7, 344.43] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 286.7 [273.1, 302.6] | 418.92 [414.79, 427.16] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 290.8 | 280.1 | 298.4 | 318.9 |
| displayedCharsPerSecond | 15 | 374.92 | 374.6 | 375.08 | 375.21 |
| lastTextAfterServerMs | 15 | 14.6 | 11.1 | 20.8 | 29 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 2 |
| heapBytes | 15 | 9421396 | 9416036 | 9422568 | 9450548 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 313.3 | 301.7 | 318 | 328.6 |
| displayedCharsPerSecond | 15 | 244.5 | 239.46 | 247.17 | 249.78 |
| lastTextAfterServerMs | 15 | 838.1 | 544.1 | 985.8 | 1121.1 |
| blockingMs | 15 | 10764 | 10248 | 10957 | 11288 |
| longTaskCount | 15 | 57 | 51 | 58 | 59 |
| framesAbove50Ms | 15 | 51 | 48 | 52 | 56 |
| heapBytes | 15 | 11442396 | 11411152 | 11453528 | 11468088 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 288.2 | 276.4 | 295.7 | 298.5 |
| displayedCharsPerSecond | 15 | 990.43 | 977.05 | 996.1 | 998.92 |
| lastTextAfterServerMs | 15 | 91.9 | 57.7 | 114.3 | 156.9 |
| blockingMs | 15 | 325 | 236 | 391 | 469 |
| longTaskCount | 15 | 22 | 14 | 25 | 30 |
| framesAbove50Ms | 15 | 20 | 18 | 22 | 25 |
| heapBytes | 15 | 10683224 | 10675416 | 10690024 | 10717616 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 1694.6 | 1624.7 | 1794.1 | 2095.3 |
| displayedCharsPerSecond | 15 | 302.91 | 295.06 | 307.48 | 308.61 |
| lastTextAfterServerMs | 15 | 892.1 | 545.1 | 944.2 | 1118 |
| blockingMs | 15 | 13229 | 12903 | 13400 | 13664 |
| longTaskCount | 15 | 28 | 23 | 29 | 30 |
| framesAbove50Ms | 15 | 28 | 26 | 30 | 31 |
| heapBytes | 15 | 13185924 | 13156144 | 13203008 | 13227408 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 290.1 | 276.6 | 293.1 | 320.4 |
| displayedCharsPerSecond | 15 | 297.91 | 296.16 | 298.44 | 298.72 |
| lastTextAfterServerMs | 15 | 83.1 | 57.8 | 94 | 153.7 |
| blockingMs | 15 | 702 | 535 | 757 | 1275 |
| longTaskCount | 15 | 53 | 46 | 61 | 89 |
| framesAbove50Ms | 15 | 30 | 21 | 39 | 52 |
| heapBytes | 15 | 10972832 | 10960524 | 10986112 | 10997560 |
| inputDurationP75Ms | 15 | 24 | 24 | 24 | 32 |
| inputDurationMaxMs | 15 | 56 | 40 | 64 | 64 |
| event.inputDelayMs | 265 | 0.2 | 0 | 0.3 | 2.3 |
| event.processingMs | 265 | 9.2 | 3 | 15.2 | 35.9 |
| event.presentationDelayMs | 265 | 8.8 | 1.9 | 10.5 | 60.8 |
| event.durationMs | 265 | 24 | 16 | 24 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 282.7 | 274.3 | 289.8 | 294.3 |
| displayedCharsPerSecond | 15 | 341.07 | 338.7 | 342.56 | 344.43 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10274760 | 10268872 | 10277132 | 10285132 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 286.7 | 273.1 | 296.6 | 302.6 |
| displayedCharsPerSecond | 15 | 418.92 | 414.79 | 424.77 | 427.16 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9187640 | 9182436 | 9189716 | 9190912 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
