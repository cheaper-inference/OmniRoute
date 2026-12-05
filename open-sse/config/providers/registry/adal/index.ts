import type { RegistryEntry } from "../../shared.ts";

// AdaL CLI — local no-auth provider. The executor spawns the user's local
// `adal` binary (auth handled entirely by the AdaL subscription on this host);
// OmniRoute never stores credentials for this connection.
//
// The `adal -m <model>` flag takes a *registry key* that the CLI itself
// validates, so this list is a **seed for the UI picker**, not an allowlist:
// the executor passes user-supplied model ids straight through to the CLI
// (guarding only against flag-injection), which is why `passthroughModels` is
// set — a 404 on a model OmniRoute has never seen is model-specific, not an
// account failure.
//
// Catalog sourced from the AdaL models docs
// (https://docs.sylph.ai/getting-started/models, Dec 2026). AdaL exposes no
// machine model-list endpoint (no `adal models` command, no `/v1/models`), so
// this is a dated snapshot; the CLI's `-m` is the authority, so any key not
// listed here still routes through correctly.
//
// Image/video slugs are deliberately excluded: AdaL's docs mark them as *tool
// models* the agent routes internally ("you cannot make one your chat model"),
// and local (Ollama) models are user-defined, not part of the shared catalog.
export const adalProvider: RegistryEntry = {
  id: "adal",
  alias: "adl",
  format: "openai",
  executor: "adal",
  baseUrl: "adal://cli/sdk",
  authType: "none",
  authHeader: "none",
  defaultContextLength: 200000,
  passthroughModels: true,
  models: [
    // Default (recommended, lowest-cost high-volume).
    { id: "openai-gpt-6-luna", name: "GPT-6 Luna", contextLength: 1100000 },
    // ── Anthropic ───────────────────────────────────────────────────────────
    { id: "anthropic-claude-opus-5-5", name: "Claude Opus 5.5", contextLength: 1000000 },
    { id: "anthropic-claude-opus-5", name: "Claude Opus 5", contextLength: 1000000 },
    { id: "anthropic-claude-opus-4-6", name: "Claude Opus 4.6", contextLength: 1000000 },
    { id: "anthropic-claude-fable-5-1", name: "Claude Fable 5.1", contextLength: 1000000 },
    { id: "anthropic-claude-sonnet-5-5", name: "Claude Sonnet 5.5", contextLength: 1000000 },
    { id: "anthropic-claude-sonnet-5", name: "Claude Sonnet 5", contextLength: 1000000 },
    { id: "anthropic-claude-sonnet-4-6", name: "Claude Sonnet 4.6", contextLength: 1000000 },
    // ── OpenAI ──────────────────────────────────────────────────────────────
    { id: "openai-gpt-6-astra", name: "GPT-6 Astra", contextLength: 1100000 },
    { id: "openai-gpt-6.2-astra", name: "GPT-6.2 Astra", contextLength: 1100000 },
    { id: "openai-gpt-6.2-sol", name: "GPT-6.2 Sol", contextLength: 1100000 },
    { id: "openai-gpt-6.1-sol", name: "GPT-6.1 Sol", contextLength: 1100000 },
    { id: "openai-gpt-6-sol", name: "GPT-6 Sol", contextLength: 1100000 },
    { id: "openai-gpt-5.6-sol", name: "GPT-5.6 Sol" },
    { id: "openai-gpt-5.6-terra", name: "GPT-5.6 Terra" },
    { id: "openai-gpt-5.6-luna", name: "GPT-5.6 Luna" },
    // ── Google Gemini ─────────────────────────────────────────────────────
    { id: "google-gemini-4-argon", name: "Gemini 4 Argon", contextLength: 1000000 },
    { id: "google-gemini-3.8-flash", name: "Gemini 3.8 Flash", contextLength: 1000000 },
    { id: "google-gemini-3.6-flash", name: "Gemini 3.6 Flash" },
    { id: "google-gemini-3.1-pro-preview", name: "Gemini 3.1 Pro" },
    { id: "google-gemini-3-flash-preview", name: "Gemini 3 Flash" },
    // ── Z.ai GLM ────────────────────────────────────────────────────────────
    { id: "zai-glm-5.3-flash", name: "GLM-5.3 Flash", contextLength: 1000000 },
    { id: "zai-glm-5.3", name: "GLM-5.3", contextLength: 1000000 },
    { id: "zai-glm-5.2", name: "GLM-5.2", contextLength: 1000000 },
    { id: "zai-glm-5.1", name: "GLM-5.1", contextLength: 1000000 },
    // ── MiniMax ─────────────────────────────────────────────────────────────
    { id: "minimax-MiniMax-M2.7", name: "MiniMax M2.7" },
    { id: "minimax-MiniMax-M3", name: "MiniMax M3" },
    // ── DeepSeek ────────────────────────────────────────────────────────────
    { id: "deepseek-deepseek-v4-flash", name: "DeepSeek V4 Flash", contextLength: 1000000 },
    { id: "deepseek-deepseek-v4-flash-vision-exp", name: "DeepSeek V4 Flash Vision (exp)", contextLength: 1000000 },
    { id: "deepseek-deepseek-v4-pro", name: "DeepSeek V4 Pro", contextLength: 1000000 },
    // ── Moonshot / Kimi ─────────────────────────────────────────────────────
    { id: "kimi-kimi-k3", name: "Kimi K3", contextLength: 1000000 },
    // ── ChatGPT Subscription (OAuth) ───────────────────────────────────────
    { id: "chatgpt_web-gpt-6.2-sol", name: "GPT-6.2 Sol (ChatGPT)" },
    { id: "chatgpt_web-gpt-6.2-astra", name: "GPT-6.2 Astra (ChatGPT)" },
    { id: "chatgpt_web-gpt-6-astra", name: "GPT-6 Astra (ChatGPT)" },
    { id: "chatgpt_web-gpt-6.1-sol", name: "GPT-6.1 Sol (ChatGPT)" },
    { id: "chatgpt_web-gpt-6-sol", name: "GPT-6 Sol (ChatGPT)" },
    { id: "chatgpt_web-gpt-6-luna", name: "GPT-6 Luna (ChatGPT)" },
    { id: "chatgpt_web-gpt-5.6-sol", name: "GPT-5.6 Sol (ChatGPT)" },
    { id: "chatgpt_web-gpt-5.6-terra", name: "GPT-5.6 Terra (ChatGPT)" },
    { id: "chatgpt_web-gpt-5.6-luna", name: "GPT-5.6 Luna (ChatGPT)" },
  ],
};
