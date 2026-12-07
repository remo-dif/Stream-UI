# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 281.9 [273.7, 308] | 374.98 [374.58, 375.31] | 10.7 [9.4, 15.4] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 287.3 [278.9, 313.8] | 231.8 [206.87, 236.06] | 1589.5 [1312.4, 3354.4] | 9913 [9458, 11862] | 64 [60, 69] | 55 [49, 62] |  |  |
| stream-mixed-fast | 15/15 | 283.3 [276.2, 304.6] | 990.16 [976.66, 1000.73] | 83 [63.5, 130.7] | 118 [93, 201] | 12 [10, 14] | 16 [14, 18] |  |  |
| history-100 | 15/15 | 277.5 [261.5, 318.9] | 297.91 [296.97, 298.51] | 75.5 [54.5, 102.8] | 159 [123, 247] | 22 [14, 30] | 18 [12, 23] |  |  |
| type-while-streaming | 15/15 | 282.4 [271.3, 291.3] | 298.52 [298.25, 298.76] | 54.8 [50.2, 65.4] | 99 [81, 153] | 18 [11, 26] | 5 [2, 9] | 16 [16, 32] | 56 [24, 64] |
| stop-midstream | 15/15 | 277.9 [266.3, 293.2] | 341.09 [339.25, 343.2] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 284.1 [268.6, 290.6] | 422.7 [415.26, 429.28] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 281.9 | 273.7 | 285.4 | 308 |
| displayedCharsPerSecond | 15 | 374.98 | 374.58 | 375.04 | 375.31 |
| lastTextAfterServerMs | 15 | 10.7 | 9.4 | 12.9 | 15.4 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9446688 | 9423136 | 9455204 | 9462872 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 287.3 | 278.9 | 290.3 | 313.8 |
| displayedCharsPerSecond | 15 | 231.8 | 206.87 | 233.28 | 236.06 |
| lastTextAfterServerMs | 15 | 1589.5 | 1312.4 | 1723.2 | 3354.4 |
| blockingMs | 15 | 9913 | 9458 | 10093 | 11862 |
| longTaskCount | 15 | 64 | 60 | 65 | 69 |
| framesAbove50Ms | 15 | 55 | 49 | 55 | 62 |
| heapBytes | 15 | 11457004 | 11433260 | 11476368 | 11485564 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 283.3 | 276.2 | 287.8 | 304.6 |
| displayedCharsPerSecond | 15 | 990.16 | 976.66 | 993.18 | 1000.73 |
| lastTextAfterServerMs | 15 | 83 | 63.5 | 105.7 | 130.7 |
| blockingMs | 15 | 118 | 93 | 149 | 201 |
| longTaskCount | 15 | 12 | 10 | 13 | 14 |
| framesAbove50Ms | 15 | 16 | 14 | 17 | 18 |
| heapBytes | 15 | 10713280 | 10707788 | 10732400 | 10737748 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 277.5 | 261.5 | 302.3 | 318.9 |
| displayedCharsPerSecond | 15 | 297.91 | 296.97 | 298.14 | 298.51 |
| lastTextAfterServerMs | 15 | 75.5 | 54.5 | 85.2 | 102.8 |
| blockingMs | 15 | 159 | 123 | 195 | 247 |
| longTaskCount | 15 | 22 | 14 | 26 | 30 |
| framesAbove50Ms | 15 | 18 | 12 | 21 | 23 |
| heapBytes | 15 | 12747876 | 12735140 | 12770020 | 12803556 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 282.4 | 271.3 | 286.6 | 291.3 |
| displayedCharsPerSecond | 15 | 298.52 | 298.25 | 298.65 | 298.76 |
| lastTextAfterServerMs | 15 | 54.8 | 50.2 | 56.5 | 65.4 |
| blockingMs | 15 | 99 | 81 | 128 | 153 |
| longTaskCount | 15 | 18 | 11 | 21 | 26 |
| framesAbove50Ms | 15 | 5 | 2 | 6 | 9 |
| heapBytes | 15 | 10991460 | 10981096 | 11009944 | 11016528 |
| inputDurationP75Ms | 15 | 16 | 16 | 24 | 32 |
| inputDurationMaxMs | 15 | 56 | 24 | 64 | 64 |
| event.inputDelayMs | 213 | 0.2 | 0 | 0.2 | 1.8 |
| event.processingMs | 213 | 3 | 1.8 | 3.4 | 6.3 |
| event.presentationDelayMs | 213 | 13 | 9.5 | 13.5 | 61.2 |
| event.durationMs | 213 | 16 | 16 | 16 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 277.9 | 266.3 | 281.1 | 293.2 |
| displayedCharsPerSecond | 15 | 341.09 | 339.25 | 341.59 | 343.2 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10280212 | 10263320 | 10301244 | 10316176 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 284.1 | 268.6 | 284.8 | 290.6 |
| displayedCharsPerSecond | 15 | 422.7 | 415.26 | 426.61 | 429.28 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9186668 | 9184068 | 9188636 | 9190020 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
