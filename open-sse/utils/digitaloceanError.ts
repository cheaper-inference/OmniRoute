/** Serverless Inference errors use a flat { id, message, request_id? } envelope. */
export function readDigitalOceanError(body: unknown) {
  const record = body && typeof body === "object" && !Array.isArray(body) ? body : null;
  const message = record && "message" in record ? record.message : undefined;
  const id = record && "id" in record ? record.id : undefined;
  return {
    message: typeof message === "string" ? message : undefined,
    code: typeof id === "string" ? id : undefined,
  };
}

export function isDigitalOceanPausedKey(
  provider: string | null | undefined,
  status: number,
  message: string
): boolean {
  return (
    provider === "digitalocean" &&
    status === 403 &&
    message.toLowerCase().includes("this resource has been blocked")
  );
}
