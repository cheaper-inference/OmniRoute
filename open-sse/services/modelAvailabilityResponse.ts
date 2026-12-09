import type {
  ModelAvailabilityObservation,
  ModelAvailabilityScope,
} from "../utils/modelAvailabilityTypes.ts";

export type RecordObservation = (
  scope: ModelAvailabilityScope,
  observation: ModelAvailabilityObservation
) => void;
type AcceptedEvidence = {
  scope: ModelAvailabilityScope;
  startedAtMs: number;
  record: RecordObservation;
};
const acceptedEvidence = new WeakMap<Response, AcceptedEvidence>();

export function recordAcceptedModelResponse(response: Response, evidence: AcceptedEvidence): void {
  acceptedEvidence.set(response, evidence);
}

export function inheritModelAvailabilityEvidence(from: Response, to: Response): Response {
  const evidence = acceptedEvidence.get(from);
  if (evidence && from !== to) {
    acceptedEvidence.delete(from);
    acceptedEvidence.set(to, evidence);
  }
  return to;
}

export function acceptModelAvailabilityResponse(response: Response | null | undefined): void {
  if (!response) return;
  const evidence = acceptedEvidence.get(response);
  if (!evidence) return;
  acceptedEvidence.delete(response);
  evidence.record(evidence.scope, {
    kind: "accepted",
    startedAtMs: evidence.startedAtMs,
    observedAtMs: Date.now(),
  });
}
