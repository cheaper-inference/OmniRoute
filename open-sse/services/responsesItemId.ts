// Shared by reasoningInputPolicy.ts and responsesInputSanitizer.ts: both strip a
// Responses-API `input[]` item's `id` field when it isn't a valid string before
// replay, so a malformed value (e.g. `null`, observed on opencode/zen) never
// survives to trip a strict upstream with "Expected 'id' to be a string." (#11108).
export function isValidResponsesItemId(id: unknown): id is string {
  return typeof id === "string";
}

const CODEX_VIDEO_READ_CALL_ID_RE = /^vrc_[a-zA-Z0-9_-]{1,60}$/;

export function isCodexVideoReadCallId(type: unknown, id: unknown): id is string {
  return (
    type === "video_read_call" && typeof id === "string" && CODEX_VIDEO_READ_CALL_ID_RE.test(id)
  );
}
