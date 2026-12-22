/**
 * Rebuild a Request from its URL and public fields instead of passing the
 * incoming request itself to the Request constructor.
 *
 * A packaged Next build can hand routes a Request branded by another bundled
 * realm. `new Request(request, init)` then treats that object as a URL string
 * and throws "Failed to parse URL from [object Request]" (#23804). Public
 * fields and the body stream work across realms.
 */
export type RebuildRequestOptions = {
  headers?: Headers;
  signal?: AbortSignal;
};

export function rebuildRequestFromPublicFields(
  request: Request,
  options: RebuildRequestOptions = {}
): Request {
  const init: RequestInit & { duplex?: "half" } = {
    method: request.method,
    headers: options.headers ?? new Headers(request.headers),
    signal: options.signal ?? request.signal,
  };
  if (request.method !== "GET" && request.method !== "HEAD" && request.body != null) {
    init.body = request.body;
    init.duplex = "half";
  }
  return new Request(request.url, init);
}
