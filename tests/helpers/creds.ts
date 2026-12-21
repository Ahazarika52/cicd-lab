// Level 6 (secrets): the password comes from an environment variable.
// In CI it must be supplied from a GitHub secret; locally we fall back to the demo value.
export const email = process.env.TEST_EMAIL || 'arup@test.com';

export function password(): string {
  const fromEnv = process.env.TEST_PASSWORD;
  if (fromEnv) return fromEnv;
  if (process.env.REQUIRE_SECRETS) {
    throw new Error('TEST_PASSWORD is not set. Add it as a repository secret and pass it to the job via env:.');
  }
  return 'secret123';
}
