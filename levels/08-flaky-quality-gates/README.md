# Level 8: Flaky tests and quality gates

## Concept
- A **flaky** test passes and fails on the same code. Causes: timing/race conditions, test data shared between tests, order dependence, environment, animations, network.
- **Retries** (`retries: 2` in CI) keep the pipeline moving, and Playwright marks "failed then passed" as **flaky** in the report. But retries also hide problems. `--fail-on-flaky-tests` makes them visible.
- **Detecting flakiness:** `--repeat-each=20 --retries=0` runs a test many times in a row.
- **Quality gates:** checks that must pass before merge. Order jobs with `needs:` so fast checks (smoke) gate slow ones (regression).
- **Branch protection / rulesets:** Settings → Rules (or Branches) → require a PR, require status checks to pass (pick the `gate` job), require up-to-date branches, block force pushes.

## Task
1. Copy the workflow, push. See the graph: smoke → regression → gate, and flaky-hunter on the side.
2. Open `flaky-report`. How many of the 20 repeats failed? (It's designed to fail ~40%.)
3. Locally: `RUN_FLAKY=1 CI=1 npx playwright test --grep @flaky --project=chromium` a few times. Notice "flaky" in the output when a retry rescues it.
4. Settings → Rules → New branch ruleset for `main`: require pull request + status check `gate`. Then open a PR with a broken test and confirm **Merge** is blocked.
5. Fix the flaky test for real (hint: it shouldn't use randomness; real flaky fixes use web-first assertions like `expect(locator).toBeVisible()`, not `waitForTimeout`).

## Done when
- [ ] You can list 5 causes of flakiness and a fix for each.
- [ ] You can explain why a single `gate` job is a better required check than listing every job.
- [ ] Merge to `main` is blocked when tests fail.

## Interview angle
"How do you handle flaky tests?" Detect (retries + flaky report, repeat-each, dashboards), quarantine (tag `@flaky` + ticket, excluded from gate),
fix root cause (web-first assertions, isolated data, mocks, no hard waits), and track flakiness rate as a metric. Never just add more retries.
