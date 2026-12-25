type QoderCredentials = {
  apiKey?: unknown;
  accessToken?: unknown;
  refreshToken?: unknown;
};

export const QODER_IMAGE_PAT_REQUIRED =
  "Qoder ImageGen requires a Qoder Personal Access Token (pt-...) connection";

/** Cloud Agents accepts the connection's raw PAT, independent of the chat transport. */
export function getQoderImagePat(credentials: QoderCredentials | null | undefined): string | null {
  for (const token of [credentials?.apiKey, credentials?.accessToken]) {
    if (typeof token !== "string") continue;
    const value = token.trim();
    if (value.length > 3 && value.startsWith("pt-")) return value;
  }
  return null;
}

export function canUseQoderImageCredentials(credentials: QoderCredentials): boolean {
  return getQoderImagePat(credentials) !== null;
}

/** Match the executor's credential precedence, including the optional host PAT. */
export function resolveQoderAuthToken(credentials: QoderCredentials): string {
  for (const key of ["apiKey", "accessToken", "refreshToken"] as const) {
    const token = credentials[key];
    if (typeof token === "string" && token.trim()) return token.trim();
  }
  return String(process.env.QODER_PERSONAL_ACCESS_TOKEN || "").trim();
}

export function qoderSupportsCallerTools(credentials: QoderCredentials): boolean {
  return !resolveQoderAuthToken(credentials).startsWith("pt-");
}

/** Image parts as the Chat Completions, Responses and Claude-style content arrays name them. */
const QODER_IMAGE_PART_TYPES = new Set(["image_url", "input_image", "image"]);

/** A Claude `tool_result` can carry image blocks in its nested `content` array. */
function isQoderImagePart(part: unknown): boolean {
  const record = part as Record<string, unknown> | null;
  if (QODER_IMAGE_PART_TYPES.has(String(record?.type))) return true;
  return (
    record?.type === "tool_result" &&
    Array.isArray(record.content) &&
    record.content.some(isQoderImagePart)
  );
}

/** The qodercli prompt is text only, so an image part cannot reach the model on a PAT connection. */
export function hasQoderImageParts(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const request = body as Record<string, unknown>;
  return [request.messages, request.input].some(
    (turns) =>
      Array.isArray(turns) &&
      turns.some((turn) => {
        const content = (turn as Record<string, unknown> | null)?.content;
        return Array.isArray(content) && content.some(isQoderImagePart);
      })
  );
}

/** A request only an HTTP connection can serve: caller tools or image input. */
export function requiresQoderHttpTransport(body: unknown): boolean {
  return hasQoderCallerTools(body) || hasQoderImageParts(body);
}

export function hasQoderCallerTools(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const request = body as Record<string, unknown>;
  return [request.tools, request.functions].some(
    (tools) => Array.isArray(tools) && tools.length > 0
  );
}
