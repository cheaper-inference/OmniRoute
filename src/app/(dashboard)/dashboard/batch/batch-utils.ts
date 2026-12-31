import type { BatchRecord } from "@/lib/db/batches";
import type { FileRecord } from "@/lib/db/files";

interface BatchApiInput {
  id: string;
  endpoint: string;
  completion_window: string;
  status: BatchRecord["status"];
  input_file_id: string;
  output_file_id?: string | null;
  error_file_id?: string | null;
  created_at: number;
  in_progress_at?: number | null;
  expires_at?: number | null;
  finalizing_at?: number | null;
  completed_at?: number | null;
  failed_at?: number | null;
  expired_at?: number | null;
  cancelling_at?: number | null;
  cancelled_at?: number | null;
  request_counts?: {
    total?: number | null;
    completed?: number | null;
    failed?: number | null;
  } | null;
  metadata?: Record<string, unknown> | null;
  errors?: unknown;
  model?: string | null;
  usage?: unknown;
}

interface FileApiInput {
  id: string;
  filename: string;
  bytes: number;
  purpose: string;
  created_at: number;
  expires_at?: number | null;
}

export function mapBatchApiToRecord(b: BatchApiInput): BatchRecord {
  return {
    id: b.id,
    endpoint: b.endpoint,
    completionWindow: b.completion_window,
    status: b.status,
    inputFileId: b.input_file_id,
    outputFileId: b.output_file_id,
    errorFileId: b.error_file_id,
    createdAt: b.created_at,
    inProgressAt: b.in_progress_at,
    expiresAt: b.expires_at,
    finalizingAt: b.finalizing_at,
    completedAt: b.completed_at,
    failedAt: b.failed_at,
    expiredAt: b.expired_at,
    cancellingAt: b.cancelling_at,
    cancelledAt: b.cancelled_at,
    requestCountsTotal: b.request_counts?.total ?? 0,
    requestCountsCompleted: b.request_counts?.completed ?? 0,
    requestCountsFailed: b.request_counts?.failed ?? 0,
    metadata: b.metadata,
    errors: b.errors,
    model: b.model,
    usage: b.usage,
  };
}

export function mapFileApiToRecord(f: FileApiInput): FileRecord {
  return {
    id: f.id,
    filename: f.filename,
    bytes: f.bytes,
    purpose: f.purpose,
    createdAt: f.created_at,
    expiresAt: f.expires_at,
  };
}
