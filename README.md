# CI/CD Lab: Playwright + GitHub Actions

A hands-on lab that takes you from "what is a pipeline?" to debugging broken pipelines like a senior SDET.
You build one real pipeline, level by level, on a tiny demo shop (`site/`) with real Playwright tests (`tests/`).

## How the lab works

1. Each folder in `levels/` has a **README.md** (concept, task, "done when", interview angle) and a workflow file.
2. You copy the workflow into `.github/workflows/`, push, and watch it run in the **Actions** tab.
3. Do the task **before** reading ahead. Break things on purpose. Read the logs.

| Level | You learn | File to use |
|---|---|---|
| 0 | Run everything locally first | (no workflow) |
| 1 | Triggers, jobs, runners, steps | `levels/01-first-pipeline/ci.yml` (already in `.github/workflows/`) |
| 2 | Reports, artifacts, `if: !cancelled()`, job summary | `levels/02-reports-artifacts/ci.yml` |
| 3 | Matrix (cross-browser), sharding, merging reports | `levels/03-matrix-sharding/ci.yml` |
| 4 | Caching, concurrency, permissions | `levels/04-caching-speed/ci.yml` |
| 5 | Nightly cron + manual runs with inputs | `levels/05-nightly-manual/nightly.yml` |
| 6 | Secrets, variables, environments | `levels/06-secrets-environments/ci.yml` |
| 7 | **Debug 7 broken pipelines** | `levels/07-debug-broken/broken/*.yml` |
| 8 | Flaky tests, quality gates, branch protection | `levels/08-flaky-quality-gates/ci.yml` |
| 9 | Docker images, Jenkins equivalent | `levels/09-docker-jenkins/` |

## Level 0: run it locally (15 min)

Needs Node.js 20+ and git.

```bash
npm ci                                 # exact versions from package-lock.json
npx playwright install chromium        # download the browser
npx playwright test --project=chromium # Playwright starts the site for you (webServer in the config)
npx playwright show-report             # open the HTML report
CI=1 npx playwright test --project=chromium   # see how the run changes when CI=true (retries, github reporter)
```

**Rule of thumb:** if it doesn't pass locally, it won't pass in CI. If it passes locally but not in CI, the difference
is the environment (OS, browsers, secrets, timing, parallelism). That gap is what this lab trains you to debug.

## Put the lab on GitHub

```bash
git init -b main
git add .
git commit -m "CI/CD lab: level 1"
# create an EMPTY repo on github.com (private or public), then:
git remote add origin https://github.com/<you>/cicd-lab.git
git push -u origin main
```

Public repos get unlimited free Actions minutes on standard runners; private repos get a monthly free quota.

## Moving between levels

```bash
cp levels/02-reports-artifacts/ci.yml .github/workflows/ci.yml
git commit -am "level 2: reports and artifacts" && git push
```

Level 5 adds a **second** workflow (`nightly.yml`) next to `ci.yml`. For Level 7, copy one broken file at a time
into `.github/workflows/` and delete it when you've fixed it.

## What's in the repo

```
site/                    demo shop (login page, dashboard, /api/orders)
tests/                   login, smoke + API, and a deliberately flaky test
tests/helpers/creds.ts   reads TEST_PASSWORD from the environment (Level 6)
playwright.config.ts     CI-aware config: retries, workers, reporters, traces, webServer
.github/workflows/ci.yml the live pipeline (starts as Level 1)
levels/                  one folder per level: README + workflow
```

## Handy tools

- **actionlint** (github.com/rhysd/actionlint): lints workflow files before you push. Catches YAML and expression errors.
- **act** (github.com/nektos/act): runs workflows locally in Docker. Good for quick loops; not 100% identical to GitHub.
- The **"Re-run jobs > Enable debug logging"** option on a failed run gives verbose runner logs.

## Tags used by the tests

`@smoke` fast checks run first in CI · `@regression` full suite · `@api` API-level checks · `@flaky` skipped unless `RUN_FLAKY=1`
