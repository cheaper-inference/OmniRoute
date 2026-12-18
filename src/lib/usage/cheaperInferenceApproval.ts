import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import {
  savingsRangeSchema,
  type SavingsRange,
  type SavingsResult,
  type SavingsRoute,
} from "@/shared/types/cheaperInferenceSavings";
import { SavingsConflict, type savingsRouteStore } from "../db/cheaperInferenceRouteStore";
import type { UsageRow } from "../db/cheaperInferenceUsage";
import {
  buildSavingsReport,
  quoteIsCurrent,
  type PricingSnapshot,
} from "./cheaperInferenceSavings";

export const approvalSchema = z.discriminatedUnion("action", [
  z.strictObject({
    action: z.literal("switch"),
    approved: z.literal(true),
    range: savingsRangeSchema,
    quoteId: z.string().regex(/^\d{13}\.[a-f0-9]{64}$/),
    apiKey: z
      .string()
      .trim()
      .min(1)
      .max(4096)
      .regex(/^[!-~]+$/)
      .optional(),
  }),
  z.strictObject({
    action: z.literal("undo"),
    approved: z.literal(true),
    revision: z.string().min(1).max(64),
  }),
]);

interface Dependencies {
  store: ReturnType<typeof savingsRouteStore>;
  usage: (range: SavingsRange) => Promise<UsageRow[]>;
  catalog: () => Promise<PricingSnapshot | null>;
  connection: () => Promise<{ id: string; apiKey?: string; providerSpecificData?: unknown } | null>;
  validateKey: (key: string) => Promise<void>;
  connect: (key: string) => Promise<string>;
  benchmark: (
    model: string,
    key: string,
    providerSpecificData?: unknown
  ) => Promise<SavingsResult["benchmarks"][number]>;
}

export class InvalidSavingsCredential extends Error {}

export function savingsService(deps: Dependencies) {
  async function preview(range: SavingsRange, issuedAt?: number) {
    const [usage, catalog] = await Promise.all([deps.usage(range), deps.catalog()]);
    // Read the connection and its exclusive lease after any slow catalog or
    // usage fetch. An existing connection can then be probed without further I/O.
    const connection = await deps.connection();
    const report = buildSavingsReport(
      range,
      usage,
      catalog,
      deps.store.snapshot(),
      connection?.id ?? null,
      issuedAt
    );
    return { report, connection };
  }
  async function ensureConnection(
    connection: Awaited<ReturnType<Dependencies["connection"]>>,
    revision: string,
    apiKey: string
  ) {
    // A connection may have been disabled, replaced or rotated during the probes.
    const latest = await deps.connection();
    if (
      latest?.id !== connection?.id ||
      latest?.apiKey !== connection?.apiKey ||
      !isDeepStrictEqual(latest?.providerSpecificData, connection?.providerSpecificData) ||
      deps.store.snapshot().revision !== revision
    )
      throw new SavingsConflict();
    return connection?.id ?? (await deps.connect(apiKey));
  }

  async function approve(input: z.infer<typeof approvalSchema>): Promise<SavingsResult> {
    if (input.action === "undo") {
      deps.store.undo(input.revision);
      return { ...deps.store.snapshot(), benchmarks: [] };
    }
    if (!quoteIsCurrent(input.quoteId)) throw new SavingsConflict();
    const { report, connection } = await preview(input.range, Number(input.quoteId.split(".")[0]));
    if (input.quoteId !== report.quoteId) throw new SavingsConflict();
    const apiKey = connection ? connection.apiKey : input.apiKey;
    if (!apiKey || (connection && input.apiKey)) throw new InvalidSavingsCredential();
    if (!connection) await deps.validateKey(apiKey);

    const token = deps.store.reserve(report.revision);
    try {
      const routes: SavingsRoute[] = report.rows
        .filter((row) => row.eligible && row.model === row.targetModel)
        .map(({ provider, model }) => ({ provider, model, targetModel: model }));
      const models = [...new Set(routes.map((route) => route.model))];
      const benchmarks = await Promise.all(
        models.map((model) => deps.benchmark(model, apiKey, connection?.providerSpecificData))
      );
      const passed = routes.filter((route) =>
        benchmarks.some((probe) => probe.model === route.model && probe.passed)
      );
      if (passed.length) {
        const id = await ensureConnection(connection, report.revision, apiKey);
        deps.store.enable(token, passed, id);
      }
      return { ...deps.store.snapshot(), benchmarks };
    } finally {
      deps.store.release(token);
    }
  }
  return {
    report: async (range: SavingsRange) => (await preview(range)).report,
    approve,
  };
}
