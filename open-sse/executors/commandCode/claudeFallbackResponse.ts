import { translateNonStreamingResponse } from "../../handlers/responseTranslator.ts";
import { FORMATS } from "../../translator/formats.ts";
import { createSSETransformStreamWithLogger } from "../../utils/stream.ts";

/**
 * The CLI endpoint answers in Chat format. The chat pipeline reads the answer of a request that
 * went to the Messages endpoint as Claude: every stream, and the JSON of a Claude client. Other
 * JSON passes it as Chat, and a direct caller names no client format.
 */
export async function toClaudeResponse(
  response: Response,
  request: {
    url: string;
    stream: boolean;
    clientResponseFormat?: string | null;
    model: string;
  }
): Promise<Response> {
  const { url, stream, clientResponseFormat, model } = request;
  const readAsClaude = stream ? !!clientResponseFormat : clientResponseFormat === FORMATS.CLAUDE;
  if (!url.endsWith("/messages") || !readAsClaude || !response.ok || !response.body) {
    return response;
  }
  const body = stream
    ? response.body.pipeThrough(
        createSSETransformStreamWithLogger(
          FORMATS.OPENAI,
          FORMATS.CLAUDE,
          "command-code",
          null,
          null,
          model
        )
      )
    : JSON.stringify(
        translateNonStreamingResponse(await response.json(), FORMATS.OPENAI, FORMATS.CLAUDE)
      );
  return new Response(body, { status: response.status, headers: response.headers });
}
