import { resolveCallLogRetentionDays } from "@/lib/usage/callLogRetention";
import { getDbInstance, isBuildPhase, isCloud } from "./core";

const DAY_MS = 86_400_000;

export function activityRetentionCutoff(now: number): number {
  return now - resolveCallLogRetentionDays() * DAY_MS;
}

export function linkOrchestrationActivityCallLog(
  callLogId: string,
  requestId: string,
  ownerId: string
): void {
  if (isCloud || isBuildPhase) return;
  getDbInstance()
    .prepare(
      `INSERT OR IGNORE INTO orchestration_activity_call_logs (call_log_id, request_id)
       SELECT logs.id, activity.request_id FROM orchestration_activity_requests AS activity
       JOIN call_logs AS logs ON logs.id = ?
       WHERE activity.request_id = ? AND activity.owner_id = ?`
    )
    .run(callLogId, requestId, ownerId);
}

export function getCallLogOrchestrationActivityId(callLogId: string): string | undefined {
  if (isCloud || isBuildPhase) return undefined;
  try {
    const row = getDbInstance()
      .prepare(
        `SELECT a.request_id FROM orchestration_activity_call_logs l
       JOIN orchestration_activity_requests a ON a.request_id = l.request_id
       WHERE l.call_log_id = ? AND a.started_at >= ?`
      )
      .get(callLogId, activityRetentionCutoff(Date.now())) as { request_id: string } | undefined;
    return row?.request_id;
  } catch {
    return undefined;
  }
}
