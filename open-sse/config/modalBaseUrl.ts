/**
 * Modal has no shared endpoint: every account runs its own app, so a connection must carry the
 * address of that app. The connection test and the executor refuse one without it with this text.
 */
export const MODAL_BASE_URL_REQUIRED =
  "Modal requires a Base URL pointing to your OpenAI-compatible Modal app " +
  "(e.g. https://<workspace>--<app>.modal.run/v1). " +
  'Fill in the "Base URL override" field.';
