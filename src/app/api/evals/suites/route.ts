import { NextResponse } from "next/server";
import { saveCustomEvalSuite } from "@/lib/db/evals";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { validatedJsonBody } from "@/shared/validation/helpers";
import { evalSuiteSaveSchema } from "@/shared/validation/schemas";

export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const validation = await validatedJsonBody(request, evalSuiteSaveSchema);
  if (validation.success === false) return validation.response;

  try {
    const suite = saveCustomEvalSuite(validation.data);
    return NextResponse.json({ suite }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to create eval suite" },
      { status: 500 }
    );
  }
}
