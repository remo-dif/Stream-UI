# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 321.4 [311.1, 362.2] | 375.89 [375.61, 376.23] | 13.6 [10.2, 21.9] | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |
| stream-code | 15/15 | 359.5 [318.6, 367] | 226.5 [222.81, 231.37] | 1978.9 [1683.8, 2216.5] | 10812 [10505, 11200] | 55 [52, 59] | 49 [46, 51] |  |  |
| stream-mixed-fast | 15/15 | 318.2 [310.3, 333.8] | 993.58 [969.09, 1005.56] | 109.3 [77.4, 196.7] | 389 [294, 452] | 24 [20, 29] | 16 [14, 20] |  |  |
| history-100 | 15/15 | 340.3 [321, 358.5] | 298.02 [297.25, 299.02] | 120.9 [68.5, 143.7] | 723 [638, 956] | 63 [53, 70] | 51 [46, 58] |  |  |
| type-while-streaming | 15/15 | 302.9 [288.1, 330.9] | 297.95 [297.02, 298.82] | 102.5 [60.3, 151.9] | 600 [454, 1191] | 55 [43, 67] | 33 [24, 40] | 24 [16, 40] | 56 [32, 72] |
| stop-midstream | 15/15 | 313.3 [297.6, 322.3] | 347.75 [345.18, 349.11] |  | 0 [0, 8] | 0 [0, 1] | 0 [0, 1] |  |  |
| error-midstream | 15/15 | 315.2 [309.1, 332.5] | 444.08 [436.65, 456.3] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 321.4 | 311.1 | 329.3 | 362.2 |
| displayedCharsPerSecond | 15 | 375.89 | 375.61 | 376.02 | 376.23 |
| lastTextAfterServerMs | 15 | 13.6 | 10.2 | 16.2 | 21.9 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9430396 | 9424808 | 9456044 | 9459376 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 359.5 | 318.6 | 360.4 | 367 |
| displayedCharsPerSecond | 15 | 226.5 | 222.81 | 230.19 | 231.37 |
| lastTextAfterServerMs | 15 | 1978.9 | 1683.8 | 2170.9 | 2216.5 |
| blockingMs | 15 | 10812 | 10505 | 11056 | 11200 |
| longTaskCount | 15 | 55 | 52 | 56 | 59 |
| framesAbove50Ms | 15 | 49 | 46 | 49 | 51 |
| heapBytes | 15 | 11449508 | 11421736 | 11452556 | 11473832 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 318.2 | 310.3 | 328.4 | 333.8 |
| displayedCharsPerSecond | 15 | 993.58 | 969.09 | 999.85 | 1005.56 |
| lastTextAfterServerMs | 15 | 109.3 | 77.4 | 154.2 | 196.7 |
| blockingMs | 15 | 389 | 294 | 403 | 452 |
| longTaskCount | 15 | 24 | 20 | 24 | 29 |
| framesAbove50Ms | 15 | 16 | 14 | 16 | 20 |
| heapBytes | 15 | 10676448 | 10670492 | 10689764 | 10706832 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 340.3 | 321 | 355.4 | 358.5 |
| displayedCharsPerSecond | 15 | 298.02 | 297.25 | 298.78 | 299.02 |
| lastTextAfterServerMs | 15 | 120.9 | 68.5 | 134.5 | 143.7 |
| blockingMs | 15 | 723 | 638 | 810 | 956 |
| longTaskCount | 15 | 63 | 53 | 67 | 70 |
| framesAbove50Ms | 15 | 51 | 46 | 55 | 58 |
| heapBytes | 15 | 12750540 | 12713684 | 12761816 | 12789140 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 302.9 | 288.1 | 312.2 | 330.9 |
| displayedCharsPerSecond | 15 | 297.95 | 297.02 | 298.3 | 298.82 |
| lastTextAfterServerMs | 15 | 102.5 | 60.3 | 119.9 | 151.9 |
| blockingMs | 15 | 600 | 454 | 811 | 1191 |
| longTaskCount | 15 | 55 | 43 | 58 | 67 |
| framesAbove50Ms | 15 | 33 | 24 | 35 | 40 |
| heapBytes | 15 | 10992028 | 10976340 | 11002132 | 11007404 |
| inputDurationP75Ms | 15 | 24 | 16 | 24 | 40 |
| inputDurationMaxMs | 15 | 56 | 32 | 64 | 72 |
| event.inputDelayMs | 188 | 0.2 | 0 | 0.3 | 3.1 |
| event.processingMs | 188 | 3.3 | 1.2 | 4 | 17.9 |
| event.presentationDelayMs | 188 | 12.9 | 2.3 | 20.2 | 67.6 |
| event.durationMs | 188 | 16 | 16 | 24 | 72 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 313.3 | 297.6 | 316.8 | 322.3 |
| displayedCharsPerSecond | 15 | 347.75 | 345.18 | 348.57 | 349.11 |
| blockingMs | 15 | 0 | 0 | 0 | 8 |
| longTaskCount | 15 | 0 | 0 | 0 | 1 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 10280004 | 10270464 | 10287192 | 10308296 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 315.2 | 309.1 | 322.6 | 332.5 |
| displayedCharsPerSecond | 15 | 444.08 | 436.65 | 449.01 | 456.3 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9184244 | 9174476 | 9188168 | 9189944 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
