/**
 * Provider catalog data — extracted from providers.ts (god-file decomposition).
 * Re-exported by the providers.ts barrel.
 */
import type { FreeGate } from "@omniroute/open-sse/config/freeModelCatalog.ts";

export type AudioFreeQuotaUnit = "characters" | "credits" | "minutes" | "hours" | "usd";

export interface AudioFreeQuota {
  amount: number;
  unit: AudioFreeQuotaUnit;
  period: "month" | "once";
  checkedAt: string;
  gates?: FreeGate[];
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

  speechify: {
    id: "speechify",
    serviceKinds: [],
    alias: "speechify",
    name: "Speechify",
    icon: "record_voice_over",
    color: "#2F43FA",
    textIcon: "SY",
    website: "https://speechify.ai",
    hasFree: true,
    freeQuota: {
      amount: 500_000,
      unit: "characters",
      period: "month",
      checkedAt: "2026-12-25",
    } satisfies AudioFreeQuota,
    freeNote:
      "500,000 characters per month, or 333,000 on simba-3.5, no card required. The terms require telling listeners that the audio is AI-generated.",
  },

  speechflow: {
    id: "speechflow",
    serviceKinds: [],
    alias: "speechflow",
    name: "SpeechFlow",
    icon: "mic",
    color: "#2563EB",
    textIcon: "SF",
    website: "https://speechflow.io",
    hasFree: true,
    freeQuota: {
      amount: 30,
      unit: "minutes",
      period: "month",
      checkedAt: "2026-12-25",
    } satisfies AudioFreeQuota,
    freeNote:
      "30 API minutes per month, no card required. The terms allow the audio you send to be used to improve their models.",
    authHint: "keyId and keySecret from SpeechFlow, joined as keyId:keySecret.",
  },

  lemonfox: {
    id: "lemonfox",
    serviceKinds: [],
    alias: "lemonfox",
    name: "Lemonfox.ai",
    icon: "graphic_eq",
    color: "#EAB308",
    textIcon: "LF",
    website: "https://www.lemonfox.ai",
    hasFree: true,
    freeNote: "Only the first month is free, then the plan costs $5 a month.",
  },

  "unreal-speech": {
    id: "unreal-speech",
    serviceKinds: [],
    alias: "unreal-speech",
    name: "Unreal Speech",
    icon: "record_voice_over",
    color: "#7C3AED",
    textIcon: "US",
    website: "https://unrealspeech.com",
    hasFree: true,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeQuota: {
      amount: 250_000,
      unit: "characters",
      period: "month",
      checkedAt: "2026-12-25",
    } satisfies AudioFreeQuota,
    freeNote:
      "250,000 characters per month, and published audio must link to unrealspeech.com. The terms do not allow use in unauthorized third-party applications.",
  },

  rime: {
    id: "rime",
    serviceKinds: [],
    alias: "rime",
    name: "Rime",
    icon: "spatial_audio",
    color: "#0EA5E9",
    textIcon: "RI",
    website: "https://rime.ai",
    hasFree: true,
    freeQuota: {
      amount: 50,
      unit: "usd",
      period: "month",
      checkedAt: "2026-12-25",
    } satisfies AudioFreeQuota,
    freeNote:
      "$50 per month, no card required. On the free plan your data can be used to train models, so do not send other people's personal data.",
  },

  typecast: {
    id: "typecast",
    serviceKinds: [],
    alias: "typecast",
    name: "Typecast",
    icon: "record_voice_over",
    color: "#F43F5E",
    textIcon: "TC",
    website: "https://typecast.ai",
    hasFree: true,
    freeQuota: {
      amount: 15_000,
      unit: "credits",
      period: "month",
      checkedAt: "2026-12-25",
    } satisfies AudioFreeQuota,
    freeNote:
      "15,000 credits per month, no card required. Free audio is for non-commercial use and needs attribution.",
  },

  "camb-ai": {
    id: "camb-ai",
    serviceKinds: [],
    alias: "camb-ai",
    name: "CAMB.AI",
    icon: "record_voice_over",
    color: "#F97316",
    textIcon: "CB",
    website: "https://www.camb.ai",
    hasFree: true,
    freeQuota: {
      amount: 20_000,
      unit: "credits",
      period: "once",
      checkedAt: "2026-12-25",
    } satisfies AudioFreeQuota,
    freeNote:
      "20,000 credits once, with up to 500 characters per generation. The terms allow only your own use, and your content may train the model.",
  },

  "smallest-ai": {
    id: "smallest-ai",
    serviceKinds: [],
    alias: "smallest-ai",
    name: "Smallest AI",
    icon: "graphic_eq",
    color: "#14B8A6",
    textIcon: "SA",
    website: "https://smallest.ai",
    hasFree: true,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeQuota: {
      amount: 1,
      unit: "usd",
      period: "once",
      checkedAt: "2026-12-25",
    } satisfies AudioFreeQuota,
    freeNote:
      "$1 in credits once. The terms restrict commercial use, use for the benefit of third parties, and access through tools that are not from Smallest AI.",
  },

  voicegain: {
    id: "voicegain",
    serviceKinds: [],
    alias: "voicegain",
    name: "Voicegain",
    icon: "mic",
    color: "#1D4ED8",
    textIcon: "VG",
    website: "https://www.voicegain.ai",
    hasFree: true,
    freeQuota: {
      amount: 50,
      unit: "usd",
      period: "once",
      checkedAt: "2026-12-25",
    } satisfies AudioFreeQuota,
    freeNote: "$50 signup credit, no card required.",
    authHint:
      "JWT created in the Voicegain console (console.voicegain.ai). Creating a new one cancels the previous one.",
  },

  "google-cloud-tts": {
    id: "google-cloud-tts",
    serviceKinds: [],
    alias: "google-cloud-tts",
    name: "Google Cloud Text-to-Speech",
    icon: "record_voice_over",
    color: "#4285F4",
    textIcon: "GT",
    website: "https://cloud.google.com/text-to-speech",
    hasFree: true,
    freeQuota: {
      amount: 1_000_000,
      unit: "characters",
      period: "month",
      checkedAt: "2026-12-25",
      gates: ["card"],
    } satisfies AudioFreeQuota,
    freeNote:
      "1 million characters per month for each of Chirp 3 HD, Neural2, Polyglot and Studio, and 4 million for WaveNet and Standard together. Gemini-TTS voices have no free use. Billing must be enabled, and use above these amounts is charged automatically.",
    authHint:
      "The whole JSON key file of a Google Cloud service account. Billing must be enabled in the project.",
  },

  "google-cloud-speech": {
    id: "google-cloud-speech",
    serviceKinds: [],
    alias: "google-cloud-speech",
    name: "Google Cloud Speech-to-Text",
    icon: "mic",
    color: "#34A853",
    textIcon: "GS",
    website: "https://cloud.google.com/speech-to-text",
    hasFree: true,
    freeQuota: {
      amount: 60,
      unit: "minutes",
      period: "month",
      checkedAt: "2026-12-25",
      gates: ["card"],
    } satisfies AudioFreeQuota,
    freeNote: "60 minutes per month. Billing must be enabled, and use above that is charged.",
    authHint:
      "The whole JSON key file of a Google Cloud service account. Billing must be enabled in the project.",
  },

  "tts-ai": {
    id: "tts-ai",
    serviceKinds: [],
    alias: "tts-ai",
    name: "TTS.ai",
    icon: "record_voice_over",
    color: "#7E22CE",
    textIcon: "TA",
    website: "https://tts.ai",
    hasFree: true,
    freeQuota: {
      amount: 10_000,
      unit: "characters",
      period: "month",
      checkedAt: "2026-12-25",
    } satisfies AudioFreeQuota,
    freeNote:
      "10,000 characters per month. Audio made on the free plan is for personal, non-commercial use only, and some Piper voices are non-commercial on every plan.",
    authHint:
      "API key (sk-tts-...) from your TTS.ai account. Kokoro has a default voice, and the other models need one in the request.",
  },
};
