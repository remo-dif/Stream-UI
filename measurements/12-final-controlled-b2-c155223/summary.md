# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 314.5 [301.9, 322.9] | 375.66 [375.49, 376.21] | 9.9 [8.8, 13.3] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 318.2 [302.1, 351.8] | 235.09 [231.55, 237.41] | 1408 [1282.8, 1614.2] | 9414 [9288, 9713] | 67 [65, 70] | 57 [55, 59] |  |  |
| stream-mixed-fast | 15/15 | 315.3 [299.4, 333.7] | 1000.93 [993.66, 1010.48] | 72.8 [48.6, 109.3] | 76 [9, 130] | 7 [5, 10] | 6 [4, 9] |  |  |
| history-100 | 15/15 | 337.5 [315.9, 358.4] | 299.28 [298.62, 299.91] | 52.8 [48.5, 84.9] | 81 [20, 129] | 11 [8, 22] | 11 [5, 16] |  |  |
| type-while-streaming | 15/15 | 302.5 [287.8, 313.7] | 298.9 [298.34, 299.24] | 49.2 [46.3, 82.8] | 22 [6, 125] | 8 [3, 14] | 3 [1, 6] | 16 [16, 40] | 64 [48, 64] |
| stop-midstream | 15/15 | 309.3 [298.3, 316] | 347.53 [345.34, 350.21] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 315.8 [299.9, 327.2] | 441.42 [433.7, 447.85] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 314.5 | 301.9 | 316.6 | 322.9 |
| displayedCharsPerSecond | 15 | 375.66 | 375.49 | 376.1 | 376.21 |
| lastTextAfterServerMs | 15 | 9.9 | 8.8 | 11.6 | 13.3 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9458860 | 9430280 | 9461984 | 9468704 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 318.2 | 302.1 | 321 | 351.8 |
| displayedCharsPerSecond | 15 | 235.09 | 231.55 | 236.35 | 237.41 |
| lastTextAfterServerMs | 15 | 1408 | 1282.8 | 1533.2 | 1614.2 |
| blockingMs | 15 | 9414 | 9288 | 9508 | 9713 |
| longTaskCount | 15 | 67 | 65 | 68 | 70 |
| framesAbove50Ms | 15 | 57 | 55 | 57 | 59 |
| heapBytes | 15 | 11463792 | 11454312 | 11464628 | 11485356 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 315.3 | 299.4 | 317 | 333.7 |
| displayedCharsPerSecond | 15 | 1000.93 | 993.66 | 1002.83 | 1010.48 |
| lastTextAfterServerMs | 15 | 72.8 | 48.6 | 85.7 | 109.3 |
| blockingMs | 15 | 76 | 9 | 82 | 130 |
| longTaskCount | 15 | 7 | 5 | 8 | 10 |
| framesAbove50Ms | 15 | 6 | 4 | 8 | 9 |
| heapBytes | 15 | 10690888 | 10678576 | 10711488 | 10726380 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 337.5 | 315.9 | 342.6 | 358.4 |
| displayedCharsPerSecond | 15 | 299.28 | 298.62 | 299.59 | 299.91 |
| lastTextAfterServerMs | 15 | 52.8 | 48.5 | 61.2 | 84.9 |
| blockingMs | 15 | 81 | 20 | 104 | 129 |
| longTaskCount | 15 | 11 | 8 | 13 | 22 |
| framesAbove50Ms | 15 | 11 | 5 | 15 | 16 |
| heapBytes | 15 | 12756020 | 12744844 | 12765240 | 12780528 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 302.5 | 287.8 | 303.8 | 313.7 |
| displayedCharsPerSecond | 15 | 298.9 | 298.34 | 298.94 | 299.24 |
| lastTextAfterServerMs | 15 | 49.2 | 46.3 | 50.5 | 82.8 |
| blockingMs | 15 | 22 | 6 | 64 | 125 |
| longTaskCount | 15 | 8 | 3 | 10 | 14 |
| framesAbove50Ms | 15 | 3 | 1 | 5 | 6 |
| heapBytes | 15 | 11001152 | 10987592 | 11020344 | 11026128 |
| inputDurationP75Ms | 15 | 16 | 16 | 32 | 40 |
| inputDurationMaxMs | 15 | 64 | 48 | 64 | 64 |
| event.inputDelayMs | 198 | 0.2 | 0 | 0.2 | 0.7 |
| event.processingMs | 198 | 2.8 | 2 | 3.2 | 14.5 |
| event.presentationDelayMs | 198 | 13.3 | 3.3 | 13.8 | 61.3 |
| event.durationMs | 198 | 16 | 16 | 24 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 309.3 | 298.3 | 314 | 316 |
| displayedCharsPerSecond | 15 | 347.53 | 345.34 | 348.89 | 350.21 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10283216 | 10277392 | 10291824 | 10310852 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 315.8 | 299.9 | 318.5 | 327.2 |
| displayedCharsPerSecond | 15 | 441.42 | 433.7 | 445.15 | 447.85 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9191864 | 9182248 | 9193068 | 9194276 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
