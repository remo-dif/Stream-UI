# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 317 [303.4, 331.9] | 375.97 [375.48, 376.38] | 10.2 [9.7, 16.9] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 320.5 [312.5, 368.5] | 233.42 [229.58, 236.75] | 1522.4 [1338.1, 1742.6] | 9669 [9471, 9880] | 66 [64, 67] | 56 [54, 60] |  |  |
| stream-mixed-fast | 15/15 | 318.3 [299.2, 331.4] | 997.36 [992.61, 1004.64] | 91 [65.7, 122.6] | 104 [82, 159] | 11 [6, 14] | 8 [7, 10] |  |  |
| history-100 | 15/15 | 328.9 [315, 356] | 298.67 [298.17, 299.65] | 84.8 [51.7, 100.2] | 141 [87, 480] | 21 [15, 24] | 17 [12, 19] |  |  |
| type-while-streaming | 15/15 | 305.5 [292.4, 330.6] | 299.02 [298.59, 299.36] | 51.4 [48.1, 55.3] | 83 [25, 123] | 15 [11, 21] | 4 [2, 7] | 16 [16, 40] | 56 [24, 64] |
| stop-midstream | 15/15 | 314.7 [299.8, 318.6] | 348.41 [346.79, 351.02] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |
| error-midstream | 15/15 | 317.1 [311.6, 329.9] | 439.58 [434.33, 457.65] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 317 | 303.4 | 328.9 | 331.9 |
| displayedCharsPerSecond | 15 | 375.97 | 375.48 | 376.07 | 376.38 |
| lastTextAfterServerMs | 15 | 10.2 | 9.7 | 11.9 | 16.9 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9455084 | 9429256 | 9465352 | 9473460 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 320.5 | 312.5 | 356.1 | 368.5 |
| displayedCharsPerSecond | 15 | 233.42 | 229.58 | 234.85 | 236.75 |
| lastTextAfterServerMs | 15 | 1522.4 | 1338.1 | 1670.4 | 1742.6 |
| blockingMs | 15 | 9669 | 9471 | 9785 | 9880 |
| longTaskCount | 15 | 66 | 64 | 66 | 67 |
| framesAbove50Ms | 15 | 56 | 54 | 58 | 60 |
| heapBytes | 15 | 11459120 | 11430892 | 11462144 | 11486516 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 318.3 | 299.2 | 330.5 | 331.4 |
| displayedCharsPerSecond | 15 | 997.36 | 992.61 | 1000.88 | 1004.64 |
| lastTextAfterServerMs | 15 | 91 | 65.7 | 98 | 122.6 |
| blockingMs | 15 | 104 | 82 | 141 | 159 |
| longTaskCount | 15 | 11 | 6 | 12 | 14 |
| framesAbove50Ms | 15 | 8 | 7 | 9 | 10 |
| heapBytes | 15 | 10685588 | 10678728 | 10704840 | 10719008 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 328.9 | 315 | 340.2 | 356 |
| displayedCharsPerSecond | 15 | 298.67 | 298.17 | 299.14 | 299.65 |
| lastTextAfterServerMs | 15 | 84.8 | 51.7 | 94.9 | 100.2 |
| blockingMs | 15 | 141 | 87 | 199 | 480 |
| longTaskCount | 15 | 21 | 15 | 23 | 24 |
| framesAbove50Ms | 15 | 17 | 12 | 18 | 19 |
| heapBytes | 15 | 12753284 | 12733000 | 12780568 | 12803912 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 305.5 | 292.4 | 308.4 | 330.6 |
| displayedCharsPerSecond | 15 | 299.02 | 298.59 | 299.13 | 299.36 |
| lastTextAfterServerMs | 15 | 51.4 | 48.1 | 52.2 | 55.3 |
| blockingMs | 15 | 83 | 25 | 89 | 123 |
| longTaskCount | 15 | 15 | 11 | 18 | 21 |
| framesAbove50Ms | 15 | 4 | 2 | 6 | 7 |
| heapBytes | 15 | 10995408 | 10982356 | 11010216 | 11020108 |
| inputDurationP75Ms | 15 | 16 | 16 | 24 | 40 |
| inputDurationMaxMs | 15 | 56 | 24 | 64 | 64 |
| event.inputDelayMs | 199 | 0.2 | 0 | 0.3 | 1.2 |
| event.processingMs | 199 | 3 | 1.9 | 3.6 | 18.2 |
| event.presentationDelayMs | 199 | 13 | 8 | 13.6 | 61.2 |
| event.durationMs | 199 | 16 | 16 | 24 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 314.7 | 299.8 | 318 | 318.6 |
| displayedCharsPerSecond | 15 | 348.41 | 346.79 | 348.95 | 351.02 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 10289200 | 10275928 | 10293888 | 10309312 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 317.1 | 311.6 | 319.2 | 329.9 |
| displayedCharsPerSecond | 15 | 439.58 | 434.33 | 445.35 | 457.65 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9190224 | 9184420 | 9192580 | 9193900 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
