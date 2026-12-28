import { NextResponse } from "next/server";

// Cache and compression endpoints return a string for malformed JSON.
// Schema errors have their own structured response in each handler.
export async function readConfigBody(
  request: Request
): Promise<{ body: unknown } | { error: Response }> {
  try {
    return { body: await request.json() };
  } catch {
    return { error: NextResponse.json({ error: "Invalid JSON body" }, { status: 400 }) };
  }
}
