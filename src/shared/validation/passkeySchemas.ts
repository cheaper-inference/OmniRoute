import { z } from "zod";

/** WebAuthn credential ids are base64url. The value is also the passkeys primary key. */
export const passkeyCredentialIdSchema = z.string().regex(/^[A-Za-z0-9_-]{1,1024}$/);

const extensionResultsSchema = z.record(z.string(), z.unknown());

export const passkeyRegisterOptionsSchema = z.object({
  currentPassword: z.string().min(1).max(200),
  name: z.string().max(64).optional(),
});

export const passkeyRegisterVerifySchema = z
  .object({
    currentPassword: z.string().min(1).max(200),
    name: z.string().max(64).optional(),
    id: passkeyCredentialIdSchema,
    rawId: z.string().min(1).max(4096),
    type: z.literal("public-key"),
    response: z
      .object({
        clientDataJSON: z.string().min(1).max(20000),
        attestationObject: z.string().min(1).max(20000),
        transports: z.array(z.string().max(32)).max(8).optional(),
        publicKey: z.string().max(20000).optional(),
        publicKeyAlgorithm: z.number().optional(),
        authenticatorData: z.string().max(20000).optional(),
      })
      .catchall(z.unknown()),
    clientExtensionResults: extensionResultsSchema.optional(),
    authenticatorAttachment: z.enum(["platform", "cross-platform"]).optional(),
  })
  .catchall(z.unknown());

export const passkeyLoginVerifySchema = z
  .object({
    id: passkeyCredentialIdSchema,
    rawId: z.string().min(1).max(4096),
    type: z.literal("public-key"),
    response: z
      .object({
        clientDataJSON: z.string().min(1).max(20000),
        authenticatorData: z.string().min(1).max(20000),
        signature: z.string().min(1).max(4096),
        userHandle: z.string().max(4096).optional(),
      })
      .catchall(z.unknown()),
    clientExtensionResults: extensionResultsSchema.optional(),
    authenticatorAttachment: z.enum(["platform", "cross-platform"]).optional(),
  })
  .catchall(z.unknown());

export const passkeyRenameSchema = z.object({
  name: z.string().max(64),
});
