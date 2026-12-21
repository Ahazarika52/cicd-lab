# Level 4: Caching, concurrency, permissions

## Concept
- **Caching** restores files from a previous run keyed by a hash. Key changes → cache miss → rebuild.
  - `setup-node` with `cache: npm` caches the npm download cache, keyed on `package-lock.json`.
  - `actions/cache` for browsers in `~/.cache/ms-playwright`, keyed on the Playwright version.
  - Caveat: apt system libraries are not cached, so on a hit you still run `playwright install-deps`. Playwright's own docs say browser caching often saves little; measure it.
- **Concurrency** with `cancel-in-progress` kills older runs on the same branch when you push again. Saves minutes.
- **Permissions**: the auto-generated `GITHUB_TOKEN` should get the least it needs. `contents: read` for a test-only workflow.
- **timeout-minutes** on every job. The default is 360.

## Task
1. Copy the workflow, push twice. Compare step durations: first run (miss) vs second run (hit). Write down the numbers.
2. Push 3 commits within 30 seconds. Watch the older runs get cancelled.
3. Bump `@playwright/test` in package.json (and lockfile with `npm install`) and confirm the browser cache misses.

## Done when
- [ ] You can explain a cache key and when it invalidates.
- [ ] You measured how much time caching actually saved.
- [ ] You can explain why `permissions:` matters (supply-chain / token abuse).

## Stretch
- Move the repeated setup steps into a **composite action** (`.github/actions/setup/action.yml`) and call it with `uses: ./.github/actions/setup`.
- Add a lint job that runs `actionlint` on every push.

## Interview angle
"How do you keep CI fast and cheap?" Caching, concurrency cancel, sharding, path filters, smoke-first, timeouts, right-sized runners.
