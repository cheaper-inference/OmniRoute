// This process-owned marker is evidence from an executor's known pre-send branch.
// An upstream status, body, or header cannot mark a response.
const definitelyUnsent = new WeakSet<Response>();

export function markDefinitelyUnsentProviderResponse(response: Response): Response {
  definitelyUnsent.add(response);
  return response;
}

export function isDefinitelyUnsentProviderResponse(response: Response): boolean {
  return definitelyUnsent.has(response);
}
