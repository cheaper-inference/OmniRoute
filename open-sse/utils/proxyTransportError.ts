import { extractTransportCauseCode, TRANSPORT_CODE_RE } from "./proxyFetchRedaction.ts";

export type TransportError = Error & {
  code: string;
  causeCode?: string;
  errorCode?: string;
  statusCode?: number;
};

export function sanitizeTransportError(
  error: unknown,
  message: string,
  fallbackCode: string
): TransportError {
  const source = error && typeof error === "object" ? error : {};
  const rawCode = "code" in source ? source.code : undefined;
  const code =
    typeof rawCode === "string" && TRANSPORT_CODE_RE.test(rawCode) ? rawCode : fallbackCode;
  const sanitized: TransportError = Object.assign(new Error(message), { code });
  const causeCode = extractTransportCauseCode(error);
  if (causeCode !== undefined) {
    sanitized.causeCode = causeCode;
  }
  const errorCode = "errorCode" in source ? source.errorCode : undefined;
  if (typeof errorCode === "string" && /^[a-zA-Z0-9_:-]{1,64}$/.test(errorCode)) {
    sanitized.errorCode = errorCode;
  }
  const statusCode = "statusCode" in source ? source.statusCode : undefined;
  if (typeof statusCode === "number" && Number.isFinite(statusCode)) {
    sanitized.statusCode = statusCode;
  }
  return sanitized;
}
