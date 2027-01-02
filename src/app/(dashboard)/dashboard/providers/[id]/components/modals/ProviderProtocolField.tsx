"use client";

import { useTranslations } from "next-intl";
import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import { Select } from "@/shared/components";
import { customAlibabaProviderBaseUrl } from "@/shared/constants/alibabaProviderRegions";
import { getAlternateFormats, providerText } from "../../providerPageHelpers";

/** API protocol of a connection. Only for providers that publish their models over several. */
export function ProviderProtocolField({
  provider,
  baseUrl,
  value,
  onChange,
}: {
  provider?: string;
  /** The address in the form. A server of its own gets OpenAI requests unless a protocol is set. */
  baseUrl?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const t = useTranslations("providers");
  const alternates = getAlternateFormats(provider);
  if (!provider || alternates.length === 0) return null;
  const entry = getRegistryEntry(provider);
  const followsClient =
    entry?.followsClientProtocol && !customAlibabaProviderBaseUrl(provider, { baseUrl });

  return (
    <Select
      label={providerText(t, "apiProtocolLabel", "API protocol")}
      value={value}
      options={[
        {
          value: "",
          label: followsClient
            ? providerText(t, "apiProtocolClient", "Same as the client (default)")
            : providerText(t, "apiProtocolDefault", "OpenAI-compatible (default)"),
        },
        ...(entry?.followsClientProtocol
          ? [{ value: "openai", label: providerText(t, "apiProtocolChat", "OpenAI-compatible") }]
          : []),
        ...alternates.map((alternate) => ({ value: alternate.format, label: alternate.label })),
      ]}
      onChange={(event) => onChange(event.target.value)}
      hint={providerText(
        t,
        "apiProtocolHint",
        "Some providers publish the same models over more than one protocol. Leave the default unless you need the alternative."
      )}
    />
  );
}
