# Level 6: Secrets, variables and environments

## Concept
- **Secrets** (`secrets.X`): encrypted, masked as `***` in logs, never committed to git. Passwords, API keys, tokens.
- **Variables** (`vars.X`): plain config (URLs, usernames, feature flags). Visible in logs.
- Secrets are **not** environment variables automatically. Map them: `env: TEST_PASSWORD: ${{ secrets.TEST_PASSWORD }}`.
- A missing or misspelled secret is an **empty string**, not an error. That's why `tests/helpers/creds.ts` throws when `REQUIRE_SECRETS` is set.
- **Environments** (dev / staging / prod) hold their own secrets and **protection rules** (required reviewers, wait timer, allowed branches). This is how CD gates a production deploy.
- Pull requests from **forks** don't receive secrets (so strangers can't steal them).

## Task
1. Settings → Secrets and variables → Actions:
   - Secret `TEST_PASSWORD` = `secret123`
   - Variable `TEST_EMAIL` = `arup@test.com`
2. Settings → Environments → New environment `staging`.
3. Copy the workflow, push. Find the "Show that secrets are masked" step: it prints `***`.
4. Delete (or rename) the secret, re-run. The login test fails with "TEST_PASSWORD is not set". Restore it.
5. Add yourself as a required reviewer on `staging`. Push again: the job waits for your approval. That's a deployment gate.

## Done when
- [ ] You can explain secret vs variable vs environment.
- [ ] You saw masking and a protection-rule approval.
- [ ] You can say how you'd handle test credentials for multiple environments (environment-scoped secrets with the same name).

## Stretch
- Add a second environment `production` with a different `TEST_EMAIL` and a matrix over `[staging, production]`.
- Read about OIDC (`permissions: id-token: write`) for cloud access without long-lived keys.

## Interview angle
"How do you manage test credentials in CI?" Never in code; CI secret store or a vault; least privilege test accounts;
per-environment secrets; masked logs; rotate regularly; no secrets on fork PRs.
