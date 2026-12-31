// Local limits enforced by the browser adapters. These do not describe an upstream plan.
const MEBIBYTE = 1024 * 1024;

/**
 * ChatGPT Web rejects a single composer submission that is too large ("The message you
 * submitted was too long"). Observed ceiling on a Free account: a 86k-char submission is
 * refused while ~1k works, so keep well inside it. Agentic clients routinely send a 66k-char
 * system prompt plus 19k of tool schemas, so the flattening step MUST budget, not just flatten.
 */
export const DEFAULT_CHATGPT_WEB_MAX_PROMPT_CHARS = 24_000;
const MIN_CHATGPT_WEB_MAX_PROMPT_CHARS = 4_000;
const MAX_CHATGPT_WEB_MAX_PROMPT_CHARS = 200_000;

/**
 * Maximum flattened prompt size sent to ChatGPT Web. Defaults to 24,000 chars so
 * Free accounts stay safely below ChatGPT's composer rejection threshold, while
 * operators on paid tiers can raise it via CHATGPT_WEB_MAX_PROMPT_CHARS.
 * Out-of-range values (outside 4,000..200,000) fall back to 24,000.
 */
export function resolveChatGptWebMaxPromptChars(env: NodeJS.ProcessEnv = process.env): number {
  const raw = env.CHATGPT_WEB_MAX_PROMPT_CHARS;
  const parsed = typeof raw === "number" ? raw : Number(raw);
  if (
    Number.isFinite(parsed) &&
    parsed >= MIN_CHATGPT_WEB_MAX_PROMPT_CHARS &&
    parsed <= MAX_CHATGPT_WEB_MAX_PROMPT_CHARS
  ) {
    return Math.floor(parsed);
  }
  return DEFAULT_CHATGPT_WEB_MAX_PROMPT_CHARS;
}

export const CHATGPT_WEB_ATTACHMENT_LIMITS = {
  max_attachments: 10,
  max_image_bytes: 20 * MEBIBYTE,
  max_file_bytes: 50 * MEBIBYTE,
  max_total_attachment_bytes: 50 * MEBIBYTE,
  attachment_scope: "request_history",
} as const;

export const GEMINI_WEB_ATTACHMENT_LIMITS = {
  max_attachments: 10,
  max_non_video_file_bytes: 100 * MEBIBYTE,
  max_video_bytes: 2 * 1024 * MEBIBYTE,
  video_duration_limit_mime_types: ["video/mp4", "video/quicktime", "video/3gpp"],
  attachment_scope: "last_user_message",
} as const;

export const DEFAULT_GEMINI_WEB_MAX_VIDEO_SECONDS = 300;

export function resolveGeminiWebVideoSeconds(env: NodeJS.ProcessEnv = process.env): number {
  const parsed = Number(env.GEMINI_WEB_MAX_VIDEO_SECONDS);
  return Number.isFinite(parsed) && parsed > 0 && parsed <= 36_000
    ? parsed
    : DEFAULT_GEMINI_WEB_MAX_VIDEO_SECONDS;
}

export function getWebAdapterLimitsMetadata(provider: string | null, nonChat: boolean) {
  if (nonChat) return {};
  if (provider === "chatgpt-web") {
    return {
      account_context_window: null,
      adapter_limits: {
        max_prepared_prompt_characters: resolveChatGptWebMaxPromptChars(),
        ...CHATGPT_WEB_ATTACHMENT_LIMITS,
      },
    };
  }
  if (provider === "gemini-web") {
    return {
      account_context_window: null,
      adapter_limits: {
        ...GEMINI_WEB_ATTACHMENT_LIMITS,
        max_total_video_seconds: resolveGeminiWebVideoSeconds(),
      },
    };
  }
  return {};
}
