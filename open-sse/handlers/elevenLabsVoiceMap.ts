/**
 * OpenAI-compat `voice` name -> ElevenLabs `voice_id` resolution.
 *
 * ElevenLabs' TTS endpoint takes a real `voice_id` (a ~20-char alphanumeric token, e.g.
 * `21m00Tcm4TlvDq8ikWAM`) as a URL path segment. OpenAI TTS stock voice names (`alloy`,
 * `echo`, ...) and ElevenLabs human-readable display names (`Rachel`) are not valid
 * `voice_id`s on their own — forwarding them unmapped 404s upstream. This module resolves
 * a client-supplied `voice` value to a real `voice_id`, or reports that it cannot.
 *
 * See #10589.
 */

// Do not map a name to one of ElevenLabs' Default voices: they expire on December 31, 2026, and
// accounts created since March 2026 never had them. The replacements ElevenLabs lists are Voice
// Library voices, which need a paid plan over the API.
// https://elevenlabs.io/docs/help-center/product/voices/my-voices/what-are-default-voices
// Every ID below is a Legacy voice: ElevenLabs removed those voices, and its API routes each old ID
// to the voice that replaced it.

// OpenAI TTS stock voice names -> real ElevenLabs voice_id.
const OPENAI_VOICE_TO_ELEVENLABS_ID: Record<string, string> = {
  alloy: "21m00Tcm4TlvDq8ikWAM", // Rachel
  echo: "ErXwobaYiN019PkySvjV", // Antoni
  fable: "ErXwobaYiN019PkySvjV", // Antoni
  onyx: "ErXwobaYiN019PkySvjV", // Antoni
  nova: "ThT5KcBeYPX3keUQqHPh", // Dorothy
  shimmer: "ThT5KcBeYPX3keUQqHPh", // Dorothy
};

// A handful of well-known ElevenLabs display names -> voice_id, matched case-insensitively,
// so a request like `voice: "Rachel"` (a real display name but not a raw voice_id) resolves
// instead of 404-ing upstream. Adam, Brian and Bella were Default voices, so those names now use
// the closest voice kept above.
const ELEVENLABS_DISPLAY_NAME_TO_ID: Record<string, string> = {
  rachel: "21m00Tcm4TlvDq8ikWAM",
  adam: "ErXwobaYiN019PkySvjV", // Antoni
  brian: "ErXwobaYiN019PkySvjV", // Antoni
  antoni: "ErXwobaYiN019PkySvjV",
  bella: "ThT5KcBeYPX3keUQqHPh", // Dorothy
  dorothy: "ThT5KcBeYPX3keUQqHPh",
};

export const ELEVENLABS_DEFAULT_VOICE_ID = "21m00Tcm4TlvDq8ikWAM"; // Rachel

// A real ElevenLabs voice_id is a ~20-char alphanumeric token (e.g. 21m00Tcm4TlvDq8ikWAM).
const ELEVENLABS_VOICE_ID_PATTERN = /^[A-Za-z0-9]{16,32}$/;

/**
 * Resolve an OpenAI-compat `voice` value (or ElevenLabs display name) to a real
 * ElevenLabs voice_id. Returns null when the value is present but cannot be
 * resolved to a known alias and does not itself look like a raw voice_id.
 */
export function resolveElevenLabsVoiceId(voice: unknown): string | null {
  if (voice === undefined || voice === null || voice === "") {
    return ELEVENLABS_DEFAULT_VOICE_ID;
  }
  if (typeof voice !== "string") {
    return null;
  }
  const trimmed = voice.trim();
  if (!trimmed) {
    return ELEVENLABS_DEFAULT_VOICE_ID;
  }
  const lower = trimmed.toLowerCase();
  if (OPENAI_VOICE_TO_ELEVENLABS_ID[lower]) {
    return OPENAI_VOICE_TO_ELEVENLABS_ID[lower];
  }
  if (ELEVENLABS_DISPLAY_NAME_TO_ID[lower]) {
    return ELEVENLABS_DISPLAY_NAME_TO_ID[lower];
  }
  if (ELEVENLABS_VOICE_ID_PATTERN.test(trimmed)) {
    return trimmed;
  }
  return null;
}
