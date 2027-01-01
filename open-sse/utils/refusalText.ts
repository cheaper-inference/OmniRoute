/** The refusal of a chat message or delta, for clients whose format has no refusal field. */
export function refusalText(part: unknown): string {
  const refusal = (part as { refusal?: unknown } | null | undefined)?.refusal;
  return typeof refusal === "string" ? refusal : "";
}
