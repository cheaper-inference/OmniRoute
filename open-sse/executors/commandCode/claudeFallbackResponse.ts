import { translateNonStreamingResponse } from "../../handlers/responseTranslator.ts";
import { FORMATS } from "../../translator/formats.ts";
import { createSSETransformStreamWithLogger } from "../../utils/stream.ts";

/**
 * The CLI endpoint answers in Chat format. A request that went to the Messages endpoint first is
 * read as a Claude answer, so the fallback answer must be one too.
 */
export async function toClaudeResponse(
  response: Response,
  stream: boolean,
  model: string
): Promise<Response> {
  if (!response.ok || !response.body) return response;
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
