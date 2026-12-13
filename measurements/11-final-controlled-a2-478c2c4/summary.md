# Measurement summary

Values are median [min, max] for correct repetitions.

| Scenario | Passed | firstTextMs | displayedCharsPerSecond | lastTextAfterServerMs | blockingMs | longTaskCount | framesAbove50Ms | inputDurationP75Ms | inputDurationMaxMs |
|---|---|---|---|---|---|---|---|---|---|
| stream-prose | 15/15 | 277.5 [264.9, 296.7] | 374.93 [374.53, 375.03] | 10.1 [9.3, 14.4] | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| stream-code | 15/15 | 303.9 [295.1, 318] | 246.6 [244.12, 252.02] | 717.3 [411.4, 861.4] | 9578 [9284, 9852] | 67 [65, 68] | 58 [55, 60] |  |  |
| stream-mixed-fast | 15/15 | 286.9 [270.4, 301.8] | 994.23 [982.64, 1004.1] | 72.6 [54.3, 126.4] | 123 [54, 296] | 9 [5, 17] | 15 [8, 18] |  |  |
| history-100 | 15/15 | 1468.5 [1424.5, 1571.2] | 301.88 [299.67, 308.67] | 687.6 [418.1, 796.5] | 12480 [12304, 12772] | 35 [30, 36] | 35 [30, 36] |  |  |
| type-while-streaming | 15/15 | 279.6 [269.7, 287.8] | 298.46 [298.36, 298.82] | 49.1 [46.6, 55.8] | 67 [52, 119] | 9 [6, 22] | 3 [1, 5] | 16 [16, 24] | 64 [40, 64] |
| stop-midstream | 15/15 | 278.3 [265.6, 285.8] | 341.36 [340.26, 342.71] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 0] |  |  |
| error-midstream | 15/15 | 285.5 [267.4, 291.1] | 418.62 [414.73, 424.09] |  | 0 [0, 0] | 0 [0, 0] | 0 [0, 1] |  |  |

## stream-prose

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 277.5 | 264.9 | 283.7 | 296.7 |
| displayedCharsPerSecond | 15 | 374.93 | 374.53 | 374.96 | 375.03 |
| lastTextAfterServerMs | 15 | 10.1 | 9.3 | 10.6 | 14.4 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 9446848 | 9419900 | 9450432 | 9455512 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-code

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 303.9 | 295.1 | 307.1 | 318 |
| displayedCharsPerSecond | 15 | 246.6 | 244.12 | 250.51 | 252.02 |
| lastTextAfterServerMs | 15 | 717.3 | 411.4 | 782.3 | 861.4 |
| blockingMs | 15 | 9578 | 9284 | 9726 | 9852 |
| longTaskCount | 15 | 67 | 65 | 68 | 68 |
| framesAbove50Ms | 15 | 58 | 55 | 59 | 60 |
| heapBytes | 15 | 11447008 | 11425620 | 11448516 | 11451620 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## stream-mixed-fast

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 286.9 | 270.4 | 292.6 | 301.8 |
| displayedCharsPerSecond | 15 | 994.23 | 982.64 | 996.3 | 1004.1 |
| lastTextAfterServerMs | 15 | 72.6 | 54.3 | 101.9 | 126.4 |
| blockingMs | 15 | 123 | 54 | 141 | 296 |
| longTaskCount | 15 | 9 | 5 | 10 | 17 |
| framesAbove50Ms | 15 | 15 | 8 | 16 | 18 |
| heapBytes | 15 | 10706788 | 10695144 | 10730012 | 10735168 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## history-100

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 1468.5 | 1424.5 | 1494.2 | 1571.2 |
| displayedCharsPerSecond | 15 | 301.88 | 299.67 | 304.01 | 308.67 |
| lastTextAfterServerMs | 15 | 687.6 | 418.1 | 748.7 | 796.5 |
| blockingMs | 15 | 12480 | 12304 | 12590 | 12772 |
| longTaskCount | 15 | 35 | 30 | 35 | 36 |
| framesAbove50Ms | 15 | 35 | 30 | 35 | 36 |
| heapBytes | 15 | 13214608 | 13171032 | 13230788 | 13261768 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## type-while-streaming

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 279.6 | 269.7 | 283.8 | 287.8 |
| displayedCharsPerSecond | 15 | 298.46 | 298.36 | 298.54 | 298.82 |
| lastTextAfterServerMs | 15 | 49.1 | 46.6 | 53.8 | 55.8 |
| blockingMs | 15 | 67 | 52 | 79 | 119 |
| longTaskCount | 15 | 9 | 6 | 10 | 22 |
| framesAbove50Ms | 15 | 3 | 1 | 4 | 5 |
| heapBytes | 15 | 10982284 | 10968140 | 10995104 | 11010316 |
| inputDurationP75Ms | 15 | 16 | 16 | 24 | 24 |
| inputDurationMaxMs | 15 | 64 | 40 | 64 | 64 |
| event.inputDelayMs | 257 | 0.2 | 0 | 0.2 | 1.3 |
| event.processingMs | 257 | 7.4 | 2.8 | 11.7 | 23.7 |
| event.presentationDelayMs | 257 | 9.2 | 1.3 | 11 | 60.9 |
| event.durationMs | 257 | 16 | 16 | 24 | 64 |

## stop-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 278.3 | 265.6 | 281.5 | 285.8 |
| displayedCharsPerSecond | 15 | 341.36 | 340.26 | 341.88 | 342.71 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 0 |
| heapBytes | 15 | 10282832 | 10269988 | 10287296 | 10306452 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |

## error-midstream

| Metric | Samples | Median | Min | p75 | Max |
|---|---|---|---|---|---|
| firstTextMs | 15 | 285.5 | 267.4 | 287.5 | 291.1 |
| displayedCharsPerSecond | 15 | 418.62 | 414.73 | 421.07 | 424.09 |
| blockingMs | 15 | 0 | 0 | 0 | 0 |
| longTaskCount | 15 | 0 | 0 | 0 | 0 |
| framesAbove50Ms | 15 | 0 | 0 | 0 | 1 |
| heapBytes | 15 | 9185340 | 9182316 | 9187132 | 9190608 |
| event.inputDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.processingMs | 0 | n/a | n/a | n/a | n/a |
| event.presentationDelayMs | 0 | n/a | n/a | n/a | n/a |
| event.durationMs | 0 | n/a | n/a | n/a | n/a |
