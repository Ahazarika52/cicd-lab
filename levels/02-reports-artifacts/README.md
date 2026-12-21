# Level 2: Reports, artifacts and evidence

## Concept
- A runner is destroyed after the job. Anything you want to keep (HTML report, traces, screenshots, videos) must be uploaded as an **artifact**.
- Steps have an invisible `if: success()`. After a failing step, later steps are **skipped**, including your upload. Use:
  - `if: ${{ !cancelled() }}` run whether it passed or failed (recommended for reports)
  - `if: ${{ always() }}` run even if cancelled
  - `if: ${{ failure() }}` only when something failed (traces/videos)
- The **trace viewer** (`npx playwright show-trace trace.zip` or trace.playwright.dev) replays a failed test: DOM snapshots, network, console, actions.
- `$GITHUB_STEP_SUMMARY` lets you write Markdown that shows on the run's summary page.

## Task
1. `cp levels/02-reports-artifacts/ci.yml .github/workflows/ci.yml`, push.
2. Download the `playwright-report` artifact, unzip, open `index.html`.
3. Break a test on a branch (change the expected text). Push. Confirm BOTH artifacts appear.
4. Open the trace from `test-results/` at trace.playwright.dev. Find the exact moment the assertion failed.

## Done when
- [ ] You can get a report from a **failed** run.
- [ ] You can explain the difference between `!cancelled()`, `always()` and `failure()`.
- [ ] You can explain why `trace: 'on-first-retry'` is a good CI default (cheap on green runs, full detail on failures).

## Stretch
- Change `retention-days` and explain the storage/cost trade-off.
- Publish the HTML report to GitHub Pages (look up `actions/upload-pages-artifact` + `actions/deploy-pages`).

## Interview angle
"A test failed in CI but passes locally. How do you investigate?" Download the report and trace, compare environment
(browser version, viewport, timing, data, secrets), re-run with debug logging, reproduce with `CI=1` locally or in the Playwright Docker image.
