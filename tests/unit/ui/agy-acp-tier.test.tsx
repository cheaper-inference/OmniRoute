import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";

import ConnectionRow from "@/app/(dashboard)/dashboard/providers/[id]/components/ConnectionRow";
import QuotaCard from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCard";
import { normalizePlanTier } from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils";

const noop = () => {};
const connection = {
  id: "acp",
  provider: "agy-acp",
  authType: "none",
  providerSpecificData: {
    agyHome: "abcd1234",
    agyStorage: "file",
    agyTier: "Google AI Pro",
    agyTierId: "pro-trial",
    importedAt: "2026-12-14T00:00:00Z",
  },
};

function row(plan: string, fetchedAt: string, settings = connection.providerSpecificData) {
  return renderToStaticMarkup(
    <ConnectionRow
      connection={{ ...connection, providerSpecificData: settings }}
      isOAuth
      isFirst
      isLast
      onMoveUp={noop}
      onMoveDown={noop}
      onToggleActive={noop}
      onToggleRateLimit={noop}
      onRetest={noop}
      onEdit={noop}
      onDelete={noop}
      quotaCache={{ plan, fetchedAt }}
    />
  );
}

it.each([
  ["pro-trial", "Pro Trial"],
  ["pro-paid", "Paid Pro"],
  ["pro-bundled", "Bundled Pro"],
])("shows the %s badge in both views when usage only names the product", (agyTierId, label) => {
  const settings = { ...connection.providerSpecificData, agyTierId };
  expect(row("Google AI Pro", "2026-12-15T00:00:00Z", settings)).toContain(`>${label}<`);
  const card = renderToStaticMarkup(
    <QuotaCard
      connection={{ ...connection, providerSpecificData: settings }}
      providerLabel="ACP"
      quota={{ plan: "Google AI Pro" }}
      loading={false}
      error={null}
      emailsVisible={false}
      onRefresh={noop}
      onOpenCutoff={noop}
      onToggleActive={noop}
      togglingActive={false}
    />
  );
  expect(card).toContain(`>${label}<`);
});

it("keeps the Pro tier for stats without changing other providers' labels", () => {
  for (const label of ["Paid Pro", "Bundled Pro"]) {
    expect(normalizePlanTier(label, "agy-acp")).toMatchObject({ key: "pro", label, rank: 3 });
    expect(normalizePlanTier(label, "agy").label).toBe("Pro");
  }
});

it("ignores the previous sign-in's plan but accepts an upgrade on the current profile", () => {
  expect(row("Ultra", "2026-12-13T00:00:00Z")).toContain("Pro Trial");
  expect(row("Ultra", "2026-12-15T00:00:00Z")).toContain("Ultra");
  const legacy = { ...connection.providerSpecificData, agyStorage: "" };
  expect(row("Unknown", "2026-12-15T00:00:00Z", legacy)).not.toContain("Pro Trial");
});
