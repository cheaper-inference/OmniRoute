/**
 * Kimi web (www.kimi.ai) base/chat URLs, shared by the executor
 * (kimi-web.ts) and the token-refresh helper (src/lib/kimi/tokenRefresh.ts).
 * Kept in a leaf module so the refresh helper never imports the executor.
 */
export function getKimiWebBaseUrl(): string {
  const envUrl = process.env.KIMI_WEB_BASE_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, "");
  }
  return "https://www.kimi.ai";
}

export function getKimiWebChatUrl(): string {
  const envChat = process.env.KIMI_WEB_CHAT_URL?.trim();
  if (envChat) {
    return envChat;
  }
  return `${getKimiWebBaseUrl()}/apiv2/kimi.gateway.chat.v1.ChatService/Chat`;
}
