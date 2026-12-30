/**
 * Install `patched` as `globalThis.fetch`.
 *
 * The Next.js dev server assigns the fetch it captured at boot back to `globalThis.fetch`
 * whenever a rebuilt route changes a server chunk (`resetFetch` in next's router-server.js).
 * The proxy patch installs only once per process, so that reset used to drop it for good:
 * proxy settings stopped applying, and undici v8 dispatchers reached Node's built-in fetch,
 * which fails with "invalid onRequestStart method". In development, restoring the original
 * therefore restores the patch; any other assignment (Next's own wrapper, a mock) is kept.
 * Outside Next, putting the original back is deliberate (a test restoring its stub), so the
 * assignment stays plain there. Next sets NEXT_RUNTIME in the code it compiles.
 */
export function installPatchedFetch(
  patched: typeof globalThis.fetch,
  original: typeof globalThis.fetch,
  isNextDev = process.env.NODE_ENV === "development" && process.env.NEXT_RUNTIME === "nodejs"
): true {
  if (!isNextDev) {
    globalThis.fetch = patched;
    return true;
  }

  let current = patched;
  Object.defineProperty(globalThis, "fetch", {
    configurable: true,
    enumerable: true,
    get: () => current,
    set: (next: typeof globalThis.fetch) => {
      current = next === original ? patched : next;
    },
  });
  return true;
}
