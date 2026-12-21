# Level 3: Matrix and sharding

## Concept
- **Matrix**: one job definition, many combinations. `browser: [chromium, firefox, webkit]` makes 3 parallel jobs. Combine keys (OS × browser) to multiply.
- `fail-fast: false`: by default one failing matrix job cancels the rest. For tests you want the full picture.
- **Sharding**: split ONE suite across N machines (`--shard=1/3`, `2/3`, `3/3`). Cuts wall-clock time roughly by N.
- Matrix = **more coverage**. Sharding = **same coverage, faster**.
- Sharded runs each produce a partial report. Use `--reporter=blob`, upload each, then a **fan-in** job (`needs:`) downloads them and runs `merge-reports`.

## Task
1. Copy the workflow, push. Look at the run graph: 3 browser jobs, 3 shard jobs, then `merge-reports` waiting on the shards.
2. Download `playwright-report-merged` and check it contains all tests from all shards.
3. Make a test fail only on webkit: wrap an assertion in `if (browserName === 'webkit')`. Confirm the other browsers still finish (fail-fast off).

## Done when
- [ ] You can explain matrix vs sharding in one sentence each.
- [ ] You can explain why artifact names include the matrix value (names must be unique).
- [ ] You can draw the job graph (fan-out, fan-in).

## Stretch
- Add `os: [ubuntu-latest, windows-latest]` to the browser matrix. How many jobs now? What's the cost?
- Use `include:` to add one extra combination, and `exclude:` to remove one.

## Interview angle
"Your suite takes 40 minutes. How would you speed it up?" Parallel workers, sharding across machines, caching,
run smoke first, tag and split suites (PR = smoke + critical, nightly = full), remove redundant UI tests in favour of API tests.
