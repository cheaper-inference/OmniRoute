/** Deliver observations without delaying the transport or propagating observer failures. */
export function notifyAcpObserver<T>(
  observer: ((value: T) => unknown) | undefined,
  update: T,
  onFailure?: () => void
): void {
  if (!observer) return;
  const reportFailure = () => {
    try {
      onFailure?.();
    } catch {
      // A diagnostics failure must also stay out of the transport.
    }
  };
  try {
    void Promise.resolve(observer(update)).catch(reportFailure);
  } catch {
    reportFailure();
  }
}
