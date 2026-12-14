# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 282.1 [267.9, 300.4] | 374.79 [374.55, 375.59] | 9.8 [9.3, 23.1] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 286.8 [270.9, 293.7] | 233.19 [229.94, 236.67] | 1480.6 [1270.6, 1702.1] | 9563 [9300, 9751] | 66 [65, 68] | 57 [54, 60] |  |  |
| stream-mixed-fast | 15/15 | 283.8 [270.2, 298] | 992.16 [977.63, 996.78] | 72.9 [58.2, 132.1] | 88 [56, 177] | 8 [6, 15] | 15 [13, 19] |  |  |
| history-100 | 15/15 | 275.3 [267.1, 290.4] | 297.79 [296.43, 298.36] | 66.8 [50.3, 126.4] | 155 [97, 224] | 19 [16, 23] | 18 [14, 23] |  |  |
| type-while-streaming | 15/15 | 281.5 [275, 301.9] | 298.52 [298.31, 298.74] | 49.5 [47, 57.9] | 77 [54, 98] | 10 [7, 13] | 3 [1, 5] | 16 [16, 32] | 64 [56, 64] |
| stop-midstream | 15/15 | 277.8 [267.1, 283.2] | 341.26 [338.93, 342.21] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 284.4 [265.7, 293.2] | 418.56 [413.28, 423.18] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 282.1 | 267.9 | 286.3 | 300.4 |
| displayedCharsPerSecond | 15 | 374.79 | 374.55 | 374.97 | 375.59 |
| lastTextAfterServerMs | 15 | 9.8 | 9.3 | 10.3 | 23.1 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9430764 | 9418000 | 9451364 | 9454756 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 286.8 | 270.9 | 291.2 | 293.7 |
| displayedCharsPerSecond | 15 | 233.19 | 229.94 | 234.49 | 236.67 |
| lastTextAfterServerMs | 15 | 1480.6 | 1270.6 | 1593.8 | 1702.1 |
| blockingMs | 15 | 9563 | 9300 | 9634 | 9751 |
| longTaskCount | 15 | 66 | 65 | 67 | 68 |
| framesAbove50Ms | 15 | 57 | 54 | 58 | 60 |
| heapBytes | 15 | 11455248 | 11431592 | 11458404 | 11485768 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 283.8 | 270.2 | 288.4 | 298 |
| displayedCharsPerSecond | 15 | 992.16 | 977.63 | 995.58 | 996.78 |
| lastTextAfterServerMs | 15 | 72.9 | 58.2 | 97.2 | 132.1 |
| blockingMs | 15 | 88 | 56 | 130 | 177 |
| longTaskCount | 15 | 8 | 6 | 9 | 15 |
| framesAbove50Ms | 15 | 15 | 13 | 17 | 19 |
| heapBytes | 15 | 10718840 | 10704124 | 10735092 | 10740592 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 275.3 | 267.1 | 282.4 | 290.4 |
| displayedCharsPerSecond | 15 | 297.79 | 296.43 | 297.92 | 298.36 |
| lastTextAfterServerMs | 15 | 66.8 | 50.3 | 72.1 | 126.4 |
| blockingMs | 15 | 155 | 97 | 177 | 224 |
| longTaskCount | 15 | 19 | 16 | 20 | 23 |
| framesAbove50Ms | 15 | 18 | 14 | 19 | 23 |
| heapBytes | 15 | 12743388 | 12731192 | 12762412 | 12767020 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 281.5 | 275 | 284.9 | 301.9 |
| displayedCharsPerSecond | 15 | 298.52 | 298.31 | 298.59 | 298.74 |
| lastTextAfterServerMs | 15 | 49.5 | 47 | 52.2 | 57.9 |
| blockingMs | 15 | 77 | 54 | 86 | 98 |
| longTaskCount | 15 | 10 | 7 | 12 | 13 |
| framesAbove50Ms | 15 | 3 | 1 | 4 | 5 |
| heapBytes | 15 | 10987716 | 10971680 | 11004668 | 11012912 |
| inputDurationP75Ms | 15 | 16 | 16 | 24 | 32 |
| inputDurationMaxMs | 15 | 64 | 56 | 64 | 64 |
| event.inputDelayMs | 201 | 0.2 | 0 | 0.3 | 2.9 |
| event.processingMs | 201 | 2.9 | 2 | 3.4 | 7 |
| event.presentationDelayMs | 201 | 13.2 | 8.8 | 13.6 | 61.3 |
| event.durationMs | 201 | 16 | 16 | 16 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 277.8 | 267.1 | 279.3 | 283.2 |
| displayedCharsPerSecond | 15 | 341.26 | 338.93 | 341.82 | 342.21 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10277860 | 10272972 | 10283464 | 10301728 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 284.4 | 265.7 | 288.4 | 293.2 |
| displayedCharsPerSecond | 15 | 418.56 | 413.28 | 420.89 | 423.18 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9184016 | 9179060 | 9187396 | 9191280 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
