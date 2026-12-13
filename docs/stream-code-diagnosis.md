# Stream-code diagnosis

The [source-mapped CPU and trace summary](../measurements/stream-code-profiles/summary.md)
shows which work consumed renderer time in long tasks. The
[standalone content-length experiment](../measurements/stream-code-microbenchmark/summary.md)
isolates Markdown parsing, grammar highlighting and synchronous message body
rendering. Neither experiment measures a production provider or changes
the application renderer.

1. **Confirmed observation:** syntax highlighting accounted for the largest
   exclusive sample share on both builds. **Hypothesis:** repeated
   highlighting of already closed fences accounts for much of the remaining
   work. Next experiment: isolate reuse of closed-block output with identical
   chunk schedules and compare samples and final DOM.
2. **Confirmed in the isolated benchmark:** rendering larger prefixes took
   longer in this content profile. **Hypothesis:** repeated whole-message
   processing explains part of the browser cost. Next experiment: compare
   whole-message updates with an instrumented replay that holds completed
   blocks constant.
3. **Confirmed observation:** React and layout had measurable sample shares.
   **Hypothesis:** some of that work is caused by rebuilding highlighted
   nodes. Next experiment: isolate grammar execution from mounting the
   highlighted DOM on the same prefixes.

The [closed-fence follow-up](../measurements/closed-fence-replay/comparison.md)
confirmed the first hypothesis with a Prism call count and compared the
targeted fix in four focused production-browser runs.

The profiling snapshots record AC power and process conditions before and
after each run. Exclusive machine use remains unconfirmed. Paint and scroll
cannot be ruled out from the absence of sampled time. The standalone
production bundle initially failed on the private Next minifier and an
extensionless ESM import. Both issues were resolved without changing
dependencies, and no timing result was produced by those failed builds.
