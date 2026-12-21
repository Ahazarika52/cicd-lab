# Level 7: Debug 7 broken pipelines

This is the most valuable level. Interviewers love "the pipeline is red, what do you do?"

## How to play
1. Copy ONE file from `broken/` into `.github/workflows/`, push, and read the symptom at the top of the file.
2. Diagnose from the run's logs (and the Actions UI). Write down the root cause **before** looking at `solutions/`.
3. Fix it, push, confirm green. Delete the bug file before moving to the next one.

| # | File | Symptom |
|---|---|---|
| 1 | `01-wont-start.yml` | "Invalid workflow file", no run starts |
| 2 | `02-executable-missing.yml` | `Executable doesn't exist at .../ms-playwright/...` |
| 3 | `03-never-runs.yml` | valid file, push, nothing happens |
| 4 | `04-report-missing.yml` | report artifact disappears exactly when tests fail |
| 5 | `05-secret-empty.yml` | "TEST_PASSWORD is not set" though the secret exists (2 bugs) |
| 6 | `06-green-but-wrong.yml` | green build, but some tests never ran |
| 7 | `07-hangs-forever.yml` | a step never finishes (2 problems) |

## A debugging checklist you can say out loud in an interview
1. **Did it run at all?** Trigger, branch filter, path filter, file location, YAML validity.
2. **Which step failed first?** Ignore the noise after it. Read the first red step's log top to bottom.
3. **Environment or code?** Does it pass locally with `CI=1`? Does it pass on re-run (flaky)? Did anything change (dependency, browser, secret, data)?
4. **Get evidence:** report, trace, screenshots, debug logging (`ACTIONS_STEP_DEBUG` or "Re-run with debug logging").
5. **Reproduce in the same environment:** the Playwright Docker image, or `act`.
6. **Fix the root cause, then guard against it:** timeouts, lint (`actionlint`), assertions on test counts.

## Done when
- [ ] All 7 fixed without peeking (or after one honest attempt).
- [ ] You ran `actionlint` on `broken/`. Notice it only catches bug 1. Linters find syntax; logic bugs need you.
