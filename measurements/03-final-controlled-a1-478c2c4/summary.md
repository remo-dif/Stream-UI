# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 283.6 [273.7, 296.6] | 374.98 [374.39, 375.31] | 10.1 [9.3, 20.9] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 301.2 [291.8, 319.3] | 248.5 [245.08, 251.21] | 606.5 [450.9, 783.4] | 9496 [9231, 9638] | 67 [66, 70] | 58 [56, 60] |  |  |
| stream-mixed-fast | 15/15 | 278.6 [267.6, 294.6] | 992.34 [980.46, 998.77] | 74.4 [52.7, 116.9] | 79 [53, 155] | 7 [4, 10] | 16 [14, 17] |  |  |
| history-100 | 15/15 | 1447.5 [1380.5, 1512.7] | 302.67 [300.24, 305.57] | 632.3 [531.8, 737.2] | 12441 [12291, 12562] | 35 [34, 36] | 35 [34, 36] |  |  |
| type-while-streaming | 15/15 | 277.5 [265.4, 284.9] | 298.49 [298.23, 298.76] | 48.2 [45.6, 54] | 66 [50, 110] | 12 [5, 16] | 3 [1, 10] | 16 [16, 16] | 64 [24, 64] |
| stop-midstream | 15/15 | 280.9 [268.2, 291.1] | 341.96 [337.69, 343.89] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 288.1 [274.1, 298.6] | 421.91 [414.97, 436] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 2] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 283.6 | 273.7 | 287.3 | 296.6 |
| displayedCharsPerSecond | 15 | 374.98 | 374.39 | 375.16 | 375.31 |
| lastTextAfterServerMs | 15 | 10.1 | 9.3 | 12.3 | 20.9 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9446428 | 9414508 | 9448628 | 9454668 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 301.2 | 291.8 | 308.3 | 319.3 |
| displayedCharsPerSecond | 15 | 248.5 | 245.08 | 250.47 | 251.21 |
| lastTextAfterServerMs | 15 | 606.5 | 450.9 | 728 | 783.4 |
| blockingMs | 15 | 9496 | 9231 | 9583 | 9638 |
| longTaskCount | 15 | 67 | 66 | 68 | 70 |
| framesAbove50Ms | 15 | 58 | 56 | 59 | 60 |
| heapBytes | 15 | 11445000 | 11420736 | 11448328 | 11470764 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 278.6 | 267.6 | 283.3 | 294.6 |
| displayedCharsPerSecond | 15 | 992.34 | 980.46 | 997.73 | 998.77 |
| lastTextAfterServerMs | 15 | 74.4 | 52.7 | 96 | 116.9 |
| blockingMs | 15 | 79 | 53 | 100 | 155 |
| longTaskCount | 15 | 7 | 4 | 9 | 10 |
| framesAbove50Ms | 15 | 16 | 14 | 16 | 17 |
| heapBytes | 15 | 10709000 | 10698288 | 10720860 | 10730076 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 1447.5 | 1380.5 | 1472 | 1512.7 |
| displayedCharsPerSecond | 15 | 302.67 | 300.24 | 303.54 | 305.57 |
| lastTextAfterServerMs | 15 | 632.3 | 531.8 | 710.7 | 737.2 |
| blockingMs | 15 | 12441 | 12291 | 12496 | 12562 |
| longTaskCount | 15 | 35 | 34 | 35 | 36 |
| framesAbove50Ms | 15 | 35 | 34 | 35 | 36 |
| heapBytes | 15 | 13200252 | 13163708 | 13207064 | 13215144 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 277.5 | 265.4 | 278.9 | 284.9 |
| displayedCharsPerSecond | 15 | 298.49 | 298.23 | 298.6 | 298.76 |
| lastTextAfterServerMs | 15 | 48.2 | 45.6 | 51.7 | 54 |
| blockingMs | 15 | 66 | 50 | 73 | 110 |
| longTaskCount | 15 | 12 | 5 | 14 | 16 |
| framesAbove50Ms | 15 | 3 | 1 | 4 | 10 |
| heapBytes | 15 | 10984008 | 10970172 | 10999612 | 11005204 |
| inputDurationP75Ms | 15 | 16 | 16 | 16 | 16 |
| inputDurationMaxMs | 15 | 64 | 24 | 64 | 64 |
| event.inputDelayMs | 264 | 0.2 | 0 | 0.2 | 1.2 |
| event.processingMs | 264 | 7.25 | 2.8 | 11.9 | 15.6 |
| event.presentationDelayMs | 264 | 8.95 | 1.3 | 11.2 | 60.9 |
| event.durationMs | 264 | 16 | 16 | 16 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 280.9 | 268.2 | 284 | 291.1 |
| displayedCharsPerSecond | 15 | 341.96 | 337.69 | 342.7 | 343.89 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10275800 | 10269840 | 10277088 | 10287952 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 288.1 | 274.1 | 291.5 | 298.6 |
| displayedCharsPerSecond | 15 | 421.91 | 414.97 | 427.16 | 436 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 2 |
| heapBytes | 15 | 9185736 | 9179596 | 9188532 | 9189212 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
