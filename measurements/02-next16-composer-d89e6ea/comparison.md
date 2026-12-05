# Next.js and composer comparison

The candidate combines the Next.js upgrade and composer changes. The runs
cannot attribute a performance difference to either change individually.
All comparable primary ranges overlap in both comparisons. The stop
case has no normal server completion timestamp. AC power and machine
idleness were unconfirmed for all runs. The candidate bundle is recorded
using initial HTML script sources, while the tagged baseline used build
manifests. Compare timings separately from bundle size.

## Baseline versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 298 | 300 | 2 | inconclusive (overlap) |
| error-midstream | displayedCharsPerSecond | 430.66 | 426.61 | -4.05 | inconclusive (overlap) |
| error-midstream | lastTextAfterServerMs | -52.3 | -54.5 | -2.2 | inconclusive (overlap) |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive (overlap) |
| history-100 | firstTextMs | 2018.5 | 2159.9 | 141.4 | inconclusive (overlap) |
| history-100 | displayedCharsPerSecond | 303.5 | 305.32 | 1.83 | inconclusive (overlap) |
| history-100 | lastTextAfterServerMs | 884.2 | 928.6 | 44.4 | inconclusive (overlap) |
| history-100 | blockingMs | 13637 | 13828 | 191 | inconclusive (overlap) |
| stop-midstream | firstTextMs | 298.4 | 289.8 | -8.6 | inconclusive (overlap) |
| stop-midstream | displayedCharsPerSecond | 342.73 | 342.66 | -0.08 | inconclusive (overlap) |
| stop-midstream | lastTextAfterServerMs | n/a | n/a | n/a | unavailable |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive (overlap) |
| stream-code | firstTextMs | 330.8 | 320.4 | -10.4 | inconclusive (overlap) |
| stream-code | displayedCharsPerSecond | 241.18 | 245.15 | 3.97 | inconclusive (overlap) |
| stream-code | lastTextAfterServerMs | 1042.3 | 799 | -243.3 | inconclusive (overlap) |
| stream-code | blockingMs | 11290 | 10996 | -294 | inconclusive (overlap) |
| stream-mixed-fast | firstTextMs | 296.8 | 292 | -4.8 | inconclusive (overlap) |
| stream-mixed-fast | displayedCharsPerSecond | 983.16 | 984.84 | 1.69 | inconclusive (overlap) |
| stream-mixed-fast | lastTextAfterServerMs | 122.6 | 111.3 | -11.3 | inconclusive (overlap) |
| stream-mixed-fast | blockingMs | 456 | 471 | 15 | inconclusive (overlap) |
| stream-prose | firstTextMs | 305.8 | 297.4 | -8.4 | inconclusive (overlap) |
| stream-prose | displayedCharsPerSecond | 375.26 | 375.08 | -0.18 | inconclusive (overlap) |
| stream-prose | lastTextAfterServerMs | 14.1 | 14 | -0.1 | inconclusive (overlap) |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive (overlap) |
| type-while-streaming | firstTextMs | 295.7 | 290.7 | -5 | inconclusive (overlap) |
| type-while-streaming | displayedCharsPerSecond | 297.33 | 297.65 | 0.32 | inconclusive (overlap) |
| type-while-streaming | lastTextAfterServerMs | 112.7 | 103.9 | -8.8 | inconclusive (overlap) |
| type-while-streaming | blockingMs | 1037 | 966 | -71 | inconclusive (overlap) |

## Baseline repeat versus candidate

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 296.8 | 300 | 3.2 | inconclusive (overlap) |
| error-midstream | displayedCharsPerSecond | 427.72 | 426.61 | -1.11 | inconclusive (overlap) |
| error-midstream | lastTextAfterServerMs | -51.1 | -54.5 | -3.4 | inconclusive (overlap) |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive (overlap) |
| history-100 | firstTextMs | 2005.4 | 2159.9 | 154.5 | inconclusive (overlap) |
| history-100 | displayedCharsPerSecond | 305.76 | 305.32 | -0.44 | inconclusive (overlap) |
| history-100 | lastTextAfterServerMs | 828.1 | 928.6 | 100.5 | inconclusive (overlap) |
| history-100 | blockingMs | 13427 | 13828 | 401 | inconclusive (overlap) |
| stop-midstream | firstTextMs | 301.9 | 289.8 | -12.1 | inconclusive (overlap) |
| stop-midstream | displayedCharsPerSecond | 343.32 | 342.66 | -0.66 | inconclusive (overlap) |
| stop-midstream | lastTextAfterServerMs | n/a | n/a | n/a | unavailable |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive (overlap) |
| stream-code | firstTextMs | 331.9 | 320.4 | -11.5 | inconclusive (overlap) |
| stream-code | displayedCharsPerSecond | 242.71 | 245.15 | 2.45 | inconclusive (overlap) |
| stream-code | lastTextAfterServerMs | 954.2 | 799 | -155.2 | inconclusive (overlap) |
| stream-code | blockingMs | 11216 | 10996 | -220 | inconclusive (overlap) |
| stream-mixed-fast | firstTextMs | 298.9 | 292 | -6.9 | inconclusive (overlap) |
| stream-mixed-fast | displayedCharsPerSecond | 987.25 | 984.84 | -2.4 | inconclusive (overlap) |
| stream-mixed-fast | lastTextAfterServerMs | 109.8 | 111.3 | 1.5 | inconclusive (overlap) |
| stream-mixed-fast | blockingMs | 471 | 471 | 0 | inconclusive (overlap) |
| stream-prose | firstTextMs | 303 | 297.4 | -5.6 | inconclusive (overlap) |
| stream-prose | displayedCharsPerSecond | 375.22 | 375.08 | -0.14 | inconclusive (overlap) |
| stream-prose | lastTextAfterServerMs | 14.2 | 14 | -0.2 | inconclusive (overlap) |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive (overlap) |
| type-while-streaming | firstTextMs | 299.1 | 290.7 | -8.4 | inconclusive (overlap) |
| type-while-streaming | displayedCharsPerSecond | 297.7 | 297.65 | -0.05 | inconclusive (overlap) |
| type-while-streaming | lastTextAfterServerMs | 105.4 | 103.9 | -1.5 | inconclusive (overlap) |
| type-while-streaming | blockingMs | 987 | 966 | -21 | inconclusive (overlap) |
