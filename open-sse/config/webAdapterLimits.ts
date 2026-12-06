// Local limits enforced by the browser adapters. These do not describe an upstream plan.
const MEBIBYTE = 1024 * 1024;

export const CHATGPT_WEB_ADAPTER_LIMITS = {
  max_prepared_prompt_characters: 24_000,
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
    return { account_context_window: null, adapter_limits: CHATGPT_WEB_ADAPTER_LIMITS };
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
