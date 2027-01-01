/**
 * Whether a request carries the secret of this relay. It always reads the whole value, so the time
 * it takes does not say where the two differ.
 *
 * Pure, so its source can be embedded in the workers with Function#toString (see
 * privateHostname.ts). The Vercel worker uses Node's timingSafeEqual instead.
 */
export function isRelayAuth(candidate: unknown, expected: string): boolean {
  if (typeof candidate !== "string" || candidate.length !== expected.length) return false;
  let difference = 0;
  for (let i = 0; i < expected.length; i += 1) {
    difference |= candidate.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return difference === 0;
}
