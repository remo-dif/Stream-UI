# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 287.6 [275.7, 300.8] | 375.12 [374.72, 375.47] | 11.5 [10, 13.5] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 311.2 [299.3, 323.7] | 247.04 [243.79, 251.38] | 691.4 [461.1, 880.6] | 9846 [9719, 10146] | 64 [62, 66] | 56 [54, 57] |  |  |
| stream-mixed-fast | 15/15 | 285 [273.8, 295] | 987.79 [980.19, 996.81] | 84.4 [62.6, 128.2] | 108 [88, 143] | 11 [9, 13] | 15 [14, 18] |  |  |
| history-100 | 15/15 | 1517.1 [1469.7, 1751.3] | 303.83 [297.3, 307.28] | 693.3 [466.2, 926.5] | 12704 [12510, 12884] | 33 [32, 33] | 33 [32, 34] |  |  |
| type-while-streaming | 15/15 | 280.9 [273.9, 308.2] | 298.46 [297.52, 299] | 59.7 [48.1, 116.6] | 145 [111, 1370] | 27 [19, 81] | 14 [3, 44] | 24 [16, 32] | 56 [24, 64] |
| stop-midstream | 15/15 | 283 [276.1, 300.2] | 341.67 [339.73, 344.81] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |
| error-midstream | 15/15 | 284.2 [273.7, 309.2] | 420.65 [417.26, 427.72] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 287.6 | 275.7 | 293.7 | 300.8 |
| displayedCharsPerSecond | 15 | 375.12 | 374.72 | 375.27 | 375.47 |
| lastTextAfterServerMs | 15 | 11.5 | 10 | 12.4 | 13.5 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9420448 | 9415700 | 9443600 | 9457632 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 311.2 | 299.3 | 317.3 | 323.7 |
| displayedCharsPerSecond | 15 | 247.04 | 243.79 | 249.05 | 251.38 |
| lastTextAfterServerMs | 15 | 691.4 | 461.1 | 813 | 880.6 |
| blockingMs | 15 | 9846 | 9719 | 10022 | 10146 |
| longTaskCount | 15 | 64 | 62 | 65 | 66 |
| framesAbove50Ms | 15 | 56 | 54 | 57 | 57 |
| heapBytes | 15 | 11444616 | 11417316 | 11466248 | 11472064 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 285 | 273.8 | 288.4 | 295 |
| displayedCharsPerSecond | 15 | 987.79 | 980.19 | 996.1 | 996.81 |
| lastTextAfterServerMs | 15 | 84.4 | 62.6 | 118.3 | 128.2 |
| blockingMs | 15 | 108 | 88 | 123 | 143 |
| longTaskCount | 15 | 11 | 9 | 13 | 13 |
| framesAbove50Ms | 15 | 15 | 14 | 17 | 18 |
| heapBytes | 15 | 10703140 | 10696916 | 10723600 | 10725944 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 1517.1 | 1469.7 | 1572.8 | 1751.3 |
| displayedCharsPerSecond | 15 | 303.83 | 297.3 | 306.86 | 307.28 |
| lastTextAfterServerMs | 15 | 693.3 | 466.2 | 793.1 | 926.5 |
| blockingMs | 15 | 12704 | 12510 | 12754 | 12884 |
| longTaskCount | 15 | 33 | 32 | 33 | 33 |
| framesAbove50Ms | 15 | 33 | 32 | 33 | 34 |
| heapBytes | 15 | 13201512 | 13166568 | 13218396 | 13236404 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 280.9 | 273.9 | 287.2 | 308.2 |
| displayedCharsPerSecond | 15 | 298.46 | 297.52 | 298.5 | 299 |
| lastTextAfterServerMs | 15 | 59.7 | 48.1 | 78.4 | 116.6 |
| blockingMs | 15 | 145 | 111 | 770 | 1370 |
| longTaskCount | 15 | 27 | 19 | 59 | 81 |
| framesAbove50Ms | 15 | 14 | 3 | 33 | 44 |
| heapBytes | 15 | 10975784 | 10943484 | 10994364 | 11006384 |
| inputDurationP75Ms | 15 | 24 | 16 | 24 | 32 |
| inputDurationMaxMs | 15 | 56 | 24 | 64 | 64 |
| event.inputDelayMs | 273 | 0.2 | 0 | 0.3 | 0.9 |
| event.processingMs | 273 | 8.3 | 2.9 | 14.4 | 27 |
| event.presentationDelayMs | 273 | 9 | 1.5 | 10.8 | 60.7 |
| event.durationMs | 273 | 16 | 16 | 24 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 283 | 276.1 | 287 | 300.2 |
| displayedCharsPerSecond | 15 | 341.67 | 339.73 | 342.36 | 344.81 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 10276408 | 10270892 | 10285484 | 10287188 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 284.2 | 273.7 | 289.4 | 309.2 |
| displayedCharsPerSecond | 15 | 420.65 | 417.26 | 422.09 | 427.72 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9186092 | 9179920 | 9187800 | 9190424 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
