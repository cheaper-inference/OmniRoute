import { z } from "zod";
import {
  TOKEN_VAULT_LIMITS,
  tokenVaultTransfer,
  transferUnits,
} from "../../../open-sse/utils/piiTokenVault.ts";
const id = z.string().min(1).max(512);
const tag = z.string().regex(/^[a-f0-9]{64}$/);
const owner = { ownerId: z.uuid(), generation: z.int().positive() };
export const bindingSchema = z.strictObject({
  ...owner,
  operationId: z.uuid(),
  principal: tag,
  leaseId: z.uuid(),
  processEpoch: z.uuid(),
  connectionId: id,
  provider: z.literal("codex"),
  upstreamUrl: z.string().min(1),
});
export type WsBinding = z.infer<typeof bindingSchema>;
export function sameBinding(a: WsBinding, b: WsBinding) {
  return (Object.keys(bindingSchema.shape) as (keyof WsBinding)[]).every(
    (key) => a[key] === b[key]
  );
}
const correlation = {
  ...owner,
  version: z.literal(1),
  turnId: z.uuid(),
  epoch: z.int().nonnegative(),
  parentId: id.nullable(),
  nonce: z.string().regex(/^[A-Z]{8}$/),
};
const entries = z.int().min(0).max(TOKEN_VAULT_LIMITS.maxEntries);
const units = z.int().min(0).max(TOKEN_VAULT_LIMITS.maxTotalBytes);
export const contextSchema = z
  .strictObject({
    ...correlation,
    binding: bindingSchema.nullable(),
    principal: tag.nullable(),
    remainingEntries: entries,
    remainingUnits: units,
    transfer: tokenVaultTransfer,
  })
  .refine(
    (ctx) =>
      (ctx.binding
        ? ctx.binding.ownerId === ctx.ownerId &&
          ctx.binding.generation === ctx.generation &&
          ctx.binding.principal === ctx.principal
        : ctx.principal === null) &&
      (ctx.parentId !== null || ctx.transfer.entries.length === 0) &&
      ctx.remainingEntries + ctx.transfer.entries.length <= TOKEN_VAULT_LIMITS.maxEntries &&
      ctx.remainingUnits + transferUnits(ctx.transfer.entries) <= TOKEN_VAULT_LIMITS.maxTotalBytes
  );
export type WsContext = z.infer<typeof contextSchema>;
export const bodySchema = z.record(z.string(), z.unknown());
export const projectionsSchema = z.partialRecord(z.enum(["body", "payload", "flat"]), bodySchema);
export const resultSchema = z.strictObject({
  ...correlation,
  principal: tag,
  binding: bindingSchema,
  enabled: z.boolean(),
  reversible: z.boolean(),
  transfer: tokenVaultTransfer,
  entries,
  units,
  clientRequest: bodySchema,
  projections: projectionsSchema,
});
export function contextFits(input: unknown) {
  return input != null && Buffer.byteLength(JSON.stringify(input), "utf8") <= 524288;
}
export function correlationOf({
  version,
  ownerId,
  generation,
  turnId,
  epoch,
  parentId,
  nonce,
}: WsContext) {
  return { version, ownerId, generation, turnId, epoch, parentId, nonce };
}
