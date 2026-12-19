"use client";

import SearchableSelectField from "@/shared/components/SearchableSelectField";
import { pickDisplayValue } from "@/shared/utils/maskEmail";
import type { ProviderMessageTranslator } from "../providerPageHelpers";
import type { ConnectionRowConnection } from "./connectionRowTypes";

interface ModelTestAccountSelectProps {
  accounts: ConnectionRowConnection[];
  connectionId?: string;
  error?: string;
  emailsVisible: boolean;
  onChange: (connectionId: string) => void;
  t: ProviderMessageTranslator;
}

export default function ModelTestAccountSelect({
  accounts,
  connectionId,
  error,
  emailsVisible,
  onChange,
  t,
}: ModelTestAccountSelectProps) {
  if (accounts.length === 0 && !connectionId) return null;

  const options = accounts.flatMap((account) => {
    if (!account.id) return [];
    const shortId = account.id.slice(0, 8);
    const names = [account.name, account.email, account.displayName].map((name) => name?.trim());
    const label = pickDisplayValue(names, emailsVisible, shortId);
    const hiddenEmail = !emailsVisible && label.includes("@") && names.includes(label);
    return [
      {
        value: account.id,
        label: hiddenEmail ? shortId : label,
        description: hiddenEmail || label === shortId ? undefined : shortId,
      },
    ];
  });
  const automatic = { value: "", label: t("modelTestAccountAutomatic"), alwaysVisible: true };
  const unavailable =
    connectionId && error ? [{ value: connectionId, label: error, disabled: true }] : [];

  return (
    <SearchableSelectField
      label={t("modelTestAccount")}
      value={connectionId ?? ""}
      onValueChange={onChange}
      options={[automatic, ...unavailable, ...options]}
      error={error}
      className="mb-4 w-full max-w-sm"
    />
  );
}
