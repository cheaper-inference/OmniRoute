import React from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import QuotaCardGrid from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCardGrid";

vi.mock("@/app/(dashboard)/dashboard/usage/components/ProviderLimits/useProviderOrder", () => ({
  useProviderOrder: () => ({ order: ["claude"], custom: false, reorder: vi.fn() }),
}));
vi.mock("@/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCard", () => ({
  default: ({
    connection,
    onHideQuota,
    onRefresh,
  }: {
    connection: { id: string };
    onHideQuota: (quota: string) => void;
    onRefresh: () => void;
  }) => (
    <button
      onClick={() => {
        onHideQuota("window");
        onRefresh();
      }}
    >
      {connection.id}
    </button>
  ),
}));

afterEach(cleanup);

it.each([true, false])("binds actions to the selected connection (compact=%s)", (compact) => {
  const onHideQuota = vi.fn();
  const onRefresh = vi.fn();
  const view = render(
    <QuotaCardGrid
      compact={compact}
      connections={["one", "two"].map((id) => ({ id, provider: "claude", isActive: true }))}
      quotaData={{}}
      loading={{}}
      errors={{}}
      lastRefreshedAt={{}}
      emailsVisible={false}
      providerLabels={{ claude: "Claude" }}
      onRefresh={onRefresh}
      onOpenCutoff={vi.fn()}
      onToggleActive={vi.fn()}
      togglingActiveId={null}
      onHideQuota={onHideQuota}
    />
  );
  fireEvent.click(view.getByText("two"));
  expect(onRefresh).toHaveBeenCalledWith("two", "claude");
  expect(onHideQuota).toHaveBeenCalledWith({ connectionId: "two", provider: "claude" }, "window");
});
