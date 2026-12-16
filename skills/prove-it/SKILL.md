---
name: prove-it
description: "Answer doubt with receipts: the raw artifact for every item called done, checked against signals the agent did not write. Use for /prove-it."
disable-model-invocation: true
---

# Prove it

> `just prove that you're not lying by showing what Astra has done so far` [XQC-0019]

Load the **swarm-harness** skill if it is not loaded yet, and play this move the way it and your platform's page say.

1. For every item called done or in progress, show the raw artifact: the diff, the path, the test output, the screenshot or the log line.
2. Cross-check against signals the reporting agent did not write: the git log, timestamps, usage meters, a fresh test run.
3. An item with no artifact goes back to `running`.

**Reply:** a table, `item | claim | artifact | checked by`. No reassurance.
