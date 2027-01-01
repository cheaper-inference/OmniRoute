"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useProviderModels } from "../../providers/hooks/useProviderModels";
import { serviceKind } from "../../providers/providerServiceCatalog";

/** Pick only this endpoint's models. Submit the catalog's full ID, including
 * the region and any nested vendor namespace, in both Run and the cURL. */
export function useServiceModel(
  providerId: string,
  kind: "embedding" | "music" | "video" | "ocr" | "stt"
) {
  const t = useTranslations("media");
  const { models, error, loading } = useProviderModels(providerId, "services");
  const [selected, setModel] = useState("");
  const options = models
    .filter((m) => serviceKind(m) === kind)
    .map((m) => ({
      value: m.qualifiedId ?? `${providerId}/${m.id}`,
      label: m.id,
    }));
  const effectiveModel =
    options.find((o) => o.value === selected)?.value ?? options[0]?.value ?? "";
  const message = error || (loading ? t("loadingModels") : !effectiveModel ? t("noModels") : null);
  return { options, effectiveModel, setModel, message };
}
