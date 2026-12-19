/**
 * The `env` keys in Claude Code's settings.json that point it at an OmniRoute gateway.
 *
 * The dashboard's Reset (src/app/api/cli-tools/claude-settings/route.ts) removes them, and
 * `omniroute config disconnect claude` / `config reconnect claude` (bin/cli/commands/
 * config-connection.mjs) swap them between the connected and the pre-OmniRoute settings.
 */
export const CLAUDE_GATEWAY_ENV_KEYS: readonly string[] = Object.freeze([
  "ANTHROPIC_BASE_URL",
  "ANTHROPIC_AUTH_TOKEN",
  "ANTHROPIC_API_KEY",
  "ANTHROPIC_DEFAULT_OPUS_MODEL",
  "ANTHROPIC_DEFAULT_SONNET_MODEL",
  "ANTHROPIC_DEFAULT_HAIKU_MODEL",
  "API_TIMEOUT_MS",
]);
