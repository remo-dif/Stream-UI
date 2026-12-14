# Optimization summary

See [Stream-UI performance results](results.md) for the complete measurement index.

This file preserves the initial memoization decision. See the
[completed campaign](optimization-campaign.md) for all subsequent steps
and the final cumulative result.

The [confirmation runs](memoization-repeat.md) reproduced the history
benefits. The original regressions did not reproduce in the repeat pair.

**Sequence stopped at memoized-messages.** The variant passed correctness but
clearly worsened primary metrics. It remains in the experiment history and
is not recommended for promotion without another controlled investigation.
No subsequent optimization was applied.

- Operational reference: [raw runs and summary](../measurements/03-optimization-reference-478c2c4/summary.md).
- Memoization variant: [raw runs and summary](../measurements/04-memoized-messages-13cf27a/summary.md).
- Reference and previous step are the same for this comparison. The cumulative
  change is the memoization variant, so no additional cumulative run was needed.
- Runs recorded AC power and marked exclusive machine use unconfirmed.

## Primary metrics

| Scenario | Metric | A median | B median | B − A | Result |
|---|---|---|---|---|---|
| error-midstream | firstTextMs | 284.2 | 289.3 | 5.1 | inconclusive |
| error-midstream | displayedCharsPerSecond | 420.65 | 423.79 | 3.14 | inconclusive |
| error-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| error-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| error-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| history-100 | firstTextMs | 1517.1 | 283.9 | -1233.2 | clear improvement |
| history-100 | blockingMs | 12704 | 1044 | -11660 | clear improvement |
| history-100 | longTaskCount | 33 | 72 | 39 | worse |
| stop-midstream | firstTextMs | 283 | 286.4 | 3.4 | inconclusive |
| stop-midstream | displayedCharsPerSecond | 341.67 | 341.11 | -0.56 | inconclusive |
| stop-midstream | blockingMs | 0 | 0 | 0 | inconclusive |
| stop-midstream | longTaskCount | 0 | 0 | 0 | inconclusive |
| stop-midstream | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| stream-code | blockingMs | 9846 | 11259 | 1413 | worse |
| stream-code | longTaskCount | 64 | 51 | -13 | clear improvement |
| stream-code | framesAbove50Ms | 56 | 46 | -10 | clear improvement |
| stream-code | lastTextAfterServerMs | 691.4 | 941.7 | 250.3 | inconclusive |
| stream-mixed-fast | blockingMs | 108 | 480 | 372 | worse |
| stream-mixed-fast | longTaskCount | 11 | 27 | 16 | worse |
| stream-mixed-fast | framesAbove50Ms | 15 | 21 | 6 | inconclusive |
| stream-mixed-fast | lastTextAfterServerMs | 84.4 | 125.2 | 40.8 | inconclusive |
| stream-prose | firstTextMs | 287.6 | 287.5 | -0.1 | inconclusive |
| stream-prose | displayedCharsPerSecond | 375.12 | 374.9 | -0.22 | inconclusive |
| stream-prose | lastTextAfterServerMs | 11.5 | 13.6 | 2.1 | inconclusive |
| stream-prose | blockingMs | 0 | 0 | 0 | inconclusive |
| stream-prose | longTaskCount | 0 | 0 | 0 | inconclusive |
| stream-prose | framesAbove50Ms | 0 | 0 | 0 | inconclusive |
| type-while-streaming | blockingMs | 145 | 1162 | 1017 | inconclusive |
| type-while-streaming | longTaskCount | 27 | 71 | 44 | inconclusive |
| type-while-streaming | framesAbove50Ms | 14 | 40 | 26 | inconclusive |
| type-while-streaming | lastTextAfterServerMs | 59.7 | 115.3 | 55.6 | inconclusive |
| type-while-streaming | inputDurationP75Ms | 24 | 24 | 0 | inconclusive |
| type-while-streaming | inputDurationMaxMs | 56 | 56 | 0 | inconclusive |

History produced the first text sooner and spent less total time blocked,
while recording more long tasks. One hypothesis is that streaming updates
were processed at more opportunities instead of bunching into fewer,
longer tasks. The code and mixed profiles show worse total blocking time,
and the data do not isolate the cause. The typing-scene change is
inconclusive under the range rule, including the input duration percentiles.
No causal claim is made from the two individual runs.

## Initial script size

Both runs use the same initial-HTML script collector. Sizes are bytes.

| Route | Reference raw | Reference gzip | Variant raw | Variant gzip |
|---|---:|---:|---:|---:|
| `/_not-found` | 613786 | 189543 | 613786 | 189543 |
| `/admin` | 880904 | 265137 | 880904 | 265137 |
| `/chat/[conversationId]` | 2067356 | 634196 | 2067373 | 634206 |
| `/chat` | 873230 | 263123 | 873230 | 263123 |
| `/dashboard` | 1288089 | 378074 | 1288089 | 378074 |
| `/jobs` | 879683 | 265074 | 879683 | 265074 |
| `/login` | 856127 | 257330 | 856127 | 257330 |
| `/` | 566320 | 173753 | 566320 | 173753 |
| `/settings` | 880397 | 265040 | 880397 | 265040 |

## Reproduction

Run each command from its clean measured commit. Confirm AC and idle
conditions before setting the corresponding flags.

```powershell
# Reference: 478c2c4
npm.cmd run measure -- --label optimization-reference
# Variant: 13cf27a
npm.cmd run measure -- --label memoized-messages
npm.cmd run compare -- measurements/03-optimization-reference-478c2c4 measurements/04-memoized-messages-13cf27a
```
