/**
 * OTLP exporter headers: the `name=value,name2=value2` format of the OpenTelemetry
 * `OTEL_EXPORTER_OTLP_*HEADERS` variables, with percent-encoded values.
 */

const TRANSPORT_HEADERS = new Set([
  "host",
  "content-length",
  "transfer-encoding",
  "connection",
  "content-encoding",
  "content-type",
]);

/**
 * Parse collector headers for an OTLP/HTTP JSON export. Throws on a malformed pair. The result
 * can hold collector credentials: never log it.
 */
export function parseOtlpHeaders(raw: string): Headers {
  const headers = new Headers({ "content-type": "application/json" });
  for (const pair of raw.split(",")) {
    if (!pair.trim()) continue;
    const separator = pair.indexOf("=");
    if (separator < 1) throw new Error("Invalid OTLP exporter header");
    const name = pair.slice(0, separator).trim().toLowerCase();
    if (TRANSPORT_HEADERS.has(name)) continue;
    headers.set(name, decodeURIComponent(pair.slice(separator + 1).trim()));
  }
  return headers;
}
