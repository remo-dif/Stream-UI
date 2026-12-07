# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 313.3 [305.4, 342.7] | 375.84 [375.51, 376.13] | 10.6 [9.9, 12.3] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 320.5 [308.4, 349.9] | 233.73 [229.69, 236.28] | 1484.5 [1328.3, 1741.6] | 9742 [9538, 9943] | 66 [64, 67] | 57 [54, 59] |  |  |
| stream-mixed-fast | 15/15 | 319.1 [313.7, 335.9] | 999.02 [991.92, 1008.63] | 86.3 [57.6, 108.1] | 114 [74, 145] | 10 [8, 13] | 7 [6, 10] |  |  |
| history-100 | 15/15 | 337 [322.8, 405.2] | 298.76 [298.41, 299.54] | 86.7 [51, 93.9] | 141 [100, 593] | 23 [18, 27] | 17 [10, 25] |  |  |
| type-while-streaming | 15/15 | 303.3 [290, 332] | 298.97 [298.68, 299.31] | 51.7 [48.5, 60.7] | 110 [20, 178] | 19 [11, 27] | 5 [3, 13] | 16 [16, 32] | 56 [24, 64] |
| stop-midstream | 15/15 | 313.5 [297.8, 330.6] | 348.37 [345.04, 351.88] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 315.5 [305.9, 329.9] | 442.74 [435.81, 450.93] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 313.3 | 305.4 | 316.8 | 342.7 |
| displayedCharsPerSecond | 15 | 375.84 | 375.51 | 376.02 | 376.13 |
| lastTextAfterServerMs | 15 | 10.6 | 9.9 | 11.1 | 12.3 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9435232 | 9429088 | 9457180 | 9462432 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 320.5 | 308.4 | 321.9 | 349.9 |
| displayedCharsPerSecond | 15 | 233.73 | 229.69 | 235.3 | 236.28 |
| lastTextAfterServerMs | 15 | 1484.5 | 1328.3 | 1636 | 1741.6 |
| blockingMs | 15 | 9742 | 9538 | 9800 | 9943 |
| longTaskCount | 15 | 66 | 64 | 66 | 67 |
| framesAbove50Ms | 15 | 57 | 54 | 57 | 59 |
| heapBytes | 15 | 11459216 | 11434508 | 11463216 | 11480300 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 319.1 | 313.7 | 328.1 | 335.9 |
| displayedCharsPerSecond | 15 | 999.02 | 991.92 | 1004.79 | 1008.63 |
| lastTextAfterServerMs | 15 | 86.3 | 57.6 | 97.1 | 108.1 |
| blockingMs | 15 | 114 | 74 | 126 | 145 |
| longTaskCount | 15 | 10 | 8 | 11 | 13 |
| framesAbove50Ms | 15 | 7 | 6 | 8 | 10 |
| heapBytes | 15 | 10685152 | 10676680 | 10707016 | 10714212 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 337 | 322.8 | 342.1 | 405.2 |
| displayedCharsPerSecond | 15 | 298.76 | 298.41 | 299.19 | 299.54 |
| lastTextAfterServerMs | 15 | 86.7 | 51 | 91 | 93.9 |
| blockingMs | 15 | 141 | 100 | 177 | 593 |
| longTaskCount | 15 | 23 | 18 | 25 | 27 |
| framesAbove50Ms | 15 | 17 | 10 | 20 | 25 |
| heapBytes | 15 | 12756172 | 12729480 | 12775344 | 12798364 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 303.3 | 290 | 306.8 | 332 |
| displayedCharsPerSecond | 15 | 298.97 | 298.68 | 299.15 | 299.31 |
| lastTextAfterServerMs | 15 | 51.7 | 48.5 | 54 | 60.7 |
| blockingMs | 15 | 110 | 20 | 124 | 178 |
| longTaskCount | 15 | 19 | 11 | 21 | 27 |
| framesAbove50Ms | 15 | 5 | 3 | 6 | 13 |
| heapBytes | 15 | 10991728 | 10981324 | 11011868 | 11015176 |
| inputDurationP75Ms | 15 | 16 | 16 | 24 | 32 |
| inputDurationMaxMs | 15 | 56 | 24 | 64 | 64 |
| event.inputDelayMs | 203 | 0.2 | 0 | 0.3 | 1.4 |
| event.processingMs | 203 | 3 | 2.1 | 3.4 | 16.2 |
| event.presentationDelayMs | 203 | 13.1 | 1.8 | 13.6 | 61 |
| event.durationMs | 203 | 16 | 16 | 24 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 313.5 | 297.8 | 316.1 | 330.6 |
| displayedCharsPerSecond | 15 | 348.37 | 345.04 | 348.69 | 351.88 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10281544 | 10277640 | 10288232 | 10313772 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 315.5 | 305.9 | 328 | 329.9 |
| displayedCharsPerSecond | 15 | 442.74 | 435.81 | 446.36 | 450.93 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9192748 | 9183916 | 9193464 | 9194444 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
