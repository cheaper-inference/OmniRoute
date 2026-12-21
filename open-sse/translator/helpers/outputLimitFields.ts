/**
 * Output-limit fields as the translators forward them. The adaptive context budget reserves
 * the same value the upstream receives (#21987), so it calls these instead of restating the
 * order each target reads the client's limit in.
 */

type Body = Record<string, unknown>;

/**
 * A Responses target keeps `max_output_tokens`; without it, the Chat Completions limit moves
 * there, `max_completion_tokens` first as the newer field. Mutates the body.
 */
export function foldResponsesOutputLimit(body: Body): void {
  if (body.max_output_tokens == null) {
    if (body.max_completion_tokens != null) {
      body.max_output_tokens = body.max_completion_tokens;
      delete body.max_completion_tokens;
    } else if (body.max_tokens != null) {
      body.max_output_tokens = body.max_tokens;
      delete body.max_tokens;
    }
  } else {
    delete body.max_tokens;
    delete body.max_completion_tokens;
  }
}

/**
 * An OpenAI target takes `max_output_tokens` (Vercel AI SDK) as `max_tokens` when the client
 * sent no `max_tokens`, and drops it either way. Mutates the body.
 */
export function foldMaxOutputTokensIntoMaxTokens(body: Body): void {
  if (body.max_output_tokens !== undefined) {
    if (body.max_tokens === undefined) {
      body.max_tokens = body.max_output_tokens;
    }
    delete body.max_output_tokens;
  }
}
