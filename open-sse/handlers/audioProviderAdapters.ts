/** Voice provider adapters by the `format` of their audio registry entry. */
import { handleCambAiSpeech } from "../executors/cambAiTts.ts";
import { handleDashscopeTranscription } from "../executors/dashscopeAsr.ts";
import { handleGoogleCloudTranscription } from "../executors/googleCloudStt.ts";
import { handleGoogleCloudSpeech } from "../executors/googleCloudTts.ts";
import { handleLemonfoxTranscription } from "../executors/lemonfoxStt.ts";
import { handleLemonfoxSpeech } from "../executors/lemonfoxTts.ts";
import { handleRimeSpeech } from "../executors/rimeTts.ts";
import { handleSmallestAiSpeech } from "../executors/smallestAiTts.ts";
import { handleSpeechflowTranscription } from "../executors/speechflowStt.ts";
import { handleSpeechifySpeech } from "../executors/speechifyTts.ts";
import { handleTtsAiSpeech } from "../executors/ttsAiTts.ts";
import { handleTypecastSpeech } from "../executors/typecastTts.ts";
import { handleUnrealSpeech } from "../executors/unrealSpeechTts.ts";
import { handleVoicegainTranscription } from "../executors/voicegainStt.ts";
import type { SpeechAdapter, TranscriptionAdapter } from "../utils/audioAdapter.ts";

export const SPEECH_FORMAT_ADAPTERS = new Map<string, SpeechAdapter>([
  ["speechify-tts", handleSpeechifySpeech],
  ["lemonfox-tts", handleLemonfoxSpeech],
  ["unreal-speech-tts", handleUnrealSpeech],
  ["rime-tts", handleRimeSpeech],
  ["typecast-tts", handleTypecastSpeech],
  ["camb-ai-tts", handleCambAiSpeech],
  ["smallest-ai-tts", handleSmallestAiSpeech],
  ["google-cloud-tts", handleGoogleCloudSpeech],
  ["tts-ai-tts", handleTtsAiSpeech],
]);

export const TRANSCRIPTION_FORMAT_ADAPTERS = new Map<string, TranscriptionAdapter>([
  ["speechflow-stt", handleSpeechflowTranscription],
  ["lemonfox-stt", handleLemonfoxTranscription],
  ["voicegain-stt", handleVoicegainTranscription],
  ["google-cloud-stt", handleGoogleCloudTranscription],
  ["dashscope-asr", handleDashscopeTranscription],
]);
