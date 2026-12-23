import { CREDENTIAL_PATTERNS } from "./credentialPatterns.ts";
import {
  CredentialProtectionFailure,
  type CredentialScanResult,
} from "./credentialProtectionTypes.ts";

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
      throw new CredentialProtectionFailure();
    if (this.quantum < 4096) return false;
    this.quantum = 0;
    this.checkTime();
    return true;
  }

  dispatch(): void {
    if (++this.dispatches > 8 * CREDENTIAL_PATTERNS.length * (this.slots + 1)) {
      throw new CredentialProtectionFailure();
    }
    this.checkTime();
  }

  allocate(slots: number): void {
    if (this.allocated + slots > 4 * this.textUnits + 16 * this.slots + 65536) {
      throw new CredentialProtectionFailure();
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
      throw new CredentialProtectionFailure();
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
};
type Queue = { head: Job | null; tail: Job | null; scheduled: boolean; pumping: boolean };
const QUEUE_KEY = Symbol.for("omniroute.credentialScanQueue");
const stores: typeof globalThis & { [QUEUE_KEY]?: Queue } = globalThis;
const queue: Queue = (stores[QUEUE_KEY] ??= {
  head: null,
  tail: null,
  scheduled: false,
  pumping: false,
});

function append(job: Job): void {
  job.previous = queue.tail;
  if (queue.tail) queue.tail.next = job;
  else queue.head = job;
  queue.tail = job;
}

function remove(job: Job): void {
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
}

function schedule(): void {
  if (queue.scheduled || queue.pumping || !queue.head) return;
  queue.scheduled = true;
  setImmediate(pump);
}

function pump(): void {
  queue.scheduled = false;
  queue.pumping = true;
  // Wall clock on purpose: the pump yields to timers and I/O on schedule even when slices bill CPU.
  const deadline = performance.now() + 4;
  try {
    do {
      const job = queue.head;
      if (!job || !job.cursor) break;
      remove(job);
      const sliceStart = performance.now();
      const cpuStart = process.cpuUsage();
      try {
        const result = job.cursor.next();
        if (job.budget) {
          // Take the smaller of CPU time and wall span: wall time includes OS preemption by other
          // processes, while process.cpuUsage() also counts worker threads doing unrelated work.
          const cpu = process.cpuUsage(cpuStart);
          const cpuMs = (cpu.user + cpu.system) / 1000;
          job.budget.charge(Math.min(cpuMs, performance.now() - sliceStart));
        }
        if (result.done) {
          const resolve = job.resolve;
          clear(job);
          resolve?.(result.value);
        } else if (job.cursor) append(job);
      } catch {
        const reject = job.reject;
        const reason = job.signal?.aborted ? job.signal.reason : new CredentialProtectionFailure();
        clear(job);
        reject?.(reason);
      }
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
    const job: Job = {
      budget,
      previous: null,
      next: null,
      cursor,
      signal,
      abort: null,
      resolve,
      reject,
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
