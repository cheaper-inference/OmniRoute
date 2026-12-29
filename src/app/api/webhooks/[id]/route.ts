/**
 * API: Webhook by ID
 * GET    — Get webhook details
 * PUT    — Update webhook
 * DELETE — Delete webhook
 */

import { z } from "zod";
import { NextResponse } from "next/server";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { getWebhook, updateWebhook as updateWebhookRecord, deleteWebhook } from "@/lib/db/webhooks";
import { validatedJsonBody } from "@/shared/validation/helpers";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { encryptMetadata } from "@/lib/webhookDispatcher";
import { isEncryptionEnabled } from "@/lib/db/encryption";
import { parseAndValidateWebhookUrl } from "@/shared/network/outboundUrlGuardPolicy";
import { emitWebhookAuditEvent } from "@/lib/webhooks/audit";

import { WEBHOOK_EVENT_VALUES } from "@/lib/webhooks/eventDescriptions";
import { WEBHOOK_SECRET_MAX_LENGTH, WEBHOOK_URL_MAX_LENGTH } from "@/shared/constants/formLimits";

const WEBHOOK_KINDS = ["slack", "telegram", "discord", "custom"] as const;
const WEBHOOK_EVENT_VALUES_WITH_WILDCARD = ["*", ...WEBHOOK_EVENT_VALUES] as const;

const updateWebhookSchema = z
  .object({
    url: z.string().min(1).max(WEBHOOK_URL_MAX_LENGTH).optional(),
    events: z.array(z.enum(WEBHOOK_EVENT_VALUES_WITH_WILDCARD)).optional(),
    secret: z.string().max(WEBHOOK_SECRET_MAX_LENGTH).optional(),
    description: z.string().max(1000).optional(),
    enabled: z.boolean().optional(),
    kind: z.enum(WEBHOOK_KINDS).optional(),
    metadata: z.record(z.string(), z.string()).optional(),
  })
  .strict();

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireManagementAuth(_);
  if (authError) return authError;

  try {
    const { id } = await params;
    const webhook = getWebhook(id);
    if (!webhook) {
      return NextResponse.json({ error: "Webhook not found" }, { status: 404 });
    }
    const masked = {
      ...webhook,
      secret: webhook.secret ? `${webhook.secret.slice(0, 10)}...` : null,
    };
    return NextResponse.json({ webhook: masked });
  } catch (error: unknown) {
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const validation = await validatedJsonBody(request, updateWebhookSchema);
    if (validation.success === false) return validation.response;

    const { metadata, ...rest } = validation.data as typeof validation.data & {
      metadata?: Record<string, string>;
    };

    const existingWebhook = getWebhook(id);
    if (!existingWebhook) {
      return NextResponse.json({ error: "Webhook not found" }, { status: 404 });
    }
    const effectiveKind = rest.kind ?? existingWebhook.kind;
    if (effectiveKind === "telegram" && metadata?.botToken && !isEncryptionEnabled()) {
      return NextResponse.json(
        { error: "Telegram webhooks require STORAGE_ENCRYPTION_KEY to be configured" },
        { status: 400 }
      );
    }

    if (rest.url !== undefined && effectiveKind !== "telegram") {
      try {
        parseAndValidateWebhookUrl(rest.url);
      } catch (err) {
        return NextResponse.json(
          { error: sanitizeErrorMessage(err) || "Blocked private or invalid webhook URL" },
          { status: 400 }
        );
      }
    }

    const updateData: Parameters<typeof updateWebhookRecord>[1] = { ...rest };
    if (metadata !== undefined) {
      updateData.metadataEncrypted = encryptMetadata(metadata);
    }

    const webhook = updateWebhookRecord(id, updateData);
    if (!webhook) {
      return NextResponse.json({ error: "Webhook not found" }, { status: 404 });
    }
    await emitWebhookAuditEvent(request, "webhook.update", webhook, existingWebhook);
    return NextResponse.json({ webhook });
  } catch (error: unknown) {
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const webhook = getWebhook(id);
    if (!webhook || !deleteWebhook(id)) {
      return NextResponse.json({ error: "Webhook not found" }, { status: 404 });
    }
    await emitWebhookAuditEvent(request, "webhook.delete", webhook);
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  }
}
