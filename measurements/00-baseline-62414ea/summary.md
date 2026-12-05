# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| error-midstream | 15/15 | 298 [288.8, 313.7] | 430.66 [423.3, 436.46] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |
| history-100 | 15/15 | 2018.5 [1863.3, 2165] | 303.5 [298.21, 310.26] | 884.2 [599.6, 1172.9] | 13637 [13235, 13820] | 26 [25, 27] | 26 [25, 27] |  |  |
| stop-midstream | 15/15 | 298.4 [290.8, 307.5] | 342.73 [340.24, 345.32] |  | 0 [0, 34] | 0 [0, 1] | 0 [0, 2] |  |  |
| stream-code | 15/15 | 330.8 [314.2, 355.2] | 241.18 [237.77, 248.19] | 1042.3 [634.4, 1251.8] | 11290 [10936, 11600] | 52 [47, 55] | 48 [44, 51] |  |  |
| stream-mixed-fast | 15/15 | 296.8 [286.2, 307.1] | 983.16 [975.72, 994.58] | 122.6 [75.8, 156.7] | 456 [301, 657] | 29 [22, 33] | 22 [19, 24] |  |  |
| stream-prose | 15/15 | 305.8 [288, 321.4] | 375.26 [374.78, 375.5] | 14.1 [9.7, 21.9] | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |
| type-while-streaming | 15/15 | 295.7 [286.5, 312.7] | 297.33 [296.44, 298.25] | 112.7 [75.3, 154.8] | 1037 [766, 1279] | 67 [59, 80] | 39 [32, 47] | 32 [24, 40] | 56 [40, 72] |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 298 | 288.8 | 305.9 | 313.7 |
| displayedCharsPerSecond | 15 | 430.66 | 423.3 | 433.31 | 436.46 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9682736 | 9677512 | 9686500 | 9689476 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 2018.5 | 1863.3 | 2047.7 | 2165 |
| displayedCharsPerSecond | 15 | 303.5 | 298.21 | 307.94 | 310.26 |
| lastTextAfterServerMs | 15 | 884.2 | 599.6 | 1013.3 | 1172.9 |
| blockingMs | 15 | 13637 | 13235 | 13708 | 13820 |
| longTaskCount | 15 | 26 | 25 | 26 | 27 |
| framesAbove50Ms | 15 | 26 | 25 | 26 | 27 |
| heapBytes | 15 | 13679796 | 13648224 | 13685388 | 13695092 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 298.4 | 290.8 | 302.6 | 307.5 |
| displayedCharsPerSecond | 15 | 342.73 | 340.24 | 344.85 | 345.32 |
| blockingMs | 15 | 0 | 0 | 0 | 34 |
| longTaskCount | 15 | 0 | 0 | 0 | 1 |
| framesAbove50Ms | 15 | 0 | 0 | 1 | 2 |
| heapBytes | 15 | 10831180 | 10825352 | 10835672 | 10839616 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 330.8 | 314.2 | 333 | 355.2 |
| displayedCharsPerSecond | 15 | 241.18 | 237.77 | 243.45 | 248.19 |
| lastTextAfterServerMs | 15 | 1042.3 | 634.4 | 1187.3 | 1251.8 |
| blockingMs | 15 | 11290 | 10936 | 11456 | 11600 |
| longTaskCount | 15 | 52 | 47 | 54 | 55 |
| framesAbove50Ms | 15 | 48 | 44 | 49 | 51 |
| heapBytes | 15 | 11901604 | 11871480 | 11905752 | 11917332 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 296.8 | 286.2 | 302.1 | 307.1 |
| displayedCharsPerSecond | 15 | 983.16 | 975.72 | 991.12 | 994.58 |
| lastTextAfterServerMs | 15 | 122.6 | 75.8 | 147.2 | 156.7 |
| blockingMs | 15 | 456 | 301 | 520 | 657 |
| longTaskCount | 15 | 29 | 22 | 31 | 33 |
| framesAbove50Ms | 15 | 22 | 19 | 23 | 24 |
| heapBytes | 15 | 11223376 | 11204020 | 11227388 | 11230524 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 305.8 | 288 | 318.1 | 321.4 |
| displayedCharsPerSecond | 15 | 375.26 | 374.78 | 375.37 | 375.5 |
| lastTextAfterServerMs | 15 | 14.1 | 9.7 | 20.2 | 21.9 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9949388 | 9941424 | 9954640 | 9956412 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 295.7 | 286.5 | 302.5 | 312.7 |
| displayedCharsPerSecond | 15 | 297.33 | 296.44 | 297.9 | 298.25 |
| lastTextAfterServerMs | 15 | 112.7 | 75.3 | 131.7 | 154.8 |
| blockingMs | 15 | 1037 | 766 | 1157 | 1279 |
| longTaskCount | 15 | 67 | 59 | 72 | 80 |
| framesAbove50Ms | 15 | 39 | 32 | 42 | 47 |
| heapBytes | 15 | 11481800 | 11466656 | 11493768 | 11513316 |
| inputDurationP75Ms | 15 | 32 | 24 | 40 | 40 |
| inputDurationMaxMs | 15 | 56 | 40 | 64 | 72 |
| event.inputDelayMs | 282 | 0.4 | 0.1 | 0.6 | 5.4 |
| event.processingMs | 282 | 9.65 | 3.4 | 18.5 | 44.9 |
| event.presentationDelayMs | 282 | 8.4 | 2 | 10.6 | 67.6 |
| event.durationMs | 282 | 24 | 16 | 32 | 72 |
