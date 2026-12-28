const SSE_BLOCK_SEP_RE = /\r?\n\r?\n/;

/** Both Grok tool adapters restore buffered JSON or complete SSE blocks. */
export async function restoreGrokToolResponse<T extends { size: number }>(
  response: Response,
  tools: T,
  restorePayload: (payload: unknown, tools: T) => boolean,
  createSseBlockRewriter: (tools: T) => (block: string) => string
): Promise<Response> {
  if (!response.ok || !response.body || tools.size === 0) return response;
  const contentType = response.headers.get("content-type") || "";
  const init = { status: response.status, statusText: response.statusText };

  if (contentType.includes("text/event-stream")) {
    const rewrite = createSseBlockRewriter(tools);
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    let buffer = "";
    const transform = new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true });
        while (true) {
          const separator = SSE_BLOCK_SEP_RE.exec(buffer);
          if (!separator) break;
          const blockEnd = separator.index + separator[0].length;
          const block = rewrite(buffer.slice(0, blockEnd));
          buffer = buffer.slice(blockEnd);
          if (block) controller.enqueue(encoder.encode(block));
        }
      },
      flush(controller) {
        buffer += decoder.decode();
        const block = buffer ? rewrite(buffer) : "";
        if (block) controller.enqueue(encoder.encode(block));
      },
    });
    return new Response(response.body.pipeThrough(transform), {
      ...init,
      headers: response.headers,
    });
  }

  if (contentType.includes("application/json")) {
    const text = await response.text();
    let body = text;
    try {
      const parsed = JSON.parse(text);
      if (restorePayload(parsed, tools)) body = JSON.stringify(parsed);
    } catch {
      // Forward malformed JSON unchanged.
    }
    const headers = new Headers(response.headers);
    headers.delete("content-length");
    return new Response(body, { ...init, headers });
  }

  return response;
}
