/**
 * Claude block for a text file that an OpenAI client attached.
 *
 * The Anthropic API takes a `document` block with a `text` source, which holds decoded text and
 * only the `text/plain` media type. Other providers that speak the Claude format may accept only
 * PDF documents or no `document` at all, and would answer 400. They get the same content in a
 * text block, in the `[name]` form that claudeUpstreamMessages.ts uses for inlined files.
 * A request with no routed provider keeps the Anthropic shape.
 */
export function textFileBlock(
  data: string,
  filename: unknown,
  provider: unknown
): Record<string, unknown> {
  const name = typeof filename === "string" ? filename : "";
  if (!provider || provider === "claude" || provider === "anthropic") {
    return {
      type: "document",
      source: { type: "text", media_type: "text/plain", data },
      ...(name ? { title: name } : {}),
    };
  }
  return { type: "text", text: `[${name || "attachment"}]\n${data}` };
}
