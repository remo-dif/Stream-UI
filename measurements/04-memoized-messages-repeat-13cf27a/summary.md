# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 290 [269.6, 309.1] | 375 [374.71, 375.29] | 11.9 [9.4, 20.8] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 311 [300.7, 325.8] | 246.5 [238.04, 250.04] | 720 [533.4, 1207] | 10458 [10174, 10887] | 58 [56, 61] | 51 [50, 53] |  |  |
| stream-mixed-fast | 15/15 | 287.2 [281, 298.2] | 988.43 [973.38, 994.85] | 106.6 [73.1, 159.1] | 431 [177, 911] | 22 [14, 36] | 22 [15, 25] |  |  |
| history-100 | 15/15 | 272.4 [260.7, 290.1] | 297.73 [295.61, 298.43] | 59.3 [48.7, 166.7] | 170 [111, 788] | 22 [16, 66] | 22 [13, 60] |  |  |
| type-while-streaming | 15/15 | 285.5 [273.8, 297.2] | 298.5 [297.15, 298.85] | 53.2 [48.9, 117.3] | 168 [58, 1173] | 22 [8, 44] | 10 [1, 28] | 16 [16, 32] | 56 [32, 64] |
| stop-midstream | 15/15 | 281.1 [269.3, 285.1] | 341.4 [336.53, 344.3] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 279.6 [266.1, 296.6] | 420.59 [413.11, 429.4] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 290 | 269.6 | 296.3 | 309.1 |
| displayedCharsPerSecond | 15 | 375 | 374.71 | 375.13 | 375.29 |
| lastTextAfterServerMs | 15 | 11.9 | 9.4 | 13.5 | 20.8 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9429692 | 9415012 | 9448308 | 9450892 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 311 | 300.7 | 319.3 | 325.8 |
| displayedCharsPerSecond | 15 | 246.5 | 238.04 | 248.79 | 250.04 |
| lastTextAfterServerMs | 15 | 720 | 533.4 | 922.8 | 1207 |
| blockingMs | 15 | 10458 | 10174 | 10567 | 10887 |
| longTaskCount | 15 | 58 | 56 | 59 | 61 |
| framesAbove50Ms | 15 | 51 | 50 | 52 | 53 |
| heapBytes | 15 | 11438952 | 11414536 | 11462388 | 11473512 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 287.2 | 281 | 294 | 298.2 |
| displayedCharsPerSecond | 15 | 988.43 | 973.38 | 990.97 | 994.85 |
| lastTextAfterServerMs | 15 | 106.6 | 73.1 | 131.8 | 159.1 |
| blockingMs | 15 | 431 | 177 | 548 | 911 |
| longTaskCount | 15 | 22 | 14 | 27 | 36 |
| framesAbove50Ms | 15 | 22 | 15 | 23 | 25 |
| heapBytes | 15 | 10680836 | 10656256 | 10685664 | 10721216 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 272.4 | 260.7 | 280.2 | 290.1 |
| displayedCharsPerSecond | 15 | 297.73 | 295.61 | 298.09 | 298.43 |
| lastTextAfterServerMs | 15 | 59.3 | 48.7 | 90.6 | 166.7 |
| blockingMs | 15 | 170 | 111 | 257 | 788 |
| longTaskCount | 15 | 22 | 16 | 39 | 66 |
| framesAbove50Ms | 15 | 22 | 13 | 33 | 60 |
| heapBytes | 15 | 12732820 | 12724228 | 12746848 | 12780676 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 285.5 | 273.8 | 290.2 | 297.2 |
| displayedCharsPerSecond | 15 | 298.5 | 297.15 | 298.61 | 298.85 |
| lastTextAfterServerMs | 15 | 53.2 | 48.9 | 57 | 117.3 |
| blockingMs | 15 | 168 | 58 | 297 | 1173 |
| longTaskCount | 15 | 22 | 8 | 35 | 44 |
| framesAbove50Ms | 15 | 10 | 1 | 18 | 28 |
| heapBytes | 15 | 10978132 | 10969660 | 10992928 | 11010304 |
| inputDurationP75Ms | 15 | 16 | 16 | 24 | 32 |
| inputDurationMaxMs | 15 | 56 | 32 | 64 | 64 |
| event.inputDelayMs | 207 | 0.2 | 0 | 0.3 | 1.3 |
| event.processingMs | 207 | 3.2 | 2.2 | 3.8 | 7.3 |
| event.presentationDelayMs | 207 | 12.8 | 8.4 | 13.4 | 61.2 |
| event.durationMs | 207 | 16 | 16 | 16 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 281.1 | 269.3 | 282.6 | 285.1 |
| displayedCharsPerSecond | 15 | 341.4 | 336.53 | 342.87 | 344.3 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10271044 | 10260520 | 10275636 | 10281596 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 279.6 | 266.1 | 288 | 296.6 |
| displayedCharsPerSecond | 15 | 420.59 | 413.11 | 422.94 | 429.4 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9182300 | 9178812 | 9185692 | 9188004 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
