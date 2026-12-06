# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 315 [309.6, 335.3] | 375.92 [375.49, 376.54] | 11 [8.9, 17] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 319.8 [302.8, 364.2] | 235.84 [231.22, 237.15] | 1354.5 [1268.9, 1644] | 9469 [9351, 9645] | 66 [65, 70] | 56 [54, 59] |  |  |
| stream-mixed-fast | 15/15 | 316.1 [301, 333.5] | 998.64 [988.82, 1008.5] | 90.1 [57.8, 123.4] | 98 [76, 153] | 9 [6, 12] | 7 [4, 9] |  |  |
| history-100 | 15/15 | 341 [321, 351.1] | 299.18 [298.57, 299.85] | 70 [48.8, 96] | 119 [41, 202] | 17 [13, 26] | 19 [10, 27] |  |  |
| type-while-streaming | 15/15 | 300.6 [287.3, 312.1] | 298.84 [298.47, 299.35] | 50.5 [47.5, 57.4] | 33 [13, 127] | 10 [6, 17] | 3 [1, 10] | 16 [16, 48] | 64 [24, 72] |
| stop-midstream | 13/15 | 310 [298.5, 321.9] | 347.91 [321.72, 350.57] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 319.9 [303.4, 356.9] | 445.15 [438.73, 457.86] |  | 0 [0, 8] | 0 [0, 1] | 0 [0, 1] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 315 | 309.6 | 329.9 | 335.3 |
| displayedCharsPerSecond | 15 | 375.92 | 375.49 | 376.06 | 376.54 |
| lastTextAfterServerMs | 15 | 11 | 8.9 | 11.6 | 17 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9446612 | 9425380 | 9459724 | 9464456 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 319.8 | 302.8 | 341.2 | 364.2 |
| displayedCharsPerSecond | 15 | 235.84 | 231.22 | 236.39 | 237.15 |
| lastTextAfterServerMs | 15 | 1354.5 | 1268.9 | 1575.5 | 1644 |
| blockingMs | 15 | 9469 | 9351 | 9520 | 9645 |
| longTaskCount | 15 | 66 | 65 | 67 | 70 |
| framesAbove50Ms | 15 | 56 | 54 | 57 | 59 |
| heapBytes | 15 | 11456732 | 11435452 | 11460516 | 11481316 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 316.1 | 301 | 331.8 | 333.5 |
| displayedCharsPerSecond | 15 | 998.64 | 988.82 | 1002.43 | 1008.5 |
| lastTextAfterServerMs | 15 | 90.1 | 57.8 | 111.8 | 123.4 |
| blockingMs | 15 | 98 | 76 | 142 | 153 |
| longTaskCount | 15 | 9 | 6 | 10 | 12 |
| framesAbove50Ms | 15 | 7 | 4 | 7 | 9 |
| heapBytes | 15 | 10683676 | 10673004 | 10710988 | 10714100 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 341 | 321 | 344.8 | 351.1 |
| displayedCharsPerSecond | 15 | 299.18 | 298.57 | 299.51 | 299.85 |
| lastTextAfterServerMs | 15 | 70 | 48.8 | 72.8 | 96 |
| blockingMs | 15 | 119 | 41 | 156 | 202 |
| longTaskCount | 15 | 17 | 13 | 22 | 26 |
| framesAbove50Ms | 15 | 19 | 10 | 22 | 27 |
| heapBytes | 15 | 12763512 | 12731360 | 12775744 | 12794320 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 300.6 | 287.3 | 304.1 | 312.1 |
| displayedCharsPerSecond | 15 | 298.84 | 298.47 | 299.09 | 299.35 |
| lastTextAfterServerMs | 15 | 50.5 | 47.5 | 53.3 | 57.4 |
| blockingMs | 15 | 33 | 13 | 76 | 127 |
| longTaskCount | 15 | 10 | 6 | 13 | 17 |
| framesAbove50Ms | 15 | 3 | 1 | 5 | 10 |
| heapBytes | 15 | 10997456 | 10977100 | 11010676 | 11024372 |
| inputDurationP75Ms | 15 | 16 | 16 | 24 | 48 |
| inputDurationMaxMs | 15 | 64 | 24 | 64 | 72 |
| event.inputDelayMs | 202 | 0.2 | 0 | 0.3 | 1 |
| event.processingMs | 202 | 2.8 | 1.1 | 3.3 | 15.6 |
| event.presentationDelayMs | 202 | 13.2 | 3.4 | 13.6 | 68.8 |
| event.durationMs | 202 | 16 | 16 | 16 | 72 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 13 | 310 | 298.5 | 315.5 | 321.9 |
| displayedCharsPerSecond | 13 | 347.91 | 321.72 | 349.5 | 350.57 |
| blockingMs | 13 | 0 | 0 | 0 | 0 |
| longTaskCount | 13 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 13 | 0 | 0 | 0 | 0 |
| heapBytes | 13 | 10290360 | 10272736 | 10312364 | 10339004 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

Repetition 14 failed correctness. See its raw JSON.

Repetition 15 failed correctness. See its raw JSON.

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 319.9 | 303.4 | 326.4 | 356.9 |
| displayedCharsPerSecond | 15 | 445.15 | 438.73 | 448.74 | 457.86 |
| blockingMs | 15 | 0 | 0 | 0 | 8 |
| longTaskCount | 15 | 0 | 0 | 0 | 1 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9186160 | 9181920 | 9189124 | 9190660 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
