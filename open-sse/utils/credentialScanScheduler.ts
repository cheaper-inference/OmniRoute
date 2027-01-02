import { CREDENTIAL_PATTERNS } from "./credentialPatterns.ts";
import {
  CredentialProtectionFailure,
  type CredentialScanResult,
  isCredentialProtectionFailure,
} from "./credentialProtectionTypes.ts";

// Pending queue and queue-residency bounds. Saturation fails closed with a fixed reason code:
// pre-dispatch callers turn it into the fixed 503 and log callers omit the body.
const MAX_PENDING_SCANS = 1024;
const MAX_QUEUE_WAIT_NS = 15_000_000_000n;

export class CredentialScanBudget {
  textUnits = 0;
  slots = 0;
  private work = 0;
  private dispatches = 0;
  private allocated = 0;
  private quantum = 0;
  /** Work time this scan spent running: CPU used, never more than the slice's own wall span. */
  private owned = 0;

  text(length: number): void {
    this.textUnits += length;
  }
  slot(): void {
    this.slots++;
  }

  step(units = 1): boolean {
    this.work += units;
    this.quantum += units;
    if (this.work > 128 * (this.textUnits + this.slots + 1))
      throw new CredentialProtectionFailure("budget_exceeded");
    if (this.quantum < 4096) return false;
    this.quantum = 0;
    this.checkTime();
    return true;
  }

  dispatch(): void {
    if (++this.dispatches > 8 * CREDENTIAL_PATTERNS.length * (this.slots + 1)) {
      throw new CredentialProtectionFailure("budget_exceeded");
    }
    this.checkTime();
  }

  allocate(slots: number): void {
    if (this.allocated + slots > 4 * this.textUnits + 16 * this.slots + 65536) {
      throw new CredentialProtectionFailure("budget_exceeded");
    }
    this.allocated += slots;
  }

  release(slots: number): void {
    this.allocated -= slots;
  }

  charge(milliseconds: number): void {
    this.owned += milliseconds;
    // Checked here as well as inside the walk, so a job that already overspent is stopped at its
    // slice boundary rather than finishing the work first.
    this.checkTime();
  }

  checkTime(): void {
    if (this.owned > 5000 + 500 * Math.ceil(this.textUnits / 1048576)) {
      throw new CredentialProtectionFailure("budget_exceeded");
    }
  }
}

type Cursor = Generator<void, CredentialScanResult, void>;
type Job = {
  budget: CredentialScanBudget | null;
  previous: Job | null;
  next: Job | null;
  cursor: Cursor | null;
  signal: AbortSignal | null;
  abort: (() => void) | null;
  resolve: ((result: CredentialScanResult) => void) | null;
  reject: ((error: unknown) => void) | null;
  queued: boolean;
  enqueuedAtNs: bigint;
};
type Queue = {
  head: Job | null;
  tail: Job | null;
  scheduled: boolean;
  pumping: boolean;
  count: number;
};
const QUEUE_KEY = Symbol.for("omniroute.credentialScanQueue");
const stores: typeof globalThis & { [QUEUE_KEY]?: Queue } = globalThis;
const queue: Queue = (stores[QUEUE_KEY] ??= {
  head: null,
  tail: null,
  scheduled: false,
  pumping: false,
  count: 0,
});

function append(job: Job): void {
  if (job.queued) return;
  job.queued = true;
  queue.count++;
  job.previous = queue.tail;
  job.next = null;
  if (queue.tail) queue.tail.next = job;
  else queue.head = job;
  queue.tail = job;
}

function remove(job: Job): void {
  if (!job.queued) return;
  job.queued = false;
  queue.count = Math.max(0, queue.count - 1);
  if (job.previous) job.previous.next = job.next;
  else if (queue.head === job) queue.head = job.next;
  if (job.next) job.next.previous = job.previous;
  else if (queue.tail === job) queue.tail = job.previous;
  job.previous = job.next = null;
}

function clear(job: Job): void {
  remove(job);
  if (job.abort) job.signal?.removeEventListener("abort", job.abort);
  job.cursor = null;
  job.signal = null;
  job.abort = null;
  job.resolve = null;
  job.reject = null;
  job.budget = null;
}

function schedule(): void {
  if (queue.scheduled || queue.pumping || !queue.head) return;
  queue.scheduled = true;
  setImmediate(pump);
}
function chargeJobSlice(
  job: Job,
  sliceStart: number,
  cpuStart: { user: number; system: number }
): void {
  if (!job.budget) return;
  // The smaller of CPU time and wall span: wall time includes OS preemption.
  const cpu = process.cpuUsage(cpuStart);
  const cpuMs = (cpu.user + cpu.system) / 1000;
  job.budget.charge(Math.min(cpuMs, performance.now() - sliceStart));
}

function jobFailureReason(job: Job, error: unknown): unknown {
  if (job.signal?.aborted) return job.signal.reason;
  return isCredentialProtectionFailure(error)
    ? error
    : new CredentialProtectionFailure("scan_error");
}

function runQueuedJob(job: Job): void {
  remove(job);
  if (process.hrtime.bigint() - job.enqueuedAtNs > MAX_QUEUE_WAIT_NS) {
    const reject = job.reject;
    clear(job);
    reject?.(new CredentialProtectionFailure("queue_timeout"));
    return;
  }
  if (!job.cursor) return;
  const sliceStart = performance.now();
  const cpuStart = process.cpuUsage();
  try {
    const result = job.cursor.next();
    chargeJobSlice(job, sliceStart, cpuStart);
    if (result.done) {
      const resolve = job.resolve;
      clear(job);
      resolve?.(result.value);
    } else if (job.cursor) {
      append(job);
    }
  } catch (error) {
    const reject = job.reject;
    const reason = jobFailureReason(job, error);
    clear(job);
    reject?.(reason);
  }
}

function pump(): void {
  queue.scheduled = false;
  queue.pumping = true;
  // Wall clock on purpose: the pump yields to timers and I/O even when slices bill CPU.
  const deadline = performance.now() + 4;
  try {
    do {
      const job = queue.head;
      if (!job || !job.cursor) break;
      runQueuedJob(job);
    } while (performance.now() < deadline);
  } finally {
    queue.pumping = false;
    schedule();
  }
}

export function scheduleCredentialScan(
  cursor: Cursor,
  signal: AbortSignal | null,
  budget: CredentialScanBudget | null = null
): Promise<CredentialScanResult> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }
    if (queue.count >= MAX_PENDING_SCANS) {
      reject(new CredentialProtectionFailure("queue_full"));
      return;
    }
    const job: Job = {
      budget,
      previous: null,
      next: null,
      cursor,
      signal,
      abort: null,
      resolve,
      reject,
      queued: false,
      enqueuedAtNs: process.hrtime.bigint(),
    };
    job.abort = () => {
      const reject = job.reject;
      const reason = job.signal?.reason;
      clear(job);
      reject?.(reason);
    };
    signal?.addEventListener("abort", job.abort, { once: true });
    append(job);
    schedule();
  });
}
