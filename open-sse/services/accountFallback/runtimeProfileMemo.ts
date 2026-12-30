type ProfileCategory = "oauth" | "apikey";
type ProfileSettings = Record<string, unknown>;
type ProfileBuilder<T> = (
  category: ProfileCategory,
  settings: ProfileSettings,
  provider: string | null | undefined
) => T;

/**
 * Wrap the runtime provider-profile builder so it runs once per settings object.
 *
 * getRuntimeProviderProfile runs several times per request. Reuse the profile built for the
 * same settings object (getCachedSettings returns one object per 5 s window, and a settings
 * write evicts it). The test-process flag inside it depends on NODE_ENV, VITEST, NODE_TEST_CONTEXT,
 * JEST_WORKER_ID, argv and execArgv (see isAutomatedTestProcess), so those are part of the memo
 * key, compared by identity for the arrays: no argv scan per call.
 */
export function createRuntimeProfileMemo<T>(build: ProfileBuilder<T>): ProfileBuilder<T> {
  const memo = new WeakMap<
    ProfileSettings,
    { env: string; argv: unknown; execArgv: unknown; profiles: Map<string, T> }
  >();

  return (category, settings, provider) => {
    // Plain member reads, not a destructured process.env: Next's build-time file tracer (@vercel/nft) crashes on a
    // template literal of destructured env bindings ("Cannot convert a Symbol value to a string").
    const env = [
      process.env.NODE_ENV,
      process.env.VITEST,
      process.env.NODE_TEST_CONTEXT,
      process.env.JEST_WORKER_ID,
    ].join("|");
    let entry = memo.get(settings);
    if (
      !entry ||
      entry.env !== env ||
      entry.argv !== process.argv ||
      entry.execArgv !== process.execArgv
    ) {
      entry = { env, argv: process.argv, execArgv: process.execArgv, profiles: new Map() };
      memo.set(settings, entry);
    }
    // The provider id affects trustUpstreamResetDate, so it belongs in the memo key.
    const key = `${category}:${provider || ""}`;
    let profile = entry.profiles.get(key);
    if (profile === undefined) {
      profile = build(category, settings, provider);
      entry.profiles.set(key, profile);
    }
    return profile;
  };
}
