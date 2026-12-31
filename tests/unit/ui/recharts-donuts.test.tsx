// @vitest-environment jsdom
import type { MetricDonutDatum } from "@omniroute/ui-kit/metric-charts";
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
  AccountDonut,
  ApiKeyDonut,
  ProviderCostDonut,
} from "@/shared/components/analytics/rechartsDonuts";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));
vi.mock("@omniroute/ui-kit/metric-charts", () => ({
  MetricDonut: ({ data }: { data: MetricDonutDatum[] }) => (
    <ul>
      {data.map((row) => (
        <li key={row.key}>
          {row.label}:{row.value}
        </li>
      ))}
    </ul>
  ),
}));
afterEach(cleanup);

it("keeps the first eight accounts in input order", () => {
  const byAccount = Array.from({ length: 9 }, (_, i) => ({
    account: "account" + i,
    totalTokens: i + 1,
  }));
  const { getAllByRole } = render(<AccountDonut byAccount={byAccount} />);
  expect(getAllByRole("listitem").map((row) => row.textContent)).toEqual(
    byAccount.slice(0, 8).map((row) => row.account + ":" + row.totalTokens)
  );
});

it("masks key identifiers and handles missing labels", () => {
  const { getAllByRole } = render(
    <ApiKeyDonut
      byApiKey={[
        { apiKeyId: "abcd12345678wxyz", apiKeyName: "Demo", totalTokens: 7 },
        { apiKeyId: null, apiKeyName: null, totalTokens: 2 },
      ]}
    />
  );
  const rows = getAllByRole("listitem");
  expect(rows[0].textContent).toMatch(/^Demo \(abcd.*wxyz\):7$/);
  expect(rows[0].textContent).not.toContain("12345678");
  expect(rows[1].textContent).toBe("—:2");
});

it("ranks positive costs without reordering input", () => {
  const byProvider = Object.freeze([
    { provider: "low", cost: 1 },
    { provider: "free", cost: 0 },
    { provider: "high", cost: 3 },
    { provider: "credit", cost: -1 },
  ]);
  const { getAllByRole } = render(<ProviderCostDonut byProvider={byProvider} />);
  expect(getAllByRole("listitem").map((row) => row.textContent)).toEqual(["high:3", "low:1"]);
});

it("distinguishes missing usage from missing cost data", () => {
  const { getByText, rerender } = render(<AccountDonut byAccount={undefined} />);
  getByText("chartNoData");
  rerender(<ProviderCostDonut byProvider={null} />);
  getByText("chartNoCostData");
});
