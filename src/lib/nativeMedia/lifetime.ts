import { acquireMediaActivity } from "./activity";

const timeouts = {
  staging: 5 * 60_000,
  active: 10 * 60_000,
  continuation: 30 * 60_000,
};

// The generation belongs to a phase. A queued idle callback cannot cancel an
// active stream, and a late tool response cannot revive a released selection.
export class MediaLifetime {
  expiresAt = 0;
  private timer: NodeJS.Timeout | undefined;
  private readonly releaseActivity = acquireMediaActivity();
  private closed = false;
  constructor(private readonly expire: () => void) {
    this.enter("staging");
  }
  enter(phase: keyof typeof timeouts) {
    if (this.closed) return;
    clearTimeout(this.timer);
    const delay = timeouts[phase];
    this.expiresAt = Date.now() + delay;
    const timer = setTimeout(() => {
      if (this.timer === timer && !this.closed) this.expire();
    }, delay);
    this.timer = timer.unref();
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    clearTimeout(this.timer);
    this.timer = undefined;
    this.releaseActivity();
  }
}
