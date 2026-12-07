import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import {
  providerHonorsOpenAIFormatCacheControl,
  providerSupportsCaching,
  type ConnectionCacheOverride,
} from "../../utils/cacheControlPolicy.ts";

export const EXPLICIT_CACHE_MARKERS_FLAG = "OPENAI_FORMAT_EXPLICIT_CACHE_MARKERS_ENABLED";

// DashScope has its own request-shaping flag (cache header plus breakpoints).
const DASHSCOPE_PROVIDERS = new Set(["alibaba", "alibaba-cn", "qwen-cloud"]);
const MARKER = { type: "ephemeral" };

type Body = Record<string, unknown>;
type Message = { role?: unknown; content?: unknown } & Body;

const isRecord = (v: unknown): v is Body => !!v && typeof v === "object" && !Array.isArray(v);

/** A client marker anywhere in system, tools or message content (or on a message). */
function hasCacheControl(body: Body): boolean {
  const carries = (v: unknown): boolean =>
    Array.isArray(v) ? v.some((b) => isRecord(b) && b.cache_control != null) : false;
  if (carries(body.system) || carries(body.tools)) return true;
  return (
    Array.isArray(body.messages) &&
    body.messages.some((m) => isRecord(m) && (m.cache_control != null || carries(m.content)))
  );
}

/** A copy of the message with the marker on its last non-empty text part, or null. */
function withMarker(message: Message): Message | null {
  const { content } = message;
  if (typeof content === "string") {
    return content
      ? { ...message, content: [{ type: "text", text: content, cache_control: MARKER }] }
      : null;
  }
  if (!Array.isArray(content)) return null;
  const at = content.findLastIndex((p) => isRecord(p) && p.type === "text" && !!p.text);
  if (at < 0) return null;
  const parts = content.slice();
  parts[at] = { ...(parts[at] as Body), cache_control: MARKER };
  return { ...message, content: parts };
}

/**
 * Flag-gated (default off): add the standard breakpoints to a request for a target that caches
 * only up to explicit markers (Bedrock, OpenRouter anthropic/*, Xiaomi MiMo) when the client sent
 * none: system tail, second-to-last user turn, last assistant turn that has text. The tools need
 * no marker of their own: they precede the system prompt in the cache prefix. Returns `result`
 * itself when nothing applies.
 */
export function addExplicitCacheMarkers(
  result: Body,
  clientBody: Body,
  provider: string | null | undefined,
  model: string | null | undefined,
  override: ConnectionCacheOverride | null
): Body {
  if (!isRegisteredFeatureFlagEnabled(EXPLICIT_CACHE_MARKERS_FLAG)) return result;
  if (!Array.isArray(result.messages) || hasCacheControl(clientBody)) return result;
  if (DASHSCOPE_PROVIDERS.has(String(provider).toLowerCase())) return result;
  if (
    !providerHonorsOpenAIFormatCacheControl(provider, override, model) ||
    !providerSupportsCaching(provider, "openai", override, model)
  ) {
    return result;
  }

  const messages = result.messages.slice() as Message[];
  const mark = (i: number) => {
    const marked = i >= 0 ? withMarker(messages[i]) : null;
    if (marked) messages[i] = marked;
    return marked !== null;
  };
  const isRole = (i: number, role: string) => messages[i]?.role === role;

  let system = -1;
  while (isRole(system + 1, "system")) system++;
  mark(system);

  const users = messages.flatMap((m, i) => (m?.role === "user" ? [i] : []));
  if (users.length >= 2) mark(users[users.length - 2]);
  for (let i = messages.length - 1; i >= 0; i--) {
    if (isRole(i, "assistant") && mark(i)) break;
  }
  return { ...result, messages };
}
