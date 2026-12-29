"use client";

import { useTranslations } from "next-intl";

import { createSilentAudioProbeWav } from "@/shared/utils/silentAudioProbe";
import BridgeSelfTest from "./BridgeSelfTest";

function createSampleInput() {
  return {
    model: "modality-bridge/self-test",
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "Transcribe this audio clip." },
          {
            type: "input_audio",
            input_audio: {
              data: btoa(String.fromCharCode(...createSilentAudioProbeWav())),
              format: "wav",
            },
          },
        ],
      },
    ],
  };
}

const DISABLED_GUARDRAILS = [
  "vision-bridge",
  "pii-masker",
  "prompt-injection",
  "credential-masker",
];

export default function ModalityBridgeAudioTestButton() {
  const t = useTranslations("settings");
  return (
    <BridgeSelfTest
      bridge="audio-bridge"
      createInput={createSampleInput}
      disabledGuardrails={DISABLED_GUARDRAILS}
      label={(running) =>
        t(running ? "modalityBridgeAudioTestRunning" : "modalityBridgeAudioTestButton")
      }
      formatError={(message) => t("modalityBridgeAudioTestError", { message })}
      formatResult={(meta) => {
        if (typeof meta?.clipsProcessed === "number" && meta.clipsProcessed >= 1) {
          return t("modalityBridgeAudioTestOk", {
            count: meta.clipsProcessed,
            model: String(meta.sttModel ?? "unknown"),
          });
        } else {
          return t("modalityBridgeAudioTestNoop");
        }
      }}
    />
  );
}
