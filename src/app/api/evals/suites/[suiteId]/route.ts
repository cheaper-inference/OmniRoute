import { NextResponse } from "next/server";
import { deleteCustomEvalSuite, getCustomEvalSuite, saveCustomEvalSuite } from "@/lib/db/evals";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { validatedJsonBody } from "@/shared/validation/helpers";
import { evalSuiteSaveSchema } from "@/shared/validation/schemas";

export async function GET(request: Request, { params }: { params: Promise<{ suiteId: string }> }) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { suiteId } = await params;
    const suite = getCustomEvalSuite(suiteId);
    if (!suite) {
      return NextResponse.json({ error: "Eval suite not found" }, { status: 404 });
    }
    return NextResponse.json({ suite });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to load eval suite" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ suiteId: string }> }) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const validation = await validatedJsonBody(request, evalSuiteSaveSchema);
  if (validation.success === false) return validation.response;

  try {
    const { suiteId } = await params;
    const existing = getCustomEvalSuite(suiteId);
    if (!existing) {
      return NextResponse.json({ error: "Eval suite not found" }, { status: 404 });
    }

    const suite = saveCustomEvalSuite({ ...validation.data, id: suiteId });
    return NextResponse.json({ suite });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to update eval suite" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ suiteId: string }> }
) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { suiteId } = await params;
    const deleted = deleteCustomEvalSuite(suiteId);
    if (!deleted) {
      return NextResponse.json({ error: "Eval suite not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to delete eval suite" },
      { status: 500 }
    );
  }
}
