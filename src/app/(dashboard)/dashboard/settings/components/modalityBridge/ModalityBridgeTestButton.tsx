"use client";

import { useTranslations } from "next-intl";
import BridgeSelfTest from "./BridgeSelfTest";

const SAMPLE_INPUT = {
  model: "modality-bridge/self-test",
  messages: [
    {
      role: "user",
      content: [
        { type: "text", text: "What is in this image?" },
        {
          type: "image_url",
          image_url: {
            url: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
          },
        },
      ],
    },
  ],
};

const DISABLED_GUARDRAILS = ["pii-masker", "prompt-injection", "credential-masker"];

export default function ModalityBridgeTestButton() {
  const t = useTranslations("settings");
  return (
    <BridgeSelfTest
      bridge="vision-bridge"
      createInput={() => SAMPLE_INPUT}
      disabledGuardrails={DISABLED_GUARDRAILS}
      label={(running) => t(running ? "modalityBridgeTestRunning" : "modalityBridgeTestButton")}
      formatError={(message) => t("modalityBridgeTestError", { message })}
      formatResult={(meta) => {
        if (meta?.rerouted === true) {
          return t("modalityBridgeTestReroute", {
            model: String(meta.toModel ?? "unknown"),
          });
        } else if (typeof meta?.imagesProcessed === "number" && meta.imagesProcessed >= 1) {
          return t("modalityBridgeTestOk", {
            count: meta.imagesProcessed,
            model: String(meta.visionModel ?? "unknown"),
          });
        } else {
          return t("modalityBridgeTestNoop");
        }
      }}
    />
  );
}
