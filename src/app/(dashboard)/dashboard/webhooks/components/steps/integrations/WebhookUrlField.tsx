"use client";

import { useTranslations } from "next-intl";
import Input from "@/shared/components/Input";
import { webhookUrlFieldFeedback } from "../../../webhookFieldValidation";
import { useWebhookUrlCheck } from "./useWebhookUrlCheck";

interface WebhookUrlFieldProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
  hint: string;
  showRequired?: boolean;
  t: (key: string) => string;
}

export function WebhookUrlField({
  value,
  onChange,
  label,
  placeholder,
  hint,
  showRequired,
  t,
}: WebhookUrlFieldProps) {
  const tv = useTranslations("formValidation");
  const urlState = useWebhookUrlCheck(value);
  const url = webhookUrlFieldFeedback(value, urlState, {
    label,
    showRequired,
    t,
    tv,
  });

  return (
    <Input
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required
      error={url.error}
      hint={
        <>
          {url.status && (
            <span className={`block ${urlState === "ok" ? "text-success" : ""}`}>{url.status}</span>
          )}
          <span className="block">{hint}</span>
        </>
      }
    />
  );
}
