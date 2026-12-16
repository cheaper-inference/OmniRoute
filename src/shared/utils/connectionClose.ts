/**
 * Honor a client's `Connection: close` request on streamed responses.
 *
 * Streaming response builders explicitly set `Connection: keep-alive` for SSE,
 * which overrides Node's handling of `Connection: close`. Node then marks the
 * socket as closing while the response advertises keep-alive; a pooling reverse
 * proxy reuses the socket and the next request fails with an empty 400. Apply
 * this policy to the final Response so the wire header matches the request.
 */
export function requestWantsConnectionClose(headers: Headers): boolean {
  const value = headers.get("connection");
  if (!value) return false;
  return value.split(",").some((token) => token.trim().toLowerCase() === "close");
}

export function applyConnectionClosePolicy(requestHeaders: Headers, response: Response): Response {
  if (!requestWantsConnectionClose(requestHeaders)) return response;
  if (response.headers.get("connection")?.trim().toLowerCase() === "close") return response;
  const headers = new Headers(response.headers);
  headers.set("connection", "close");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
