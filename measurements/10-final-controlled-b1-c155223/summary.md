# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 316.9 [297.4, 332.1] | 375.79 [375.44, 376.2] | 10.5 [9.2, 16.3] | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |
| stream-code | 15/15 | 321.6 [306.4, 363.8] | 231.95 [230.57, 237.99] | 1596.8 [1253.5, 1699.3] | 9644 [9166, 9778] | 67 [65, 69] | 57 [54, 60] |  |  |
| stream-mixed-fast | 15/15 | 315.3 [297.2, 333.3] | 1000.45 [994.18, 1008.35] | 71.5 [41.2, 105.8] | 76 [49, 126] | 8 [5, 12] | 7 [4, 10] |  |  |
| history-100 | 15/15 | 341.2 [327.8, 379.7] | 299.13 [296.6, 299.88] | 74.6 [51.6, 180] | 107 [53, 1291] | 17 [11, 70] | 16 [11, 54] |  |  |
| type-while-streaming | 15/15 | 302.7 [288.8, 318] | 299 [298.6, 299.45] | 48.2 [46.5, 54.1] | 33 [12, 93] | 9 [4, 14] | 3 [1, 6] | 16 [16, 32] | 56 [48, 64] |
| stop-midstream | 15/15 | 313.7 [296, 324.8] | 348.23 [345.02, 350.55] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 316.5 [297.9, 333.7] | 438.86 [434.14, 457.72] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 316.9 | 297.4 | 322.4 | 332.1 |
| displayedCharsPerSecond | 15 | 375.79 | 375.44 | 375.99 | 376.2 |
| lastTextAfterServerMs | 15 | 10.5 | 9.2 | 12.6 | 16.3 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9454612 | 9429380 | 9459212 | 9468132 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 321.6 | 306.4 | 348 | 363.8 |
| displayedCharsPerSecond | 15 | 231.95 | 230.57 | 233.57 | 237.99 |
| lastTextAfterServerMs | 15 | 1596.8 | 1253.5 | 1680.6 | 1699.3 |
| blockingMs | 15 | 9644 | 9166 | 9714 | 9778 |
| longTaskCount | 15 | 67 | 65 | 68 | 69 |
| framesAbove50Ms | 15 | 57 | 54 | 59 | 60 |
| heapBytes | 15 | 11465556 | 11428596 | 11487372 | 11493388 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 315.3 | 297.2 | 317.6 | 333.3 |
| displayedCharsPerSecond | 15 | 1000.45 | 994.18 | 1005.56 | 1008.35 |
| lastTextAfterServerMs | 15 | 71.5 | 41.2 | 89.1 | 105.8 |
| blockingMs | 15 | 76 | 49 | 96 | 126 |
| longTaskCount | 15 | 8 | 5 | 10 | 12 |
| framesAbove50Ms | 15 | 7 | 4 | 8 | 10 |
| heapBytes | 15 | 10684460 | 10676440 | 10693480 | 10719504 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 341.2 | 327.8 | 347.9 | 379.7 |
| displayedCharsPerSecond | 15 | 299.13 | 296.6 | 299.61 | 299.88 |
| lastTextAfterServerMs | 15 | 74.6 | 51.6 | 92.1 | 180 |
| blockingMs | 15 | 107 | 53 | 793 | 1291 |
| longTaskCount | 15 | 17 | 11 | 39 | 70 |
| framesAbove50Ms | 15 | 16 | 11 | 35 | 54 |
| heapBytes | 15 | 12753512 | 12737700 | 12768224 | 12796644 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 302.7 | 288.8 | 313.4 | 318 |
| displayedCharsPerSecond | 15 | 299 | 298.6 | 299.29 | 299.45 |
| lastTextAfterServerMs | 15 | 48.2 | 46.5 | 50.6 | 54.1 |
| blockingMs | 15 | 33 | 12 | 60 | 93 |
| longTaskCount | 15 | 9 | 4 | 11 | 14 |
| framesAbove50Ms | 15 | 3 | 1 | 4 | 6 |
| heapBytes | 15 | 11013668 | 10987780 | 11021892 | 11029064 |
| inputDurationP75Ms | 15 | 16 | 16 | 24 | 32 |
| inputDurationMaxMs | 15 | 56 | 48 | 64 | 64 |
| event.inputDelayMs | 204 | 0.2 | 0 | 0.2 | 1.6 |
| event.processingMs | 204 | 2.9 | 2 | 3.7 | 14.8 |
| event.presentationDelayMs | 204 | 13.2 | 2.2 | 13.6 | 61.1 |
| event.durationMs | 204 | 16 | 16 | 16 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 313.7 | 296 | 314.9 | 324.8 |
| displayedCharsPerSecond | 15 | 348.23 | 345.02 | 349.72 | 350.55 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10283436 | 10273512 | 10289628 | 10292936 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 316.5 | 297.9 | 320.7 | 333.7 |
| displayedCharsPerSecond | 15 | 438.86 | 434.14 | 444.41 | 457.72 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9189328 | 9185968 | 9193716 | 9194564 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
