import type { ZodType } from "zod";

export async function readPresetBody<T>(request: Request, schema: ZodType<T>) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return { success: false, message: "Invalid JSON body" } as const;
  }

  const parsed = schema.safeParse(raw);
  if (parsed.success) return parsed;

  const issue = parsed.error.issues[0];
  const message = issue
    ? `${issue.path.join(".") || "body"}: ${issue.message}`
    : "Invalid request body";
  return { success: false, message } as const;
}
