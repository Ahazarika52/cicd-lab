# Level 1: Your first pipeline

## Concept
- **CI (Continuous Integration):** every push/PR automatically builds and tests the code, so broken changes are caught in minutes.
- **CD (Continuous Delivery/Deployment):** after CI is green, the same pipeline ships the build to an environment (staging, then production).
- **GitHub Actions vocabulary:**
  - **Workflow**: a YAML file in `.github/workflows/`.
  - **Event / trigger** (`on:`): what starts it (push, pull_request, schedule, workflow_dispatch).
  - **Job**: a group of steps that runs on one **runner** (a fresh VM). Jobs run in **parallel** by default.
  - **Step**: a shell command (`run:`) or a reusable **action** (`uses:`). Steps run in order and share the filesystem.
  - **Runner**: `ubuntu-latest` is a clean VM that is thrown away after the job. Nothing persists between runs.

## Task
1. Do Level 0 in the root README (run locally).
2. Push the repo to GitHub. `.github/workflows/ci.yml` already contains this level's workflow.
3. Open the **Actions** tab and click into the run. Expand every step and read the log.
4. Open a pull request that changes `'Wrong password'` to `'Bad password'` in `tests/login.spec.ts`. Watch the check go red on the PR. Close the PR.

## Done when
- [ ] You have a green run on `main` and a red run on a PR.
- [ ] You can explain why `npm ci` (not `npm install`) and why `--with-deps`.
- [ ] You found where the failing assertion is shown (hint: the `github` reporter annotates the file in the PR).

## Stretch
- Add `paths-ignore: ['**.md']` under `push:` so README edits don't trigger a run.
- Add a step `run: npx playwright --version` and find its output.

## Interview angle
"Walk me through what happens when you push a commit." Event → workflow matched → job queued → runner VM boots →
checkout → install → tests → exit code decides pass/fail → status check reported on the commit/PR.
