import type { BaseExecutor, ExecuteInput } from "../../executors/base.ts";
import { HTTP_STATUS } from "../../config/constants.ts";
import {
  getDroppedRequestFields,
  recordDroppedRequestFields,
} from "../../utils/droppedRequestFields.ts";
import { isContentPolicyRefusal } from "../../utils/contentPolicyError.ts";
import { parseUpstreamError, readErrorBodyText } from "../../utils/error.ts";
import { isProviderSafetyRefusalBody } from "../../utils/providerSafety.ts";
import { normalizeExecutorResult } from "./upstreamTimeouts.ts";

type LoggerLike = { warn?: (...args: unknown[]) => void } | null | undefined;

export type EffortFallback = {
  /** The request without the level. */
  body: Record<string, unknown>;
  /** The field that carries the level, as the provider names it. */
  field: string;
  /** Added to the request that carries the level, not to the resend. */
  withLevel?: Partial<ExecuteInput>;
};

/** A "thinking block" belongs to an earlier answer in the conversation: it is not the level. */
const NAMES_EFFORT =
  /effort|reasoning|thinking(?!\W{0,4}blocks?\b)|output_config(?!\W{0,3}format)|["'`\\](?:none|minimal|low|medium|high|xhigh|max|ultra)["'`\\]/i;

/** A provider that blocks the text says so here, with or without a code of its own. */
const BLOCKS_THE_TEXT = /invalid_prompt|(?:usage|content)[ _-]?polic|\bsafety\b/i;

/** The request is too long for the model. The text can count reasoning tokens without blaming them. */
const TOO_LONG =
  /context[ _-]?(?:length|window)[ _-]exceeded|exceed(?:s|ed|ing)?\b[^.]{0,60}\bcontext[ _-]?(?:length|window)\b/i;

/** A link to a guide can hold any of the words above without the error being about them. */
const LINK = /\bhttps?:\/\/[^\s"'\\<>]+|\b[\w-]{1,63}(?:\.[\w-]{1,63}){1,5}\/[^\s"'\\<>]*/gi;

/** An error made of these words alone, such as "Invalid request", does not say what is wrong. */
const WORDS_WITHOUT_CAUSE = new Set(
  (
    "a an and are argument arguments bad body check code content does entity error errors failed " +
    "for in input invalid is malformed not of on or parameter parameters params please provider " +
    "request response returned s status streaming support supported the this to unprocessable unsupported " +
    "upstream validation value values was with your"
  ).split(" ")
);

const givesNoCause = (text: string) =>
  (text.toLowerCase().match(/[a-z]+/g) ?? []).every((word) => WORDS_WITHOUT_CAUSE.has(word));

/** The field that the provider blames, when the error has one. */
function blamedField(text: string): string {
  try {
    const parsed = JSON.parse(text);
    const json = Array.isArray(parsed) ? parsed[0] : parsed;
    const param = json?.error?.param ?? json?.param;
    return typeof param === "string" ? param : "";
  } catch {
    return "";
  }
}

/** Blaming one of these says nothing. `model` can be the level: that model does not have it. */
const FIELDS_WITHOUT_CAUSE = new Set(["", "model", "body", "request"]);

/**
 * The word "effort" settles it. Without it, a request that is too long, or a blamed field that is
 * not the level, is another cause.
 */
function blamesSomethingElse(text: string): boolean {
  if (/effort/i.test(text)) return false;
  if (TOO_LONG.test(text)) return true;
  const field = blamedField(text);
  return !FIELDS_WITHOUT_CAUSE.has(field) && !NAMES_EFFORT.test(field);
}

/**
 * True when a 400/422 can be about the level: it names the level, or it gives no cause at all. An
 * error that gives another cause, such as the size of the request, would only come back again. A
 * text that the provider blocked is never sent twice: the second request can count against the
 * account.
 */
export async function canBeEffortRefusal(response: Response, provider: string): Promise<boolean> {
  const { status } = response;
  if (status !== HTTP_STATUS.BAD_REQUEST && status !== HTTP_STATUS.UNPROCESSABLE_ENTITY) {
    return false;
  }
  if (response.bodyUsed) return false;
  const text = await readErrorBodyText(response.clone()).catch(() => null);
  if (text === null || isProviderSafetyRefusalBody(status, text)) return false;
  if (BLOCKS_THE_TEXT.test(text)) return false;
  const withoutLinks = text.replaceAll("\\/", "/").replace(LINK, " ");
  const { message, errorCode, errorType } = await parseUpstreamError(
    new Response(withoutLinks, { status }),
    provider
  );
  if (isContentPolicyRefusal({ code: errorCode, type: errorType })) return false;
  if (blamesSomethingElse(withoutLinks)) return false;
  return NAMES_EFFORT.test(withoutLinks) || givesNoCause(message);
}

/**
 * The level in a model id used to be dropped, and the request went out without one. A provider can
 * refuse that level. Then the request is sent again without it, once, so that an id that works
 * today never turns into an error. `X-OmniRoute-Dropped-Fields` tells the client.
 */
export function withEffortFallback<E extends Pick<BaseExecutor, "execute">>(
  resolveExecutor: (provider: string) => Promise<E>,
  fallbackFor: (input: ExecuteInput) => EffortFallback | null,
  log?: LoggerLike
): (provider: string) => Promise<E> {
  return async (provider) => {
    const executor = await resolveExecutor(provider);
    const wrapped = Object.create(executor) as E;
    wrapped.execute = async (input) => {
      const fallback = fallbackFor(input);
      const result = await executor.execute({ ...input, ...fallback?.withLevel });
      if (!fallback) return result;
      const { response } = normalizeExecutorResult(result);
      if (!(await canBeEffortRefusal(response, provider))) return result;
      log?.warn?.(
        "REASONING",
        `${provider}/${input.model} answered ${response.status} with the level from the model id; sending the request without it`
      );
      void response.body?.cancel().catch(() => {});
      const resent = await executor.execute({ ...input, body: fallback.body });
      const { response: answer } = normalizeExecutorResult(resent);
      recordDroppedRequestFields(answer, [...getDroppedRequestFields(answer), fallback.field]);
      return resent;
    };
    return wrapped;
  };
}
