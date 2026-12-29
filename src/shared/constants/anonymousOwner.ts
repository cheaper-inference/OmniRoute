/**
 * Synthetic owner id for ephemeral local-first keyless inference media cached
 * under `REQUIRE_API_KEY=false` (`src/app/api/v1/_helpers/mediaSink.ts` and
 * `GET /api/v1/media/[id]`).
 *
 * State-mutating `/v1/files` and `/v1/batches` routes stamp new records with
 * this sentinel only for a keyless direct-loopback caller (#22363); every other
 * caller needs a valid API key or an authenticated dashboard session even when
 * `REQUIRE_API_KEY=false` (#21012).
 *
 * ⚠️ This is NOT per-caller isolation. Every anonymous media-generation caller
 * on an open local instance resolves to the SAME sentinel — an anonymous caller
 * carries no identity, so there is nothing to isolate different anonymous
 * callers from each other. It guarantees both tenant-isolation directions: an
 * anonymous caller can never read an authenticated tenant's (or dashboard
 * session's) media, and an authenticated tenant's key can never read anonymous
 * media, because this sentinel never equals a real `api_keys.id` (plain
 * `uuidv4()`) or the deployment env key's synthesized id (`"env-key"`).
 *
 * Deliberately NOT a valid UUID and NOT `"env-key"`, so it can never
 * collide with a real `api_keys.id` value.
 */
export const ANONYMOUS_OWNER_ID = "__anonymous_owner__";
