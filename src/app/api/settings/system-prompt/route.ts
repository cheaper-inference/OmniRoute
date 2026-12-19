import { NextResponse } from "next/server";
import {
  setSystemPromptConfig,
  getSystemPromptConfig,
} from "@omniroute/open-sse/services/systemPrompt.ts";
import { updateSettings } from "@/lib/db/settings";
import { updateSystemPromptSchema } from "@/shared/validation/schemas";
import { validatedJsonBody } from "@/shared/validation/helpers";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  try {
    return NextResponse.json(getSystemPromptConfig());
  } catch (error) {
    console.error("Error reading system prompt config:", error);
    return NextResponse.json({ error: "Failed to read system prompt config" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  try {
    const validation = await validatedJsonBody(request, updateSystemPromptSchema);
    if (validation.success === false) return validation.response;
    const body = validation.data;

    setSystemPromptConfig(body);
    await updateSettings({ systemPrompt: body });

    return NextResponse.json(getSystemPromptConfig());
  } catch (error) {
    console.error("Error updating system prompt config:", error);
    return NextResponse.json({ error: "Failed to update system prompt config" }, { status: 500 });
  }
}
