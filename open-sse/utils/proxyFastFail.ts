/**
 * Text contract of the proxy fast-fail (see runWithProxyContext). An account keeps only the text
 * of its last error, so the text is what tells a later step that the proxy failed, not the provider.
 */
import { proxyEgressKey, snapshotProxySetAside } from "./proxyRefusalMemory.ts";

const FAST_FAIL_TAG = "[Proxy Fast-Fail]";
const STILL_DOWN_NOTE = "(still down since an earlier attempt)";

/** True while the proxy is set aside because an earlier probe could not reach it. */
export function isProxyKnownDown(proxyUrl: string): boolean {
  return snapshotProxySetAside(proxyEgressKey(proxyUrl))?.kind === "proxy_unreachable";
}

/** `proxyLabel` must be safe for logs: it reaches the client. */
export function proxyFastFailMessage(proxyLabel: string, knownDown: boolean): string {
  const message = `${FAST_FAIL_TAG} Proxy unreachable: ${proxyLabel}`;
  return knownDown ? `${message} ${STILL_DOWN_NOTE}` : message;
}

export function isProxyFastFailText(text: string): boolean {
  return text.includes(FAST_FAIL_TAG);
}

export function isProxyStillDownText(text: string): boolean {
  return isProxyFastFailText(text) && text.includes(STILL_DOWN_NOTE);
}
