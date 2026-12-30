/**
 * Trace context of a routing event: where its span hangs in the caller's trace, and the
 * correlation id the client received. Identifiers only, never other header content.
 */

import { getHeaderValueCaseInsensitive } from "./headers.ts";

export interface RoutingTraceContext {
  correlationId: string | null;
  parentTraceId: string | null;
  parentSpanId: string | null;
}

// W3C Trace Context: lowercase hex; version ff and all-zero ids are invalid. Version 00 has
// exactly four fields, a later version can append more.
const TRACEPARENT =
  /^(?:00-(?!0{32})([0-9a-f]{32})-(?!0{16})([0-9a-f]{16})-[0-9a-f]{2}|(?!00|ff)[0-9a-f]{2}-(?!0{32})([0-9a-f]{32})-(?!0{16})([0-9a-f]{16})-[0-9a-f]{2}(?:-.*)?)$/;

export function routingTraceContext(
  headers: Record<string, unknown> | Headers | null | undefined,
  correlationId: unknown
): RoutingTraceContext {
  const header = getHeaderValueCaseInsensitive(headers, "traceparent");
  const match = typeof header === "string" ? TRACEPARENT.exec(header.trim()) : null;
  return {
    correlationId: typeof correlationId === "string" && correlationId ? correlationId : null,
    parentTraceId: match?.[1] ?? match?.[3] ?? null,
    parentSpanId: match?.[2] ?? match?.[4] ?? null,
  };
}
