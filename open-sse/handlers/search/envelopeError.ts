/**
 * A failure the provider reports inside an HTTP 200 answer. It carries the HTTP status the
 * failure stands for and never the upstream text.
 */
export class SearchEnvelopeError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`the provider answered with an error (${status})`);
    this.name = "SearchEnvelopeError";
    this.status = status;
  }
}

/** HTTP status of an envelope failure, or null when `error` is something else. */
export function envelopeErrorStatus(error: Error): number | null {
  if (error instanceof SearchEnvelopeError) return error.status;
  // AnySearch predates this class: its quota errors are 402 and everything else is 502.
  if (error.name !== "AnysearchSearchEnvelopeError") return null;
  return (error as { quota?: boolean }).quota === true ? 402 : 502;
}
