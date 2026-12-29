import { NextResponse } from "next/server";
import { updateSettings } from "@/lib/db/settings";
import {
  getPayloadRulesConfig,
  normalizePayloadRulesConfig,
} from "@omniroute/open-sse/services/payloadRules.ts";
import { updatePayloadRulesSchema } from "@/shared/validation/schemas";
import { validatedJsonBody } from "@/shared/validation/helpers";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    return NextResponse.json(await getPayloadRulesConfig());
  } catch (error) {
    console.error("Error reading payload rules config:", error);
    return NextResponse.json({ error: "Failed to read payload rules config" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const validation = await validatedJsonBody(request, updatePayloadRulesSchema);
    if (validation.success === false) return validation.response;

    const normalizedConfig = normalizePayloadRulesConfig(validation.data);
    await updateSettings({ payloadRules: normalizedConfig });

    return NextResponse.json(normalizedConfig);
  } catch (error) {
    console.error("Error updating payload rules config:", error);
    return NextResponse.json({ error: "Failed to update payload rules config" }, { status: 500 });
  }
}
