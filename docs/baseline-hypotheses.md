# Baseline hypotheses

The following are code-based hypotheses to test in later measurements.

| Hypothesis | Expected metric impact if addressed |
|---|---|
| An unmemoized ChatMessage may rerender the message list on each chunk. | Lower blocking time, especially with history. |
| ReactMarkdown may parse unchanged messages on each chunk. | Lower blocking time and fewer slow frames with history. |
| Prism may highlight a streaming code block again on each chunk. | Lower blocking time in stream-code. |
| The smooth auto-scroll effect may trigger overlapping scrolls on message updates. | Fewer slow frames and shorter input presentation delay. |
| The history list has no virtualization. | Lower heap and fewer slow frames with history. |
| The transport is constructed inline on each render. | Lower allocation pressure and blocking time during streaming. |
| The Next proxy decodes SSE and sends text through another response stream. | Lower time to first displayed text if this work contributes material latency. |
| The chat hook has no configured update throttle. | Lower blocking time and input delay, with possible tradeoffs in display timing. |
