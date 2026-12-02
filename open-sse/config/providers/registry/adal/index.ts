import type { RegistryEntry } from "../../shared.ts";

// AdaL CLI — local no-auth provider. The executor spawns the user's local
// `adal` binary (auth handled entirely by the AdaL subscription on this host);
// OmniRoute never stores credentials for this connection.
//
// The `adal -m <model>` flag takes a *registry key* that the CLI itself
// validates, so the static list below is a **seed for UI display only** —
// the executor passes user-supplied model ids straight through to the CLI
// (guarding only against flag-injection, not against unknown keys), which
// keeps this list from going stale as AdaL ships new models.
export const adalProvider: RegistryEntry = {
  id: "adal",
  alias: "adl",
  format: "openai",
  executor: "adal",
  baseUrl: "adal://cli/sdk",
  authType: "none",
  authHeader: "none",
  defaultContextLength: 200000,
  models: [
    // Seed keys — the CLI's registry is authoritative; any `-m` value not
    // listed here still passes through to `adal -m <key>` for validation.
    { id: "openai-gpt-6-luna", name: "OpenAI GPT-6 Luna (AdaL)", contextLength: 200000 },
  ],
};
