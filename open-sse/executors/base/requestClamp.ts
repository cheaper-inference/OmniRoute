import { HTTP_STATUS } from "../../config/constants.ts";

/** Only inspect validation errors for requests with an object body to clamp. */
export function isRequestClampCandidate(response: Response, body: unknown): boolean {
  return (
    (response.status === HTTP_STATUS.BAD_REQUEST ||
      response.status === HTTP_STATUS.UNPROCESSABLE_ENTITY) &&
    body !== null &&
    typeof body === "object"
  );
}

export function skippedRequestClamp(response: Response, body: unknown) {
  return { response, body, retried: false as const, attempted: false as const };
}
