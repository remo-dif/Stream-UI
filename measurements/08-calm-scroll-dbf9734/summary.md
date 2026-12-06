# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 314.8 [297.4, 337.3] | 375.78 [375.5, 376.04] | 13.1 [9.5, 18] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 322.4 [307.2, 357.1] | 226.17 [222.72, 232.08] | 2009.6 [1580.5, 2199.9] | 10704 [10403, 10882] | 56 [53, 60] | 50 [48, 51] |  |  |
| stream-mixed-fast | 15/15 | 318.4 [305.2, 335.7] | 999.42 [977.5, 1006.76] | 85.5 [63.4, 159.7] | 280 [233, 345] | 20 [17, 24] | 13 [10, 17] |  |  |
| history-100 | 15/15 | 337.3 [322.8, 357.6] | 298.52 [297.61, 299.29] | 98.5 [61, 135.5] | 597 [467, 790] | 51 [44, 59] | 46 [40, 52] |  |  |
| type-while-streaming | 15/15 | 308.8 [297.6, 324.3] | 298.81 [296.8, 299.22] | 67.2 [55.6, 146.8] | 370 [118, 838] | 44 [20, 57] | 23 [6, 36] | 24 [16, 48] | 56 [24, 64] |
| stop-midstream | 15/15 | 317.8 [306.3, 328.8] | 348.69 [345.66, 350.33] |  | 0 [0, 4] | 0 [0, 1] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 315.2 [302.3, 328.9] | 441.68 [437.49, 448.87] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 314.8 | 297.4 | 323.8 | 337.3 |
| displayedCharsPerSecond | 15 | 375.78 | 375.5 | 375.9 | 376.04 |
| lastTextAfterServerMs | 15 | 13.1 | 9.5 | 14.7 | 18 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9435364 | 9427012 | 9459312 | 9466000 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 322.4 | 307.2 | 348.4 | 357.1 |
| displayedCharsPerSecond | 15 | 226.17 | 222.72 | 227.22 | 232.08 |
| lastTextAfterServerMs | 15 | 2009.6 | 1580.5 | 2099.5 | 2199.9 |
| blockingMs | 15 | 10704 | 10403 | 10748 | 10882 |
| longTaskCount | 15 | 56 | 53 | 58 | 60 |
| framesAbove50Ms | 15 | 50 | 48 | 50 | 51 |
| heapBytes | 15 | 11453924 | 11447012 | 11457068 | 11478308 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 318.4 | 305.2 | 330.8 | 335.7 |
| displayedCharsPerSecond | 15 | 999.42 | 977.5 | 1003.42 | 1006.76 |
| lastTextAfterServerMs | 15 | 85.5 | 63.4 | 129.3 | 159.7 |
| blockingMs | 15 | 280 | 233 | 325 | 345 |
| longTaskCount | 15 | 20 | 17 | 22 | 24 |
| framesAbove50Ms | 15 | 13 | 10 | 15 | 17 |
| heapBytes | 15 | 10701252 | 10679832 | 10713976 | 10717924 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 337.3 | 322.8 | 347.8 | 357.6 |
| displayedCharsPerSecond | 15 | 298.52 | 297.61 | 299.05 | 299.29 |
| lastTextAfterServerMs | 15 | 98.5 | 61 | 110.8 | 135.5 |
| blockingMs | 15 | 597 | 467 | 673 | 790 |
| longTaskCount | 15 | 51 | 44 | 55 | 59 |
| framesAbove50Ms | 15 | 46 | 40 | 48 | 52 |
| heapBytes | 15 | 12732300 | 12727344 | 12742984 | 12761968 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 308.8 | 297.6 | 313.1 | 324.3 |
| displayedCharsPerSecond | 15 | 298.81 | 296.8 | 298.99 | 299.22 |
| lastTextAfterServerMs | 15 | 67.2 | 55.6 | 80.8 | 146.8 |
| blockingMs | 15 | 370 | 118 | 531 | 838 |
| longTaskCount | 15 | 44 | 20 | 55 | 57 |
| framesAbove50Ms | 15 | 23 | 6 | 33 | 36 |
| heapBytes | 15 | 10987828 | 10980240 | 11004604 | 11010024 |
| inputDurationP75Ms | 15 | 24 | 16 | 32 | 48 |
| inputDurationMaxMs | 15 | 56 | 24 | 64 | 64 |
| event.inputDelayMs | 167 | 0.2 | 0 | 0.3 | 1.2 |
| event.processingMs | 167 | 3.4 | 2.3 | 4.5 | 18 |
| event.presentationDelayMs | 167 | 12.7 | 2.4 | 13.4 | 61.3 |
| event.durationMs | 167 | 16 | 16 | 24 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 317.8 | 306.3 | 320.1 | 328.8 |
| displayedCharsPerSecond | 15 | 348.69 | 345.66 | 349.84 | 350.33 |
| blockingMs | 15 | 0 | 0 | 2 | 4 |
| longTaskCount | 15 | 0 | 0 | 1 | 1 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10282928 | 10273700 | 10286388 | 10312932 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 315.2 | 302.3 | 322.7 | 328.9 |
| displayedCharsPerSecond | 15 | 441.68 | 437.49 | 442.68 | 448.87 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9190088 | 9184092 | 9193364 | 9195044 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
