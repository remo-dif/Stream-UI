# Cost versus message length

Durations are median milliseconds. The separate, unminified production-mode
bundle extracts the exact ReactMarkdown renderer JSX from the indicated
commits. Full render here means the message body through synchronous React
DOM commit, excluding outer chat chrome, browser paint and network. Parsing
uses the installed remark parser and GFM extension. Highlight-only uses
the installed Refractor grammar engine without React DOM work.

| Mock units | Characters | Markdown parse | Reference body render | Final body render |
|---:|---:|---:|---:|---:|
| 40 | 262 | 0.80 | 21.20 | 19.80 |
| 80 | 521 | 1.10 | 43.80 | 39.80 |
| 120 | 767 | 1.40 | 60.30 | 56.50 |
| 160 | 1029 | 1.90 | 78.50 | 74.80 |
| 200 | 1289 | 2.10 | 99.30 | 94.50 |
| 240 | 1535 | 2.40 | 113.90 | 116.10 |
| 280 | 1795 | 2.70 | 139.20 | 131.40 |
| 320 | 2054 | 2.90 | 151.70 | 150.90 |
| 360 | 2296 | 3.40 | 164.30 | 170.20 |
| 400 | 2558 | 3.50 | 188.00 | 191.80 |
| 440 | 2818 | 3.70 | 211.70 | 206.70 |
| 480 | 3066 | 4.20 | 230.90 | 226.70 |
| 520 | 3327 | 4.90 | 247.60 | 239.50 |
| 560 | 3585 | 6.60 | 263.40 | 264.90 |
| 600 | 3833 | 5.40 | 275.90 | 284.40 |
| 640 | 4095 | 5.60 | 298.20 | 299.90 |
| 680 | 4355 | 7.20 | 311.50 | 320.10 |
| 720 | 4603 | 6.60 | 338.80 | 349.30 |
| 760 | 4865 | 6.20 | 369.10 | 364.70 |
| 800 | 5124 | 6.70 | 371.40 | 374.80 |

| Block | Language | Characters | Highlight |
|---:|---|---:|---:|
| 1 | js | 38 | 0.10 |
| 2 | python | 24 | 0.00 |
| 3 | sql | 20 | 0.00 |
| 4 | bash | 17 | 0.00 |
| 5 | js | 38 | 0.00 |
| 6 | python | 24 | 0.00 |
| 7 | sql | 20 | 0.00 |
| 8 | bash | 17 | 0.00 |
| 9 | js | 38 | 0.00 |
| 10 | python | 24 | 0.00 |
| 11 | sql | 20 | 0.00 |
| 12 | bash | 17 | 0.00 |

| Sum of prefix medians | Linear fit R² | Quadratic fit R² |
|---|---:|---:|
| Markdown parse | 0.9527 | 0.9991 |
| Reference render | 0.9508 | 0.9997 |
| Final render | 0.9481 | 0.9999 |

Per-update cost rises with length. The sum of observed prefix medians is
closer to a quadratic curve than a linear curve over this sample. It is
a proxy for repeated full-body updates at fixed prefix intervals, not a
complexity proof or the real stream's total. The app batches events and
does not necessarily render every prefix. Completed renderer markup
matched in the standalone benchmark.
