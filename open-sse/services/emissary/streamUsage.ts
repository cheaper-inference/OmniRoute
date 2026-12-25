/**
 * A stream's usage is recorded when the provider has finished. Only after that does the stream
 * handler check whether the client got an answer, and it turns an empty one into an error. So the
 * record waits here until the client's stream is over.
 */
import { currentEmissaryAttempt, type AttemptUsage } from "./scope.ts";

export function holdStreamUsage() {
  const attempt = currentEmissaryAttempt();
  let held: AttemptUsage | null = null;
  let clientDone = false;
  return {
    recordUsage(record: AttemptUsage): void {
      if (clientDone) attempt?.recordUsage(record);
      else held = record;
    },
    /** `onError` runs when the client gets an error in place of this answer. */
    discardOnError<Args extends unknown[], Result>(onError: (...args: Args) => Result) {
      return (...args: Args): Result => {
        held = null;
        return onError(...args);
      };
    },
    /** The client's stream ended, or the client left. A record can still come after that. */
    release(): void {
      clientDone = true;
      if (held) attempt?.recordUsage(held);
      held = null;
    },
  };
}
