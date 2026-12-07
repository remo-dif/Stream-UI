# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 284.5 [272.6, 303.7] | 375.04 [374.56, 375.31] | 10.9 [9.5, 14.7] | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |
| stream-code | 15/15 | 287.2 [276.6, 303.1] | 231.29 [228.51, 235.67] | 1614.7 [1327.8, 1798.4] | 9784 [9523, 10333] | 65 [55, 66] | 55 [47, 58] |  |  |
| stream-mixed-fast | 15/15 | 284 [272, 303.9] | 987.34 [981.33, 994.45] | 94.7 [63.3, 127.3] | 116 [72, 152] | 11 [8, 15] | 15 [14, 18] |  |  |
| history-100 | 15/15 | 279.4 [266.4, 318.4] | 297.76 [296.65, 298.82] | 77.8 [56.5, 125.6] | 170 [111, 362] | 22 [18, 29] | 18 [12, 25] |  |  |
| type-while-streaming | 15/15 | 284.2 [278.3, 295.2] | 298.61 [298.22, 298.77] | 54.9 [49.3, 65.3] | 116 [79, 205] | 19 [14, 24] | 7 [2, 12] | 16 [16, 24] | 64 [40, 64] |
| stop-midstream | 15/15 | 277.8 [268.9, 288.8] | 341.57 [338.16, 343.57] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 281.5 [271.5, 295] | 418.86 [415.14, 429.9] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 284.5 | 272.6 | 291.5 | 303.7 |
| displayedCharsPerSecond | 15 | 375.04 | 374.56 | 375.13 | 375.31 |
| lastTextAfterServerMs | 15 | 10.9 | 9.5 | 11.4 | 14.7 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9453088 | 9420828 | 9455876 | 9459872 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 287.2 | 276.6 | 291.3 | 303.1 |
| displayedCharsPerSecond | 15 | 231.29 | 228.51 | 232.8 | 235.67 |
| lastTextAfterServerMs | 15 | 1614.7 | 1327.8 | 1666 | 1798.4 |
| blockingMs | 15 | 9784 | 9523 | 9870 | 10333 |
| longTaskCount | 15 | 65 | 55 | 66 | 66 |
| framesAbove50Ms | 15 | 55 | 47 | 56 | 58 |
| heapBytes | 15 | 11455880 | 11428900 | 11472548 | 11488224 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 284 | 272 | 291 | 303.9 |
| displayedCharsPerSecond | 15 | 987.34 | 981.33 | 993.86 | 994.45 |
| lastTextAfterServerMs | 15 | 94.7 | 63.3 | 109.9 | 127.3 |
| blockingMs | 15 | 116 | 72 | 143 | 152 |
| longTaskCount | 15 | 11 | 8 | 13 | 15 |
| framesAbove50Ms | 15 | 15 | 14 | 17 | 18 |
| heapBytes | 15 | 10712656 | 10708396 | 10731096 | 10738436 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 279.4 | 266.4 | 289 | 318.4 |
| displayedCharsPerSecond | 15 | 297.76 | 296.65 | 298.05 | 298.82 |
| lastTextAfterServerMs | 15 | 77.8 | 56.5 | 95.9 | 125.6 |
| blockingMs | 15 | 170 | 111 | 187 | 362 |
| longTaskCount | 15 | 22 | 18 | 26 | 29 |
| framesAbove50Ms | 15 | 18 | 12 | 20 | 25 |
| heapBytes | 15 | 12747364 | 12740136 | 12776588 | 12800724 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 284.2 | 278.3 | 285.9 | 295.2 |
| displayedCharsPerSecond | 15 | 298.61 | 298.22 | 298.67 | 298.77 |
| lastTextAfterServerMs | 15 | 54.9 | 49.3 | 57.3 | 65.3 |
| blockingMs | 15 | 116 | 79 | 142 | 205 |
| longTaskCount | 15 | 19 | 14 | 22 | 24 |
| framesAbove50Ms | 15 | 7 | 2 | 8 | 12 |
| heapBytes | 15 | 10986076 | 10974416 | 11006556 | 11011780 |
| inputDurationP75Ms | 15 | 16 | 16 | 24 | 24 |
| inputDurationMaxMs | 15 | 64 | 40 | 64 | 64 |
| event.inputDelayMs | 201 | 0.2 | 0 | 0.2 | 0.8 |
| event.processingMs | 201 | 3 | 1.7 | 3.5 | 7.3 |
| event.presentationDelayMs | 201 | 13.1 | 9.9 | 20.1 | 61.1 |
| event.durationMs | 201 | 16 | 16 | 24 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 277.8 | 268.9 | 282.8 | 288.8 |
| displayedCharsPerSecond | 15 | 341.57 | 338.16 | 342.83 | 343.57 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10277972 | 10270520 | 10279076 | 10308196 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 281.5 | 271.5 | 286.1 | 295 |
| displayedCharsPerSecond | 15 | 418.86 | 415.14 | 423.85 | 429.9 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9187660 | 9183816 | 9189892 | 9192312 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
