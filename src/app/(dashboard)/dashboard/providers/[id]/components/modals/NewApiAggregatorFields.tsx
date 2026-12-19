"use client";

import { Input, NumberInput, Toggle } from "@/shared/components";
import { numberToText, textToNumber } from "../../../numberFieldText";
import type { ProviderMessageTranslator } from "../../providerPageHelpers";

// #9415 — New-API / One-API / Sub2API aggregator balance detection.
// When a compatible provider node has the aggregator flag set, these fields
// capture the console credentials (System Access Token + New-Api-User id)
// and optional quotaPerUnit override. The generalized fetcher
// (open-sse/services/newApiAggregatorQuotaFetcher.ts) reads these from
// providerSpecificData to query the aggregator's /api/user/self endpoint.
export type NewApiAggregatorFieldValues = {
  newApiAggregatorBalance: boolean;
  consoleApiKey: string;
  newApiUserId: string;
  quotaPerUnit: string;
};

type NewApiAggregatorFieldsProps = {
  values: NewApiAggregatorFieldValues;
  onChange: (patch: Partial<NewApiAggregatorFieldValues>) => void;
  t: ProviderMessageTranslator;
};

export default function NewApiAggregatorFields({
  values,
  onChange,
  t,
}: NewApiAggregatorFieldsProps) {
  return (
    <>
      <Toggle
        label={t("newApiAggregatorToggleLabel")}
        description={t("newApiAggregatorToggleHint")}
        checked={values.newApiAggregatorBalance}
        onChange={(checked: boolean) => onChange({ newApiAggregatorBalance: checked })}
      />
      {values.newApiAggregatorBalance && (
        <>
          <Input
            label={t("consoleApiKeyOracleLabel")}
            value={values.consoleApiKey}
            onChange={(e) => onChange({ consoleApiKey: e.target.value })}
            placeholder={t("consoleApiKeyOraclePlaceholder")}
            hint={t("newApiAggregatorConsoleApiKeyHint")}
            type="password"
          />
          <Input
            label={t("newApiUserIdLabel")}
            value={values.newApiUserId}
            onChange={(e) => onChange({ newApiUserId: e.target.value })}
            placeholder={t("newApiUserIdPlaceholder")}
            hint={t("newApiAggregatorUserIdHint")}
          />
          <NumberInput
            label={t("newApiAggregatorQuotaPerUnitLabel")}
            min={0}
            value={textToNumber(values.quotaPerUnit)}
            onValueChange={(value) => onChange({ quotaPerUnit: numberToText(value) })}
            placeholder="500000"
            hint={t("newApiAggregatorQuotaPerUnitHint")}
          />
        </>
      )}
    </>
  );
}
