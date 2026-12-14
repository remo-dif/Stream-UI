# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 320.8 [308.5, 348.7] | 375.87 [375.42, 376.22] | 12.3 [10.9, 17.4] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 326.7 [312.7, 371] | 230.12 [224.21, 232.78] | 1747.1 [1584, 2106.8] | 10396 [10166, 10801] | 61 [58, 64] | 52 [49, 55] |  |  |
| stream-mixed-fast | 15/15 | 324.9 [310.4, 335] | 996.38 [987.34, 1005.02] | 99.5 [75.4, 135.2] | 203 [151, 283] | 18 [12, 20] | 13 [10, 15] |  |  |
| history-100 | 15/15 | 349.9 [308.8, 371.5] | 298.64 [297.73, 299.59] | 101.3 [64.7, 136] | 431 [290, 665] | 44 [37, 61] | 39 [24, 46] |  |  |
| type-while-streaming | 15/15 | 309.8 [298.1, 327.7] | 298.52 [297.94, 299.01] | 73.9 [52.9, 117.7] | 418 [259, 509] | 46 [38, 54] | 26 [21, 32] | 24 [16, 48] | 64 [24, 64] |
| stop-midstream | 15/15 | 315.2 [311.1, 329.8] | 348.25 [346.63, 350.63] |  | 0 [0, 11] | 0 [0, 1] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 320.8 [309.2, 333.8] | 439.64 [435.87, 453.99] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 320.8 | 308.5 | 328.1 | 348.7 |
| displayedCharsPerSecond | 15 | 375.87 | 375.42 | 376.06 | 376.22 |
| lastTextAfterServerMs | 15 | 12.3 | 10.9 | 13.8 | 17.4 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9436344 | 9430600 | 9460836 | 9465620 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 326.7 | 312.7 | 358.6 | 371 |
| displayedCharsPerSecond | 15 | 230.12 | 224.21 | 231.23 | 232.78 |
| lastTextAfterServerMs | 15 | 1747.1 | 1584 | 1933.1 | 2106.8 |
| blockingMs | 15 | 10396 | 10166 | 10481 | 10801 |
| longTaskCount | 15 | 61 | 58 | 62 | 64 |
| framesAbove50Ms | 15 | 52 | 49 | 52 | 55 |
| heapBytes | 15 | 11457492 | 11429516 | 11462888 | 11485540 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 324.9 | 310.4 | 331 | 335 |
| displayedCharsPerSecond | 15 | 996.38 | 987.34 | 999.97 | 1005.02 |
| lastTextAfterServerMs | 15 | 99.5 | 75.4 | 126.3 | 135.2 |
| blockingMs | 15 | 203 | 151 | 230 | 283 |
| longTaskCount | 15 | 18 | 12 | 19 | 20 |
| framesAbove50Ms | 15 | 13 | 10 | 14 | 15 |
| heapBytes | 15 | 10684348 | 10673108 | 10704408 | 10710876 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 349.9 | 308.8 | 362.4 | 371.5 |
| displayedCharsPerSecond | 15 | 298.64 | 297.73 | 298.98 | 299.59 |
| lastTextAfterServerMs | 15 | 101.3 | 64.7 | 104.8 | 136 |
| blockingMs | 15 | 431 | 290 | 467 | 665 |
| longTaskCount | 15 | 44 | 37 | 54 | 61 |
| framesAbove50Ms | 15 | 39 | 24 | 40 | 46 |
| heapBytes | 15 | 12751500 | 12734128 | 12754740 | 12809692 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 309.8 | 298.1 | 316.4 | 327.7 |
| displayedCharsPerSecond | 15 | 298.52 | 297.94 | 298.79 | 299.01 |
| lastTextAfterServerMs | 15 | 73.9 | 52.9 | 89.5 | 117.7 |
| blockingMs | 15 | 418 | 259 | 492 | 509 |
| longTaskCount | 15 | 46 | 38 | 49 | 54 |
| framesAbove50Ms | 15 | 26 | 21 | 30 | 32 |
| heapBytes | 15 | 10988824 | 10983188 | 11009556 | 11013232 |
| inputDurationP75Ms | 15 | 24 | 16 | 24 | 48 |
| inputDurationMaxMs | 15 | 64 | 24 | 64 | 64 |
| event.inputDelayMs | 167 | 0.2 | 0 | 0.3 | 2.2 |
| event.processingMs | 167 | 3.6 | 2.2 | 4.5 | 22.8 |
| event.presentationDelayMs | 167 | 12.4 | 7.1 | 13.2 | 60.6 |
| event.durationMs | 167 | 16 | 16 | 24 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 315.2 | 311.1 | 318.5 | 329.8 |
| displayedCharsPerSecond | 15 | 348.25 | 346.63 | 349.64 | 350.63 |
| blockingMs | 15 | 0 | 0 | 0 | 11 |
| longTaskCount | 15 | 0 | 0 | 0 | 1 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10283328 | 10280136 | 10284968 | 10306320 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 320.8 | 309.2 | 322.1 | 333.8 |
| displayedCharsPerSecond | 15 | 439.64 | 435.87 | 444.41 | 453.99 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9189832 | 9186108 | 9191436 | 9195072 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
