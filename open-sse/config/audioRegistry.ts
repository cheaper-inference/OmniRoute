/**
 * Audio Provider Registry
 *
 * Defines providers that support audio endpoints:
 * - /v1/audio/transcriptions (Whisper API)
 * - /v1/audio/translations (Whisper translate-to-English API)
 * - /v1/audio/speech (TTS API)
 */

import { getProviderAlias } from "@/shared/constants/providers";
import { isLoopbackNodeHost } from "@/shared/network/loopbackNodeHost";
import { isCustomSpeechModel } from "./customSpeechModel.ts";
import { hasUnsafeModelIdSyntax } from "../utils/modelIdSafety.ts";
import {
  toRegistrySpeechModels as toSyntxSpeechModels,
  toRegistryTranscriptionModels as toSyntxTranscriptionModels,
} from "../services/syntxMediaCatalog.ts";

interface AudioModel {
  id: string;
  name: string;
  /** Keeps a bare id with the next provider that lists the model. */
  requireProviderPrefix?: boolean;
}

export interface AudioProvider {
  id: string;
  /**
   * Provider key to look credentials up under. Dynamic provider nodes are exposed
   * to callers under their `prefix` (that is what appears in `provider/model`),
   * but their connections are stored under the node **id** — without this the
   * credential lookup silently misses. Absent for hardcoded providers, where the
   * id already is the credential key.
   */
  credentialProviderId?: string;
  /**
   * Models are reached only as `provider/model` (or the provider alias). A gateway whose
   * catalog ids look like `creator/model` sets this so a bare id never matches it before
   * a custom provider node with that prefix.
   */
  requireProviderPrefix?: boolean;
  alias?: string;
  baseUrl: string;
  authType: string;
  authHeader: string;
  format?: string;
  supportedFormats?: string[];
  async?: boolean;
  /**
   * Voice sent by the OpenAI-compatible speech path when the request omits `voice`.
   * Absent means the OpenAI stock default ("alloy").
   */
  defaultVoice?: string;
  /**
   * The adapter can only run the models listed in `models` (e.g. Gemini Live's
   * BidiGenerateContent socket), not every model the provider tags with this
   * endpoint. Endpoint-adapter evidence (#16929) is then scoped per model.
   */
  modelScoped?: boolean;
  /** False when the audio bridge must require an explicitly configured model. */
  autoSelect?: boolean;
  /**
   * Do not claim `<provider>/<id>` when another provider lists the whole string as a model id.
   * Lets kie keep its bare catalog id "elevenlabs/speech-to-text" next to native ElevenLabs.
   */
  yieldToBareIds?: boolean;
  models: AudioModel[];
}

export const AUDIO_TRANSCRIPTION_PROVIDERS: Record<string, AudioProvider> = {
  "grok-cli": {
    id: "grok-cli",
    baseUrl: "https://api.x.ai/v1/stt",
    authType: "oauth",
    authHeader: "bearer",
    format: "grok-stt",
    models: [{ id: "grok-voice-transcribe-2.0", name: "Grok Voice Transcribe 2.0 (OAuth)" }],
  },
  vertex: {
    id: "vertex",
    baseUrl: "https://us-central1-aiplatform.googleapis.com/v1",
    authType: "apikey",
    authHeader: "bearer",
    format: "vertex-gemini",
    models: [
      { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash (Vertex Transcribe)" },
      { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro (Vertex Transcribe)" },
      { id: "gemini-2.0-flash", name: "Gemini 2.0 Flash (Vertex Transcribe)" },
    ],
  },

  openai: {
    id: "openai",
    baseUrl: "https://api.openai.com/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    // whisper-1 stays first until OpenAI retires it on 2027-02-26: the Audio Bridge's "auto" takes
    // the first model, and the Video Bridge needs its timestamps, which gpt-transcribe lacks.
    models: [
      { id: "whisper-1", name: "Whisper 1" },
      // A bare "gpt-transcribe" keeps going to Cheaper Inference.
      { id: "gpt-transcribe", name: "GPT Transcribe", requireProviderPrefix: true },
    ],
  },

  mistral: {
    id: "mistral",
    baseUrl: "https://api.mistral.ai/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    models: [
      // #21894: Mistral retires Voxtral Mini Transcribe 2 (voxtral-mini-2602, alias
      // voxtral-mini-latest) on 2027-04-30; its replacement is voxtral-mini-transcribe-3-0.
      { id: "voxtral-mini-latest", name: "Voxtral Mini Transcribe 2 (retires 2027-04-30)" },
      { id: "voxtral-mini-2602", name: "Voxtral Mini Transcribe 2 (retires 2027-04-30)" },
      { id: "voxtral-mini-transcribe-3-0", name: "Voxtral Mini Transcribe 3" },
      { id: "voxtral-mini-transcribe-3", name: "Voxtral Mini Transcribe 3" },
    ],
  },

  openrouter: {
    id: "openrouter",
    baseUrl: "https://openrouter.ai/api/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "openrouter-stt",
    supportedFormats: ["wav", "mp3", "flac", "m4a", "ogg", "webm", "aac"],
    models: [
      { id: "deepgram/nova-3", name: "Deepgram Nova-3" },
      { id: "microsoft/mai-transcribe-1.5", name: "Microsoft MAI-Transcribe 1.5" },
      { id: "nvidia/parakeet-tdt-0.6b-v3", name: "NVIDIA Parakeet TDT 0.6B v3" },
      { id: "mistralai/voxtral-mini-transcribe", name: "Mistral Voxtral Mini Transcribe" },
      { id: "qwen/qwen3-asr-flash-2026-02-10", name: "Qwen3 ASR Flash 2026-02-10" },
      { id: "google/chirp-3", name: "Google Chirp 3" },
      { id: "openai/gpt-4o-mini-transcribe", name: "OpenAI GPT-4o Mini Transcribe" },
      { id: "openai/whisper-large-v3", name: "OpenAI Whisper Large v3" },
      { id: "openai/whisper-large-v3-turbo", name: "OpenAI Whisper Large v3 Turbo" },
      { id: "openai/whisper-1", name: "OpenAI Whisper 1" },
      { id: "openai/gpt-4o-transcribe", name: "OpenAI GPT-4o Transcribe" },
      { id: "openai/gpt-transcribe", name: "OpenAI GPT Transcribe" },
    ],
  },

  cohere: {
    id: "cohere",
    baseUrl: "https://api.cohere.com/v2/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    models: [{ id: "cohere-transcribe-03-2026", name: "Cohere Transcribe 2026-03" }],
  },

  groq: {
    id: "groq",
    baseUrl: "https://api.groq.com/openai/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    models: [
      { id: "whisper-large-v3", name: "Whisper Large v3" },
      { id: "whisper-large-v3-turbo", name: "Whisper Large v3 Turbo" },
      { id: "distil-whisper-large-v3-en", name: "Distil Whisper Large v3 EN" },
    ],
  },

  deepgram: {
    id: "deepgram",
    baseUrl: "https://api.deepgram.com/v1/listen",
    authType: "apikey",
    authHeader: "token",
    format: "deepgram",
    models: [
      { id: "nova-3", name: "Nova 3" },
      { id: "nova-2", name: "Nova 2" },
      { id: "whisper-large", name: "Whisper Large" },
    ],
  },

  // Account-scoped: the handler replaces {accountId} with the connection's
  // providerSpecificData.accountId (URL-encoded) and appends the model id.
  "cloudflare-ai": {
    id: "cloudflare-ai",
    alias: "cf",
    baseUrl: "https://api.cloudflare.com/client/v4/accounts/{accountId}/ai/run",
    authType: "apikey",
    authHeader: "bearer",
    format: "cloudflare-workers-ai",
    models: [{ id: "@cf/deepgram/nova-3", name: "Deepgram Nova-3 (Workers AI)" }],
  },

  pollinations: {
    id: "pollinations",
    baseUrl: "https://gen.pollinations.ai/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    models: [{ id: "whisper", name: "Pollinations Whisper (Free)" }],
  },

  deapi: {
    id: "deapi",
    baseUrl: "https://oai.deapi.ai/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    // Ct2 adds native word-level timestamps and diarized_json.
    models: [
      { id: "WhisperLargeV3Ct2", name: "Whisper Large v3 CT2 (deAPI)" },
      { id: "WhisperLargeV3", name: "Whisper Large v3 (deAPI)" },
    ],
  },

  together: {
    id: "together",
    baseUrl: "https://api.together.xyz/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    models: [
      { id: "openai/whisper-large-v3", name: "Whisper Large v3" },
      { id: "openai/whisper-large-v3-turbo", name: "Whisper Large v3 Turbo" },
    ],
  },

  flexai: {
    id: "flexai",
    baseUrl: "https://api.flex.ai/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    models: [
      { id: "whisper-large-v3-turbo", name: "Whisper Large v3 Turbo" },
      { id: "parakeet-tdt-0.6b-v3", name: "Parakeet TDT 0.6B v3" },
    ],
  },

  assemblyai: {
    id: "assemblyai",
    baseUrl: "https://api.assemblyai.com/v2/transcript",
    authType: "apikey",
    // AssemblyAI expects `Authorization: <API_KEY>` with no "Bearer" scheme.
    authHeader: "authorization",
    async: true,
    format: "assemblyai",
    models: [
      { id: "universal-3-pro", name: "Universal 3 Pro" },
      { id: "universal-2", name: "Universal 2" },
    ],
  },

  soniox: {
    id: "soniox",
    baseUrl: "https://api.soniox.com/v1/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    async: true,
    format: "soniox",
    models: [
      { id: "stt-async-v5", name: "Soniox STT Async v5" },
      { id: "stt-async-v4", name: "Soniox STT Async v4" },
    ],
  },

  nvidia: {
    id: "nvidia",
    baseUrl: "https://integrate.api.nvidia.com/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "nvidia-asr",
    models: [
      { id: "nvidia/parakeet-ctc-1.1b-asr", name: "Parakeet CTC 1.1B" },
      { id: "openai/whisper-large-v3", name: "Whisper Large v3 (NVIDIA)" },
    ],
  },

  huggingface: {
    id: "huggingface",
    // HF retired api-inference.huggingface.co; ASR now routes through
    // router.huggingface.co with the hf-inference provider pinned in the path
    // (same convention as the image entry in imageRegistryData.ts).
    baseUrl: "https://router.huggingface.co/hf-inference/models",
    authType: "apikey",
    authHeader: "bearer",
    format: "huggingface-asr",
    models: [
      { id: "openai/whisper-large-v3-turbo", name: "Whisper Large v3 Turbo (HF)" },
      { id: "openai/whisper-large-v3", name: "Whisper Large v3 (HF)" },
    ],
  },

  qwen: {
    id: "qwen",
    baseUrl: "http://localhost:8000/v1/audio/transcriptions",
    authType: "none",
    authHeader: "none",
    format: "openai",
    models: [{ id: "qwen3-asr", name: "Qwen3 ASR" }],
  },

  kie: {
    id: "kie",
    baseUrl: "https://api.kie.ai",
    authType: "apikey",
    authHeader: "bearer",
    format: "kie-audio",
    models: [
      { id: "elevenlabs/speech-to-text", name: "ElevenLabs STT" },
      { id: "elevenlabs/audio-isolation", name: "ElevenLabs Audio Isolation" },
    ],
  },

  // Native ElevenLabs Scribe. The kie reseller keeps its own "elevenlabs/speech-to-text" id; the
  // scribe_* ids below do not collide with it, so both resolve (prefix match here, bare match on kie).
  elevenlabs: {
    id: "elevenlabs",
    alias: "el",
    baseUrl: "https://api.elevenlabs.io/v1/speech-to-text",
    authType: "apikey",
    authHeader: "xi-api-key",
    format: "elevenlabs-stt",
    yieldToBareIds: true,
    models: [
      { id: "scribe_v1", name: "ElevenLabs Scribe v1" },
      { id: "scribe_v2", name: "ElevenLabs Scribe v2" },
    ],
  },

  gladia: {
    id: "gladia",
    // POST https://api.gladia.io/v2/pre-recorded — async workflow: upload → submit → poll
    // Auth: x-gladia-key: <API_KEY> (custom header, not a standard Bearer/Token scheme)
    // One-time €50 signup credit, valid for one year. No card required.
    baseUrl: "https://api.gladia.io/v2/pre-recorded",
    authType: "apikey",
    authHeader: "x-gladia-key",
    async: true,
    format: "gladia",
    models: [
      { id: "solaria-1", name: "Solaria 1" },
      { id: "solaria-mini", name: "Solaria Mini" },
    ],
  },

  "rev-ai": {
    id: "rev-ai",
    baseUrl: "https://api.rev.ai/speechtotext/v1",
    authType: "apikey",
    authHeader: "bearer",
    async: true,
    format: "rev-ai",
    models: [
      { id: "machine", name: "Reverb ASR" },
      { id: "low_cost", name: "Low-Cost ASR" },
      { id: "fusion", name: "Fusion ASR" },
    ],
  },

  speechmatics: {
    id: "speechmatics",
    // POST https://asr.api.speechmatics.com/v2/jobs — async batch workflow:
    // submit multipart job (audio + JSON config) → poll → fetch transcript.
    // Auth: Authorization: Bearer <api-key>
    // One-time $100 signup credit. No card required.
    // Streaming (WebSocket real-time) mode is out of scope for v1 — batch only.
    baseUrl: "https://asr.api.speechmatics.com/v2/jobs",
    authType: "apikey",
    authHeader: "bearer",
    async: true,
    format: "speechmatics",
    models: [{ id: "enhanced", name: "Enhanced" }],
  },

  nanogpt: {
    id: "nanogpt",
    baseUrl: "https://nano-gpt.com/api/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    models: [
      { id: "whisper-1", name: "Whisper 1" },
      { id: "gpt-4o-transcription", name: "GPT-4o Transcription" },
    ],
  },
  nan: {
    id: "nan",
    baseUrl: "https://api.nan.builders/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    models: [{ id: "whisper", name: "Whisper" }],
  },
  evren: {
    id: "evren",
    baseUrl: "https://evren-llmapi.ssyz.org.tr/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    // Keep the established bare model ID routed to CheaperInference.
    models: [{ id: "qwen3-asr-1.7b", name: "Qwen3 ASR 1.7B", requireProviderPrefix: true }],
  },
  lunaroute: {
    id: "lunaroute",
    alias: "lr",
    baseUrl: "https://gw.lunaroute.com/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    models: [{ id: "whisper-large-v3", name: "Whisper Large v3" }],
  },
  syntx: {
    id: "syntx",
    alias: "stx",
    baseUrl: "https://api.syntx.ai/api/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "syntx-audio",
    models: toSyntxTranscriptionModels(),
  },
  // Append new providers: the audio/video bridges auto-pick the FIRST catalog
  // model with usable credentials (selectAudioBridgeModel).
  gemini: {
    id: "gemini",
    baseUrl:
      "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent",
    authType: "apikey",
    authHeader: "x-goog-api-key",
    format: "gemini-live",
    // Live models run over BidiGenerateContent, gemini-transcribe-1 over generateContent;
    // other Gemini models tagged audio-transcriptions keep having no adapter (#16929).
    modelScoped: true,
    models: [
      { id: "gemini-3.5-transcribe-live", name: "Gemini 3.5 Transcribe Live" },
      { id: "gemini-transcribe-1", name: "Gemini Transcribe 1" },
    ],
  },
  "minimax-cn": {
    id: "minimax-cn",
    baseUrl: "https://api.minimax.cn/v1/speech_to_text",
    authType: "apikey",
    authHeader: "bearer",
    format: "minimax-asr",
    modelScoped: true,
    models: [{ id: "asr-1.0", name: "MiniMax ASR 1.0 (China)" }],
  },
  codex: {
    id: "codex",
    baseUrl: "https://chatgpt.com/backend-api/transcribe",
    authType: "oauth",
    authHeader: "bearer",
    format: "codex-stt",
    modelScoped: true,
    autoSelect: false,
    models: [{ id: "transcribe", name: "Codex Transcribe (OAuth)" }],
  },
  cheaperinference: {
    id: "cheaperinference",
    baseUrl: "https://api.cheaperinference.com/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    // Transcription models advertised by the gateway; ids verified against GET /v1/models.
    models: [
      { id: "gemini-3.5-transcribe", name: "gemini-3.5-transcribe" },
      { id: "gemini-3.5-transcribe-live", name: "gemini-3.5-transcribe-live" },
      { id: "gpt-4o-mini-transcribe", name: "gpt-4o-mini-transcribe" },
      { id: "gpt-4o-transcribe", name: "gpt-4o-transcribe" },
      { id: "gpt-live-transcribe", name: "gpt-live-transcribe" },
      { id: "gpt-realtime-whisper", name: "gpt-realtime-whisper" },
      { id: "gpt-transcribe", name: "gpt-transcribe" },
      { id: "grok-stt", name: "grok-stt" },
      { id: "mai-transcribe-2", name: "mai-transcribe-2" },
      { id: "mai-transcribe-2-streaming", name: "mai-transcribe-2-streaming" },
      { id: "mai-transcribe-2.5", name: "mai-transcribe-2.5" },
      { id: "nemotron-3-diarization", name: "nemotron-3-diarization" },
      {
        id: "nemotron-3.5-asr-streaming-multilingual-0.6b",
        name: "nemotron-3.5-asr-streaming-multilingual-0.6b",
      },
      { id: "qwen3-asr-0.6b", name: "qwen3-asr-0.6b" },
      { id: "qwen3-asr-1.7b", name: "qwen3-asr-1.7b" },
      { id: "scribe-v2", name: "scribe-v2" },
      { id: "scribe-v2-realtime", name: "scribe-v2-realtime" },
      { id: "stt-3.7", name: "stt-3.7" },
      { id: "transcribe-1", name: "transcribe-1" },
      { id: "transcribe-2-pro", name: "transcribe-2-pro" },
      { id: "universal-2", name: "universal-2" },
      { id: "venice-parakeet-asr", name: "venice-parakeet-asr" },
      { id: "venice-whisper-1", name: "venice-whisper-1" },
      { id: "venice-whisper-large-v3", name: "venice-whisper-large-v3" },
      { id: "venice-xai-stt-v1", name: "venice-xai-stt-v1" },
      { id: "voxtral-mini-transcribe-3", name: "voxtral-mini-transcribe-3" },
      { id: "voxtral-small-transcribe-3", name: "voxtral-small-transcribe-3" },
      { id: "whisper-1", name: "whisper-1" },
      { id: "whisper-large-v3", name: "whisper-large-v3" },
      { id: "whisper-large-v3-turbo", name: "whisper-large-v3-turbo" },
    ],
  },
  speechflow: {
    id: "speechflow",
    baseUrl: "https://api.speechflow.io/asr/file/v1/create",
    authType: "apikey",
    // The key is stored as keyId:keySecret and goes out as two headers.
    authHeader: "speechflow",
    format: "speechflow-stt",
    async: true,
    // It does not detect the language, so an automatic pick could transcribe the wrong one.
    autoSelect: false,
    models: [{ id: "speechflow-asr", name: "SpeechFlow ASR" }],
  },
  lemonfox: {
    id: "lemonfox",
    baseUrl: "https://api.lemonfox.ai/v1/audio/transcriptions",
    authType: "apikey",
    authHeader: "bearer",
    format: "lemonfox-stt",
    models: [{ id: "whisper-large-v3", name: "Whisper large-v3" }],
  },
  voicegain: {
    id: "voicegain",
    baseUrl: "https://api.voicegain.ai/v1/asr/transcribe",
    authType: "apikey",
    authHeader: "bearer",
    format: "voicegain-stt",
    // Takes up to 60 seconds of audio, so it has to be chosen on purpose.
    autoSelect: false,
    models: [{ id: "VoiceGain-omega", name: "VoiceGain Omega" }],
  },
  "google-cloud-speech": {
    id: "google-cloud-speech",
    baseUrl: "https://speech.googleapis.com/v1/speech:recognize",
    authType: "apikey",
    authHeader: "x-goog-api-key",
    format: "google-cloud-stt",
    // What it takes, not what it returns: v1 does not read MP3.
    supportedFormats: ["wav", "flac", "ogg", "opus", "webm", "amr", "awb"],
    // Takes about one minute of audio and does not detect the language.
    autoSelect: false,
    models: [{ id: "cloud-speech-to-text-v1", name: "Cloud Speech-to-Text v1" }],
  },
};

/**
 * Providers that expose an OpenAI-Whisper-compatible /audio/translations
 * endpoint (translate-to-English). This is a narrower surface than
 * transcription: only Whisper-family models support it, and there is no
 * `language` input — output is always English regardless of source audio.
 */
export const AUDIO_TRANSLATION_PROVIDERS: Record<string, AudioProvider> = {
  openai: {
    id: "openai",
    baseUrl: "https://api.openai.com/v1/audio/translations",
    authType: "apikey",
    authHeader: "bearer",
    models: [{ id: "whisper-1", name: "Whisper 1" }],
  },

  groq: {
    id: "groq",
    baseUrl: "https://api.groq.com/openai/v1/audio/translations",
    authType: "apikey",
    authHeader: "bearer",
    models: [{ id: "whisper-large-v3", name: "Whisper Large v3" }],
  },
};

export const AUDIO_SPEECH_PROVIDERS: Record<string, AudioProvider> = {
  "azure-speech": {
    id: "azure-speech",
    baseUrl: "https://{region}.tts.speech.microsoft.com/cognitiveservices/v1",
    authType: "apikey",
    authHeader: "ocp-apim-subscription-key",
    format: "azure-speech-tts",
    defaultVoice: "en-US-AvaMultilingualNeural",
    models: [{ id: "neural", name: "Azure Neural Text to Speech" }],
  },
  "grok-cli": {
    id: "grok-cli",
    baseUrl: "https://api.x.ai/v1/tts",
    authType: "oauth",
    authHeader: "bearer",
    format: "grok-tts",
    models: [{ id: "grok-tts", name: "Grok Text to Speech (OAuth)" }],
  },
  google: {
    id: "google",
    credentialProviderId: "gemini",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/models",
    authType: "apikey",
    authHeader: "x-goog-api-key",
    format: "gemini-tts",
    models: [
      { id: "gemini-3.1-flash-tts-preview", name: "Gemini 3.1 Flash TTS" },
      { id: "gemini-2.5-flash-preview-tts", name: "Gemini 2.5 Flash TTS" },
      { id: "gemini-2.5-pro-preview-tts", name: "Gemini 2.5 Pro TTS" },
      { id: "gemini-3.8-flash-tts", name: "Gemini 3.8 Flash TTS" },
      { id: "gemini-3.8-flash-lite-tts", name: "Gemini 3.8 Flash-Lite TTS" },
    ],
  },
  vertex: {
    id: "vertex",
    baseUrl: "https://us-central1-aiplatform.googleapis.com/v1",
    authType: "apikey",
    authHeader: "bearer",
    format: "vertex-gemini-tts",
    models: [
      { id: "gemini-3.1-flash-tts-preview", name: "Gemini 3.1 Flash TTS (Vertex)" },
      { id: "gemini-2.5-flash-preview-tts", name: "Gemini 2.5 Flash TTS (Vertex)" },
      { id: "gemini-2.5-pro-preview-tts", name: "Gemini 2.5 Pro TTS (Vertex)" },
      { id: "gemini-3.8-flash-tts", name: "Gemini 3.8 Flash TTS (Vertex)" },
      { id: "gemini-3.8-flash-lite-tts", name: "Gemini 3.8 Flash-Lite TTS (Vertex)" },
    ],
  },

  openai: {
    id: "openai",
    baseUrl: "https://api.openai.com/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    models: [
      { id: "tts-1-hd", name: "TTS 1 HD" },
      { id: "tts-1", name: "TTS 1" },
      { id: "gpt-4o-mini-tts", name: "GPT-4o Mini TTS" },
    ],
  },

  hcnsec: {
    id: "hcnsec",
    baseUrl: "https://api.hcnsec.cn/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    supportedFormats: ["mp3"],
    defaultVoice: "cixingnansheng",
    models: [{ id: "stepaudio-2.5-tts", name: "StepAudio 2.5 TTS" }],
  },

  // FlexAI serves WAV only today (any other response_format is a 400), so the
  // speech path sends "wav" when the caller names no format. Kokoro takes its own
  // voices (af_heart, am_michael, ...) and the OpenAI aliases, so "alloy" works.
  flexai: {
    id: "flexai",
    baseUrl: "https://api.flex.ai/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    supportedFormats: ["wav"],
    models: [{ id: "Kokoro-82M", name: "Kokoro 82M" }],
  },

  // Mistral is deliberately absent. Its /v1/audio/speech takes `voice_id` and answers
  // JSON `{ "audio_data": "<base64>" }`, while the default path below sends `voice` and
  // streams the body back as audio. Listing it needs a dedicated format handler.

  hyperbolic: {
    id: "hyperbolic",
    baseUrl: "https://api.hyperbolic.xyz/v1/audio/generation",
    authType: "apikey",
    authHeader: "bearer",
    format: "hyperbolic",
    models: [{ id: "melo-tts", name: "Melo TTS" }],
  },

  deepgram: {
    id: "deepgram",
    baseUrl: "https://api.deepgram.com/v1/speak",
    authType: "apikey",
    authHeader: "token",
    format: "deepgram",
    models: [
      { id: "aura-asteria-en", name: "Aura Asteria (EN)" },
      { id: "aura-luna-en", name: "Aura Luna (EN)" },
      { id: "aura-stella-en", name: "Aura Stella (EN)" },
    ],
  },

  nvidia: {
    id: "nvidia",
    baseUrl: "https://integrate.api.nvidia.com/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    format: "nvidia-tts",
    models: [
      { id: "nvidia/fastpitch", name: "FastPitch" },
      { id: "nvidia/tacotron2", name: "Tacotron2" },
    ],
  },

  soniox: {
    id: "soniox",
    baseUrl: "https://tts-rt.soniox.com/tts",
    authType: "apikey",
    authHeader: "bearer",
    format: "soniox-tts",
    // tts-rt-v1 is deprecated upstream (2026-08-31) and now served by tts-rt-v2;
    // kept so existing clients that pin v1 still resolve.
    models: [
      { id: "tts-rt-v2", name: "Soniox TTS RT v2" },
      { id: "tts-rt-v1", name: "Soniox TTS RT v1" },
    ],
  },

  elevenlabs: {
    id: "elevenlabs",
    baseUrl: "https://api.elevenlabs.io/v1/text-to-speech",
    authType: "apikey",
    authHeader: "xi-api-key",
    format: "elevenlabs",
    models: [
      { id: "eleven_multilingual_v2", name: "Eleven Multilingual v2" },
      { id: "eleven_turbo_v2_5", name: "Eleven Turbo v2.5" },
    ],
  },

  huggingface: {
    id: "huggingface",
    // HF retired api-inference.huggingface.co; TTS now routes through
    // router.huggingface.co with the hf-inference provider pinned in the path
    // (same convention as the image entry in imageRegistryData.ts). hf-inference serves no
    // TTS model, so the models listed below go to the deepinfra route on the same router
    // (see handleHuggingFaceTtsSpeech); only a custom model id uses the hf-inference path.
    baseUrl: "https://router.huggingface.co/hf-inference/models",
    authType: "apikey",
    authHeader: "bearer",
    format: "huggingface-tts",
    models: [
      { id: "canopylabs/orpheus-3b-0.1-ft", name: "Orpheus 3B" },
      { id: "ResembleAI/chatterbox", name: "Chatterbox" },
      { id: "hexgrad/Kokoro-82M", name: "Kokoro TTS" },
    ],
  },

  coqui: {
    id: "coqui",
    baseUrl: "http://localhost:5002/api/tts",
    authType: "none",
    authHeader: "none",
    format: "coqui",
    models: [{ id: "tts_models/en/ljspeech/tacotron2-DDC", name: "Tacotron2 DDC (LJSpeech)" }],
  },

  tortoise: {
    id: "tortoise",
    baseUrl: "http://localhost:5000/api/tts",
    authType: "none",
    authHeader: "none",
    format: "tortoise",
    models: [{ id: "tortoise-v2", name: "Tortoise v2" }],
  },

  // Ollama 0.40.9+ speech (docs.ollama.com/capabilities/speech): OpenAI-compatible
  // /v1/audio/speech, keyless on the default host. Only wav and pcm, and only the default
  // voice unless /api/show lists more, so the handler sends a minimal body (no speed).
  "ollama-local": {
    id: "ollama-local",
    baseUrl: "http://localhost:11434/v1/audio/speech",
    authType: "none",
    authHeader: "none",
    format: "ollama-tts",
    defaultVoice: "default",
    supportedFormats: ["wav", "pcm"],
    models: [{ id: "phonon", name: "Phonon" }],
  },

  qwen: {
    id: "qwen",
    baseUrl: "http://localhost:8000/v1/audio/speech",
    authType: "none",
    authHeader: "none",
    format: "openai",
    models: [{ id: "qwen3-tts", name: "Qwen3 TTS" }],
  },

  // Qwen Cloud Token Plan — DashScope SpeechSynthesizer (JSON → inline base64 or an
  // expiring audio URL). The host follows the connection's region (Singapore/Beijing).
  "qwen-cloud-token-plan": {
    id: "qwen-cloud-token-plan",
    alias: "qct",
    baseUrl:
      "https://token-plan.ap-southeast-1.maas.aliyuncs.com/api/v1/services/audio/tts/SpeechSynthesizer",
    authType: "apikey",
    authHeader: "bearer",
    format: "dashscope-tts",
    supportedFormats: ["mp3"],
    models: [{ id: "qwen-audio-3.0-tts-plus", name: "Qwen Audio 3.0 TTS Plus" }],
  },

  // ── Cloud TTS Providers (#248) ────────────────────────────────────────────

  inworld: {
    id: "inworld",
    // POST https://api.inworld.ai/tts/v1/voice
    // Auth: Authorization: Basic <api-key>
    // Response: JSON { audioContent: "<base64>", contentType, sampleRateHertz }
    baseUrl: "https://api.inworld.ai/tts/v1/voice",
    authType: "apikey",
    authHeader: "basic",
    format: "inworld",
    supportedFormats: ["mp3", "wav", "opus", "pcm"],
    models: [
      { id: "inworld-tts-2", name: "Inworld TTS 2" },
      { id: "inworld-tts-1.5-mini", name: "Inworld TTS 1.5 Mini" },
    ],
  },

  cartesia: {
    id: "cartesia",
    // POST https://api.cartesia.ai/tts/bytes
    // Auth: X-API-Key header, Cartesia-Version: 2024-06-10
    // Response: binary audio bytes
    baseUrl: "https://api.cartesia.ai/tts/bytes",
    authType: "apikey",
    authHeader: "x-api-key",
    format: "cartesia",
    models: [
      { id: "sonic-3", name: "Sonic 3" },
      { id: "sonic-2", name: "Sonic 2" },
    ],
  },

  fishaudio: {
    id: "fishaudio",
    // POST https://api.fish.audio/v1/tts
    // Auth: Authorization: Bearer <api-key>, model as an HTTP header
    // Response: binary audio bytes
    baseUrl: "https://api.fish.audio/v1/tts",
    authType: "apikey",
    authHeader: "bearer",
    format: "fishaudio",
    models: [
      { id: "s2.1-pro-free", name: "Fish Speech S2.1 Pro Free" },
      { id: "s2.1-pro", name: "Fish Speech S2.1 Pro" },
      { id: "s2-pro", name: "Fish Speech S2 Pro" },
      { id: "s1", name: "Fish Speech S1" },
      // Legacy ids kept for existing clients even though Fish no longer lists them
      // in the current public model enum.
      { id: "speech-1.6", name: "Fish Speech 1.6 (legacy)" },
      { id: "speech-1.5", name: "Fish Speech 1.5 (legacy)" },
    ],
  },

  kie: {
    id: "kie",
    baseUrl: "https://api.kie.ai",
    authType: "apikey",
    authHeader: "bearer",
    format: "kie-audio",
    models: [
      { id: "elevenlabs/text-to-speech-multilingual-v2", name: "ElevenLabs TTS v2" },
      { id: "elevenlabs/text-to-speech-turbo-2-5", name: "ElevenLabs TTS Turbo 2.5" },
      { id: "elevenlabs/text-to-dialogue-v3", name: "ElevenLabs Text to Dialogue v3" },
      { id: "elevenlabs/sound-effect-v2", name: "ElevenLabs Sound Effect v2" },
    ],
  },

  "aws-polly": {
    id: "aws-polly",
    // POST https://polly.{region}.amazonaws.com/v1/speech
    // Auth: AWS SigV4. The provider apiKey stores Secret Access Key; PSD stores accessKeyId/region.
    baseUrl: "https://polly.us-east-1.amazonaws.com",
    authType: "apikey",
    authHeader: "aws-sigv4",
    format: "aws-polly",
    models: [
      { id: "standard", name: "Polly Standard" },
      { id: "neural", name: "Polly Neural" },
      { id: "long-form", name: "Polly Long-Form" },
      { id: "generative", name: "Polly Generative" },
    ],
  },
  pollinations: {
    id: "pollinations",
    baseUrl: "https://gen.pollinations.ai/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    models: [{ id: "default", name: "Pollinations TTS (Free)" }],
  },

  minimax: {
    id: "minimax",
    baseUrl: "https://api.minimax.io/v1/t2a_v2",
    authType: "apikey",
    authHeader: "bearer",
    format: "minimax-tts",
    models: [{ id: "speech-2.8-hd", name: "Speech 2.8 HD" }],
  },
  "minimax-cn": {
    id: "minimax-cn",
    baseUrl: "https://api.minimaxi.com/v1/t2a_v2",
    authType: "apikey",
    authHeader: "bearer",
    format: "minimax-tts",
    models: [
      { id: "speech-2.8-turbo", name: "Speech 2.8 Turbo" },
      { id: "speech-2.8-hd", name: "Speech 2.8 HD" },
    ],
  },

  // deAPI maps the OpenAI stock voices (alloy, nova, ...) onto each model's own
  // voices, so the default "alloy" works on every model; native ids (af_bella,
  // Vivian, ...) are accepted too. mp3 only. VoiceDesign needs `instructions`.
  deapi: {
    id: "deapi",
    baseUrl: "https://oai.deapi.ai/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    supportedFormats: ["mp3"],
    models: [
      { id: "Kokoro", name: "Kokoro (deAPI)" },
      { id: "Chatterbox", name: "Chatterbox (deAPI)" },
      { id: "Qwen3_TTS_12Hz_1_7B_CustomVoice", name: "Qwen3 TTS 1.7B (deAPI)" },
      { id: "Qwen3_TTS_12Hz_1_7B_VoiceDesign", name: "Qwen3 TTS Voice Design (deAPI)" },
    ],
  },

  together: {
    id: "together",
    baseUrl: "https://api.together.xyz/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    models: [
      { id: "cartesia/sonic-2", name: "Cartesia Sonic 2" },
      { id: "hexgrad/Kokoro-82M", name: "Kokoro 82M" },
      { id: "canopylabs/orpheus-3b-0.1-ft", name: "Orpheus 3B" },
    ],
  },

  // Vercel AI Gateway speaks speech on its own protocol, not OpenAI's
  // (POST /v4/ai/speech-model, model in the `ai-model-id` header, base64 JSON
  // reply); executors/vercelGatewayTts.ts translates it. Speech reuses the
  // provider's existing API key connections. Any gateway speech model passes
  // through as vercel-ai-gateway/<creator>/<model> (or vag/…); the list is the
  // current generation of the gateway catalog's speech models (GET /v1/models,
  // type "speech", without music and sound effects).
  "vercel-ai-gateway": {
    id: "vercel-ai-gateway",
    baseUrl: "https://ai-gateway.vercel.sh/v4/ai/speech-model",
    authType: "apikey",
    authHeader: "bearer",
    format: "vercel-ai-gateway-speech",
    requireProviderPrefix: true,
    supportedFormats: ["mp3", "wav", "opus", "aac", "flac", "pcm"],
    models: [
      { id: "spacexai/grok-tts", name: "Grok TTS" },
      { id: "openai/tts-1", name: "TTS-1" },
      { id: "openai/tts-1-hd", name: "TTS-1 HD" },
      { id: "google/gemini-3.8-flash-tts", name: "Gemini 3.8 Flash TTS" },
      { id: "google/gemini-3.8-flash-lite-tts", name: "Gemini 3.8 Flash-Lite TTS" },
      { id: "elevenlabs/eleven-v4", name: "Eleven v4" },
      { id: "elevenlabs/eleven-v4-turbo", name: "Eleven v4 Turbo" },
      { id: "elevenlabs/eleven-v3", name: "Eleven v3" },
      { id: "elevenlabs/eleven-multilingual-v2", name: "Eleven Multilingual v2" },
      { id: "elevenlabs/eleven-flash-v2.5", name: "Eleven Flash v2.5" },
      { id: "fish-audio/s2.1-pro", name: "Fish Audio S2.1 Pro" },
      { id: "microsoft/mai-voice-2.1", name: "MAI-Voice-2.1" },
      { id: "microsoft/mai-voice-2.1-flash", name: "MAI-Voice-2.1-Flash" },
      { id: "mistral/voxtral-mini-tts-3", name: "Voxtral TTS 3" },
    ],
  },

  gtts: {
    id: "gtts",
    // Google Translate TTS — reverse-engineered, no API key required.
    // POST batchexecute RPC (unlike the deprecated GET /translate_tts) —
    // handled by open-sse/executors/gtts.ts, dispatched via the "gtts" format.
    // No official SLA; per-IP rate-limited by Google without notice.
    baseUrl: "https://translate.google.com/_/TranslateWebserverUi/data/batchexecute",
    authType: "none",
    authHeader: "none",
    format: "gtts",
    supportedFormats: ["mp3"],
    models: [{ id: "default", name: "Google Translate TTS (Free)" }],
  },

  "xiaomi-mimo": {
    id: "xiaomi-mimo",
    baseUrl: "https://api.xiaomimimo.com/v1/chat/completions",
    authType: "apikey",
    authHeader: "bearer",
    format: "xiaomi-mimo-tts",
    supportedFormats: ["mp3", "wav"],
    models: [
      { id: "mimo-v2.5-tts", name: "MiMo V2.5 TTS" },
      { id: "mimo-v2.5-tts-voicedesign", name: "MiMo V2.5 Voice Design" },
      { id: "mimo-v2.5-tts-voiceclone", name: "MiMo V2.5 Voice Clone" },
    ],
  },

  nanogpt: {
    id: "nanogpt",
    baseUrl: "https://nano-gpt.com/api/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    models: [
      { id: "tts-1-hd", name: "TTS 1 HD" },
      { id: "tts-1", name: "TTS 1" },
    ],
  },

  evren: {
    id: "evren",
    baseUrl: "https://evren-llmapi.ssyz.org.tr/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    defaultVoice: "deniz",
    models: [{ id: "voxcpm2", name: "VoxCPM2" }],
  },

  // Kokoro has no OpenAI stock voices, so a request without `voice` must not fall
  // back to "alloy" — defaultVoice supplies a Kokoro voice id instead.
  nan: {
    id: "nan",
    baseUrl: "https://api.nan.builders/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    defaultVoice: "af_heart",
    models: [{ id: "kokoro", name: "Kokoro" }],
  },

  // UC (uncensored.com) voice synthesis over its dedicated TTS WebSocket. Auth is
  // a Clerk session JWT minted per-connect from the durable connection cred; the
  // `format: "uc-tts"` branch in audioSpeech.ts drives the socket. The baseUrl is
  // a synthetic marker (the real transport is wss://tts-stream.chatuncensored.ai)
  // and is never fetched.
  uc: {
    id: "uc",
    baseUrl: "wss://tts-stream.chatuncensored.ai",
    authType: "web-cookie",
    authHeader: "none",
    format: "uc-tts",
    models: [{ id: "jade", name: "UC Voice (Jade)" }],
  },
  syntx: {
    id: "syntx",
    alias: "stx",
    baseUrl: "https://api.syntx.ai/api/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    format: "syntx-audio",
    models: toSyntxSpeechModels(),
  },
  cheaperinference: {
    id: "cheaperinference",
    baseUrl: "https://api.cheaperinference.com/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    format: "openai",
    // Speech models advertised by the gateway; ids verified against GET /v1/models.
    models: [
      { id: "assemblyai-tts-1", name: "assemblyai-tts-1" },
      { id: "drama-3", name: "drama-3" },
      { id: "eleven-flash-v2", name: "eleven-flash-v2" },
      { id: "eleven-flash-v2.5", name: "eleven-flash-v2.5" },
      { id: "eleven-multilingual-v2", name: "eleven-multilingual-v2" },
      { id: "eleven-v3", name: "eleven-v3" },
      { id: "eleven-v3-conversational", name: "eleven-v3-conversational" },
      { id: "eleven-v4", name: "eleven-v4" },
      { id: "eleven-v4-turbo", name: "eleven-v4-turbo" },
      { id: "gemini-3.8-flash-lite-tts", name: "gemini-3.8-flash-lite-tts" },
      { id: "gemini-3.8-flash-tts", name: "gemini-3.8-flash-tts" },
      { id: "grok-tts", name: "grok-tts" },
      { id: "mai-voice-2", name: "mai-voice-2" },
      { id: "mai-voice-2-flash", name: "mai-voice-2-flash" },
      { id: "mai-voice-2.1", name: "mai-voice-2.1" },
      { id: "mai-voice-2.1-flash", name: "mai-voice-2.1-flash" },
      { id: "music-v2", name: "music-v2" },
      { id: "music-v2.5", name: "music-v2.5" },
      { id: "s1", name: "s1" },
      { id: "s2-pro", name: "s2-pro" },
      { id: "s2.1-pro", name: "s2.1-pro" },
      { id: "s3-pro", name: "s3-pro" },
      { id: "s3-pro-free", name: "s3-pro-free" },
      { id: "sound-effects-v2", name: "sound-effects-v2" },
      { id: "tts-1", name: "tts-1" },
      { id: "tts-1-hd", name: "tts-1-hd" },
      { id: "tts-chatterbox-hd", name: "tts-chatterbox-hd" },
      { id: "tts-gemini-3-1-flash", name: "tts-gemini-3-1-flash" },
      { id: "tts-inworld-1-5-max", name: "tts-inworld-1-5-max" },
      { id: "tts-minimax-speech-02-hd", name: "tts-minimax-speech-02-hd" },
      { id: "tts-orpheus", name: "tts-orpheus" },
      { id: "tts-qwen3-0-6b", name: "tts-qwen3-0-6b" },
      { id: "tts-qwen3-1-7b", name: "tts-qwen3-1-7b" },
      { id: "venice-tts-1", name: "venice-tts-1" },
      { id: "voxtral-mini-tts-3", name: "voxtral-mini-tts-3" },
    ],
  },
  speechify: {
    id: "speechify",
    baseUrl: "https://api.speechify.ai/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    format: "speechify-tts",
    supportedFormats: ["mp3", "wav", "ogg", "aac", "pcm"],
    defaultVoice: "harper_32",
    models: [
      { id: "simba-3.0", name: "Simba 3.0" },
      { id: "simba-3.5", name: "Simba 3.5" },
      { id: "simba-3.2", name: "Simba 3.2 (English)" },
    ],
  },
  lemonfox: {
    id: "lemonfox",
    baseUrl: "https://api.lemonfox.ai/v1/audio/speech",
    authType: "apikey",
    authHeader: "bearer",
    format: "lemonfox-tts",
    supportedFormats: ["mp3", "opus", "aac", "flac", "pcm", "ogg", "wav"],
    defaultVoice: "heart",
    models: [{ id: "lemonfox-tts", name: "Lemonfox TTS" }],
  },
  "unreal-speech": {
    id: "unreal-speech",
    baseUrl: "https://api.v8.unrealspeech.com/stream",
    authType: "apikey",
    authHeader: "bearer",
    format: "unreal-speech-tts",
    supportedFormats: ["mp3", "pcm", "mulaw"],
    defaultVoice: "Sierra",
    models: [{ id: "unreal-speech-v8", name: "Unreal Speech V8" }],
  },
  rime: {
    id: "rime",
    // Each model has its own host; this is Coda's.
    baseUrl: "https://coda.api.rime.ai/",
    authType: "apikey",
    authHeader: "bearer",
    format: "rime-tts",
    supportedFormats: ["mp3", "wav", "opus", "ogg", "webm", "pcm", "mulaw"],
    defaultVoice: "astra",
    models: [
      { id: "coda", name: "Coda" },
      { id: "mist-v3", name: "Mist v3" },
    ],
  },
  typecast: {
    id: "typecast",
    baseUrl: "https://api.typecast.ai/v1/text-to-speech",
    authType: "apikey",
    authHeader: "x-api-key",
    format: "typecast-tts",
    supportedFormats: ["mp3", "wav"],
    defaultVoice: "tc_60e5426de8b95f1d3000d7b5",
    models: [
      { id: "ssfm-v31", name: "SSFM v3.1" },
      { id: "ssfm-v30", name: "SSFM v3.0" },
      { id: "ssfm-v21", name: "SSFM v2.1" },
    ],
  },
  "camb-ai": {
    id: "camb-ai",
    baseUrl: "https://client.camb.ai/apis/tts-stream",
    authType: "apikey",
    authHeader: "x-api-key",
    format: "camb-ai-tts",
    supportedFormats: ["mp3", "wav", "flac", "aac", "pcm"],
    defaultVoice: "147320",
    models: [
      { id: "mars-x-instruct", name: "MARS X Instruct" },
      { id: "mars-8.1-flash", name: "MARS 8.1 Flash" },
      { id: "mars-8.1-pro", name: "MARS 8.1 Pro" },
    ],
  },
  "smallest-ai": {
    id: "smallest-ai",
    baseUrl: "https://api.smallest.ai/waves/v1/tts",
    authType: "apikey",
    authHeader: "bearer",
    format: "smallest-ai-tts",
    supportedFormats: ["mp3", "wav", "pcm", "ulaw", "alaw"],
    defaultVoice: "meher",
    models: [{ id: "lightning_v3.1_pro", name: "Lightning V3.1 Pro" }],
  },
  "google-cloud-tts": {
    id: "google-cloud-tts",
    baseUrl: "https://texttospeech.googleapis.com/v1/text:synthesize",
    authType: "apikey",
    authHeader: "x-goog-api-key",
    format: "google-cloud-tts",
    supportedFormats: ["mp3", "opus", "wav", "pcm"],
    // The voice picks the model, and WaveNet has the largest free quota.
    defaultVoice: "en-US-Wavenet-D",
    models: [{ id: "cloud-text-to-speech", name: "Cloud Text-to-Speech" }],
  },
  "tts-ai": {
    id: "tts-ai",
    baseUrl: "https://api.tts.ai/v1/tts/",
    authType: "apikey",
    authHeader: "bearer",
    format: "tts-ai-tts",
    supportedFormats: ["mp3", "wav", "flac", "ogg"],
    // A Kokoro voice. The other models have voices of their own.
    defaultVoice: "af_bella",
    models: [
      { id: "kokoro", name: "Kokoro" },
      { id: "piper", name: "Piper" },
      { id: "vits", name: "VITS" },
      { id: "melotts", name: "MeloTTS" },
    ],
  },
};

/**
 * Get transcription provider config by ID
 */
export function getTranscriptionProvider(providerId: string): AudioProvider | null {
  return AUDIO_TRANSCRIPTION_PROVIDERS[providerId] || null;
}

/**
 * Get translation provider config by ID
 */
export function getTranslationProvider(providerId: string): AudioProvider | null {
  return AUDIO_TRANSLATION_PROVIDERS[providerId] || null;
}

/**
 * Get speech provider config by ID
 */
export function getSpeechProvider(providerId: string): AudioProvider | null {
  return AUDIO_SPEECH_PROVIDERS[providerId] || null;
}

export function getSpeechProviderForConnection(providerId: string): AudioProvider | undefined {
  return Object.values(AUDIO_SPEECH_PROVIDERS).find(
    (provider) => (provider.credentialProviderId ?? provider.id) === providerId
  );
}

export interface ProviderNodeRow {
  /** provider_node row id — the key its connections (and credentials) are stored under. */
  id?: string;
  prefix: string;
  name: string;
  baseUrl: string;
  apiType?: string;
}

/**
 * Hosts reachable only from the operator's machine/Docker network.
 * Re-exported from the shared module so the audio, rerank, and local-health-check paths
 * agree on one definition (the shared version additionally rejects `user@host` URLs).
 */
export { isLoopbackNodeHost };

/**
 * Build a dynamic AudioProvider from a provider_node DB entry.
 *
 * Loopback nodes keep `authType: "none"` — a local Ollama/LM Studio has no key and
 * must not be blocked on a missing credential. Every other node — a remote node the
 * operator opted into, or a hostname listed in `OMNIROUTE_LOCAL_PROVIDER_NODE_HOSTS`
 * (#14635) — must present the credential stored on its connection, so it is built as an
 * api-key provider keyed by the node id (`credentialProviderId`) rather than by the
 * caller-facing prefix.
 */
export function buildDynamicAudioProvider(node: ProviderNodeRow, audioPath: string): AudioProvider {
  if (!node.prefix || !node.baseUrl) {
    throw new Error(`Invalid provider_node: missing prefix or baseUrl`);
  }
  const baseUrl = node.baseUrl.replace(/\/+$/, "");
  // Auth follows the built-in loopback class only (see above).
  const isLocal = isLoopbackNodeHost(node.baseUrl);
  return {
    id: node.prefix,
    ...(node.id ? { credentialProviderId: node.id } : {}),
    baseUrl: `${baseUrl}${audioPath}`,
    authType: isLocal ? "none" : "apikey",
    authHeader: isLocal ? "none" : "bearer",
    models: [],
  };
}

/** True unless `config` yields `modelStr` to another provider that lists it verbatim. */
function claimsPrefixedModel(
  registry: Record<string, AudioProvider>,
  config: AudioProvider,
  modelStr: string
): boolean {
  if (!config.yieldToBareIds) return true;
  return !Object.values(registry).some(
    (other) => other !== config && other.models.some((m) => m.id === modelStr)
  );
}

/** Phase 1 and 1.5: match `<providerId>/` or the short `<alias>/` prefix in the hardcoded registry. */
function matchPrefixedProvider(
  modelStr: string,
  registry: Record<string, AudioProvider>,
  prefixOf: (providerId: string) => string | null
): { provider: string; model: string } | null {
  for (const [providerId, config] of Object.entries(registry)) {
    const prefix = prefixOf(providerId);
    if (!prefix || !modelStr.startsWith(prefix + "/")) continue;
    if (claimsPrefixedModel(registry, config, modelStr)) {
      return { provider: providerId, model: modelStr.slice(prefix.length + 1) };
    }
  }
  return null;
}

function parseAudioModel(
  modelStr: string | null,
  registry: Record<string, AudioProvider>,
  dynamicProviders?: AudioProvider[]
): { provider: string | null; model: string | null } {
  if (!modelStr || hasUnsafeModelIdSyntax(modelStr)) return { provider: null, model: null };

  // Phase 1: prefix match in hardcoded registry
  const byId = matchPrefixedProvider(modelStr, registry, (providerId) => providerId);
  if (byId) return byId;

  // Phase 1.5: prefix match against the short provider alias the catalog itself
  // advertises (e.g. "el/eleven_multilingual_v2" for elevenlabs) when it differs
  // from the canonical registry key already tried in Phase 1.
  const byAlias = matchPrefixedProvider(modelStr, registry, (providerId) => {
    const alias = getProviderAlias(providerId);
    return alias && alias !== providerId ? alias : null;
  });
  if (byAlias) return byAlias;

  // Phase 2: bare model lookup in hardcoded registry
  for (const [providerId, config] of Object.entries(registry)) {
    if (config.requireProviderPrefix) continue;
    if (config.models.some((m) => m.id === modelStr && !m.requireProviderPrefix)) {
      return { provider: providerId, model: modelStr };
    }
  }

  // Phase 3: prefix match in dynamic providers (provider_nodes)
  if (dynamicProviders) {
    for (const dp of dynamicProviders) {
      if (modelStr.startsWith(dp.id + "/")) {
        return { provider: dp.id, model: modelStr.slice(dp.id.length + 1) };
      }
    }
  }

  return { provider: null, model: modelStr };
}

export function parseTranscriptionModel(
  modelStr: string | null,
  dynamicProviders?: AudioProvider[]
) {
  return parseAudioModel(modelStr, AUDIO_TRANSCRIPTION_PROVIDERS, dynamicProviders);
}

export function parseSpeechModel(modelStr: string | null, dynamicProviders?: AudioProvider[]) {
  return parseAudioModel(modelStr, AUDIO_SPEECH_PROVIDERS, dynamicProviders);
}

export function parseTranslationModel(modelStr: string | null, dynamicProviders?: AudioProvider[]) {
  return parseAudioModel(modelStr, AUDIO_TRANSLATION_PROVIDERS, dynamicProviders);
}

export interface AudioProviderMatch {
  provider: string;
  model: string;
  config: AudioProvider;
}

/**
 * Candidate model ids to try when the prefix-matched provider has no credentials.
 * Includes the raw request string (a gateway may list `deepgram/nova-3` as its
 * own model id) plus the parsed native id and `provider/model`.
 */
export function audioModelAliasCandidates(
  originalModel: string,
  failedProvider: string,
  resolvedModel: string | null
): string[] {
  const candidates = [originalModel];
  if (resolvedModel) {
    candidates.push(resolvedModel);
    candidates.push(`${failedProvider}/${resolvedModel}`);
  }
  return [...new Set(candidates.filter(Boolean))];
}

/**
 * Find the other registry providers that list one of the candidate model ids.
 * Used when `deepgram/nova-3` prefix-matches native Deepgram but only a
 * gateway such as OpenRouter has credentials for that model id.
 */
export function findAlternateAudioProviders(
  registry: Record<string, AudioProvider>,
  failedProvider: string,
  candidates: string[]
): AudioProviderMatch[] {
  const matches: AudioProviderMatch[] = [];
  for (const candidate of new Set(candidates.filter(Boolean))) {
    for (const [providerId, config] of Object.entries(registry)) {
      if (providerId === failedProvider) continue;
      if (config.models.some((m) => m.id === candidate)) {
        matches.push({ provider: providerId, model: candidate, config });
      }
    }
  }
  return matches;
}

/** Qualified catalog ids (`gateway/model`) that list the same nested model. */
export function listAlternateAudioModelIds(
  registry: Record<string, AudioProvider>,
  failedProvider: string,
  candidates: string[]
): string[] {
  const ids: string[] = [];
  const seen = new Set<string>();
  for (const candidate of candidates) {
    if (!candidate) continue;
    for (const [providerId, config] of Object.entries(registry)) {
      if (providerId === failedProvider) continue;
      if (!config.models.some((m) => m.id === candidate)) continue;
      const id = `${providerId}/${candidate}`;
      if (seen.has(id)) continue;
      seen.add(id);
      ids.push(id);
    }
  }
  return ids;
}

export function missingAudioProviderCredentialsMessage(
  provider: string,
  alternateIds: string[] = []
): string {
  const base = `No credentials for provider: ${provider}`;
  if (alternateIds.length === 0) return base;
  return `${base}. The catalog also lists this model as ${alternateIds.join(", ")}`;
}

interface AudioCatalogModel {
  id: string;
  name: string;
  provider: string;
  subtype: "transcription" | "speech";
  credentialProviderId?: string;
  custom?: true;
}

function getRegisteredSpeechModels(config: AudioProvider, stored: unknown): AudioCatalogModel[] {
  if (config.modelScoped || !Array.isArray(stored)) return [];
  const prefix = `${config.id}/`;
  const builtInIds = new Set(
    config.models.map(({ id }) => (id.startsWith(prefix) ? id : prefix + id))
  );
  return stored.filter(isCustomSpeechModel).flatMap((model) => {
    const id = prefix + model.id;
    if (builtInIds.has(id) || hasUnsafeModelIdSyntax(id)) return [];
    return [
      {
        id,
        name: typeof model.name === "string" ? model.name : model.id,
        provider: config.id,
        subtype: "speech",
        credentialProviderId: config.credentialProviderId,
        custom: true,
      },
    ];
  });
}

/**
 * Get all audio models as a flat list
 */
export function getAllAudioModels(customModelsByProvider: Record<string, unknown> = {}) {
  const models: AudioCatalogModel[] = [];

  for (const [providerId, config] of Object.entries(AUDIO_TRANSCRIPTION_PROVIDERS)) {
    for (const model of config.models) {
      models.push({
        id: model.id.startsWith(`${providerId}/`) ? model.id : `${providerId}/${model.id}`,
        name: model.name,
        provider: providerId,
        subtype: "transcription",
      });
    }
  }

  for (const [providerId, config] of Object.entries(AUDIO_SPEECH_PROVIDERS)) {
    const credentialProviderId = config.credentialProviderId ?? providerId;
    for (const model of config.models) {
      models.push({
        id: model.id.startsWith(`${providerId}/`) ? model.id : `${providerId}/${model.id}`,
        name: model.name,
        provider: providerId,
        subtype: "speech",
        ...(config.credentialProviderId ? { credentialProviderId } : {}),
      });
    }

    models.push(...getRegisteredSpeechModels(config, customModelsByProvider[credentialProviderId]));
  }

  return models;
}
