# Level 5: Nightly regression and manual runs

## Concept
- `schedule:` with **cron** runs on a timer. Always **UTC**. `30 21 * * *` = 21:30 UTC = 03:00 IST.
  Scheduled runs only fire from the **default branch** and can be delayed at busy times; GitHub disables them in repos with no activity for 60 days.
- `workflow_dispatch:` adds a **Run workflow** button. `inputs:` give it a form (choice, string, boolean).
- A typical strategy: PR = smoke + critical paths (fast). Nightly = full cross-browser regression (slow, thorough).

## Task
1. Copy `nightly.yml` to `.github/workflows/nightly.yml` (keep `ci.yml`). Push.
2. Actions tab → Nightly regression → **Run workflow**. Pick `firefox` and grep `@smoke`. Check the log line `Running: ...`.
3. Change the cron to run in 10 minutes from now (in UTC!) and wait for it. Then set it back.

## Done when
- [ ] You can read and write a cron expression.
- [ ] You know why `inputs.browser || 'all'` is needed (scheduled runs have no inputs).
- [ ] You can explain which tests you'd run on PR vs nightly, and why.

## Stretch
- Add a step that opens a GitHub Issue when the nightly fails (look up `actions/github-script`; needs `permissions: issues: write`).
- Send a Slack notification on failure (look up Slack's GitHub Action and incoming webhooks; store the webhook URL as a secret).

## Interview angle
"How is your regression suite scheduled and who looks at failures?" Nightly cron, reports as artifacts, auto-created issue
or Slack alert, an owner/triage rotation, and flaky tests quarantined with a ticket.
