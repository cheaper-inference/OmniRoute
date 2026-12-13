export { abortable } from "@omniroute/open-sse/utils/abortable.ts";

export function deadline(parent: AbortSignal, milliseconds: number) {
  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(new DOMException("Validation timed out", "TimeoutError")),
    milliseconds
  );
  timer.unref();
  return { signal: AbortSignal.any([parent, controller.signal]), clear: () => clearTimeout(timer) };
}
