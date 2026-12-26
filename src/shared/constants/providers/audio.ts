/**
 * Provider catalog data — extracted from providers.ts (god-file decomposition).
 * Re-exported by the providers.ts barrel.
 */
export type AudioFreeQuotaUnit = "characters" | "credits" | "minutes" | "hours" | "usd";

export interface AudioFreeQuota {
  amount: number;
  unit: AudioFreeQuotaUnit;
  period: "month" | "once";
  checkedAt: string;
}

export const AUDIO_ONLY_PROVIDERS = {
  "azure-speech": {
    id: "azure-speech",
    serviceKinds: [],
    alias: "azspeech",
    name: "Azure AI Speech",
    icon: "record_voice_over",
    color: "#0078D4",
    textIcon: "AZ",
    website: "https://azure.microsoft.com/products/ai-services/ai-speech",
    authHint:
      "Use an Azure Speech resource key and configure its region (for example westeurope). You can optionally set the resource endpoint as a custom Base URL.",
  },
  deepgram: {
    id: "deepgram",
    serviceKinds: [],
    alias: "dg",
    name: "Deepgram",
    icon: "mic",
    color: "#E042FF",
    textIcon: "DG",
    website: "https://deepgram.com",
    hasFree: true,
    freeQuota: {
      amount: 200,
      unit: "usd",
      period: "once",
      checkedAt: "2026-12-07",
    } satisfies AudioFreeQuota,
    freeNote: "$200 signup credit, no card required.",
  },
  assemblyai: {
    id: "assemblyai",
    serviceKinds: [],
    alias: "aai",
    name: "AssemblyAI",
    icon: "record_voice_over",
    color: "#0062FF",
    textIcon: "AA",
    website: "https://assemblyai.com",
    hasFree: true,
    freeQuota: {
      amount: 50,
      unit: "usd",
      period: "once",
      checkedAt: "2026-12-07",
    } satisfies AudioFreeQuota,
    freeNote: "$50 signup credit for audio, no card required.",
  },
  soniox: {
    id: "soniox",
    serviceKinds: [],
    alias: "sx",
    name: "Soniox",
    icon: "mic",
    color: "#5B5BD6",
    textIcon: "SX",
    website: "https://soniox.com",
    hasFree: false,
    freeNote: "Free API credits ended for new signups on 2025-10-27.",
  },
  elevenlabs: {
    id: "elevenlabs",
    serviceKinds: [],
    alias: "el",
    name: "ElevenLabs",
    icon: "record_voice_over",
    color: "#6C47FF",
    textIcon: "EL",
    website: "https://elevenlabs.io",
    hasFree: true,
    freeQuota: {
      amount: 10_000,
      unit: "credits",
      period: "month",
      checkedAt: "2026-12-07",
    } satisfies AudioFreeQuota,
    freeNote: "The Free plan includes 10,000 credits per month for non-commercial use.",
  },
  cartesia: {
    id: "cartesia",
    serviceKinds: [],
    alias: "cartesia",
    name: "Cartesia",
    icon: "spatial_audio",
    color: "#FF4F8B",
    textIcon: "CA",
    website: "https://cartesia.ai",
    hasFree: true,
    freeQuota: {
      amount: 20_000,
      unit: "credits",
      period: "month",
      checkedAt: "2026-12-07",
    } satisfies AudioFreeQuota,
    freeNote:
      "The free tier shares 20,000 credits per month across TTS and STT for personal, non-commercial use.",
  },
  fishaudio: {
    id: "fishaudio",
    serviceKinds: [],
    alias: "fishaudio",
    name: "Fish Audio",
    icon: "graphic_eq",
    color: "#3B82F6",
    textIcon: "FA",
    website: "https://fish.audio",
  },
  inworld: {
    id: "inworld",
    serviceKinds: [],
    alias: "inworld",
    name: "Inworld",
    icon: "voice_chat",
    color: "#7B2EF2",
    textIcon: "IW",
    website: "https://inworld.ai",
  },
  "aws-polly": {
    id: "aws-polly",
    serviceKinds: [],
    alias: "polly",
    name: "AWS Polly",
    icon: "record_voice_over",
    color: "#FF9900",
    textIcon: "PL",
    website: "https://aws.amazon.com/polly/",
    hasFree: true,
    freeQuota: {
      amount: 100,
      unit: "usd",
      period: "once",
      checkedAt: "2026-12-07",
    } satisfies AudioFreeQuota,
    freeNote:
      "New AWS accounts get $100 in credits and can earn up to $100 more through activities. AWS may ask for a card to verify your identity. The 12-month character allowance is legacy.",
    authHint:
      "Use AWS Secret Access Key as API key; set providerSpecificData.accessKeyId and optional region.",
  },
  gladia: {
    id: "gladia",
    serviceKinds: [],
    alias: "gladia",
    name: "Gladia",
    icon: "record_voice_over",
    color: "#6425FE",
    textIcon: "GL",
    website: "https://gladia.io",
    hasFree: true,
    freeQuota: {
      amount: 50,
      unit: "credits",
      period: "once",
      checkedAt: "2026-12-07",
    } satisfies AudioFreeQuota,
    freeNote: "€50 signup credit valid for one year, no card required.",
  },

  "rev-ai": {
    id: "rev-ai",
    serviceKinds: [],
    alias: "revai",
    name: "Rev AI",
    icon: "record_voice_over",
    color: "#FF5C35",
    textIcon: "RV",
    website: "https://www.rev.ai",
    hasFree: true,
    freeQuota: {
      amount: 5,
      unit: "hours",
      period: "once",
      checkedAt: "2026-12-07",
    } satisfies AudioFreeQuota,
    freeNote: "Free signup credits cover 5 hours of Reverb ASR, no card required.",
  },

  speechmatics: {
    id: "speechmatics",
    serviceKinds: [],
    alias: "sm",
    name: "Speechmatics",
    icon: "record_voice_over",
    color: "#0A2540",
    textIcon: "SM",
    website: "https://www.speechmatics.com",
    hasFree: true,
    freeQuota: {
      amount: 100,
      unit: "usd",
      period: "once",
      checkedAt: "2026-12-07",
    } satisfies AudioFreeQuota,
    freeNote: "$100 signup credit, no card required. Batch (async) mode only.",
  },
};
