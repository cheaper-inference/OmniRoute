// node:test reporter for scripts/ci/run-tests-with-retry.mjs: one JSON line per event the
// retry decision needs. The runner passes it with a file as --test-reporter-destination;
// under --test-force-exit Node waits for that file to close before it exits.
export default async function* testRetryReporter(source) {
  const passed = new Set();
  for await (const { type, data } of source) {
    if (type === "test:fail") {
      yield JSON.stringify({
        event: "fail",
        file: data.file,
        name: data.name,
        line: data.line,
        column: data.column,
        failureType: data.details?.error?.failureType,
      }) + "\n";
    } else if (type === "test:pass" && data.file && !passed.has(data.file)) {
      passed.add(data.file);
      yield JSON.stringify({ event: "pass", file: data.file }) + "\n";
    } else if (type === "test:summary" && data.file === undefined) {
      // The run-wide summary is the last event: its line proves the runner reached the end.
      yield JSON.stringify({ event: "summary", success: data.success }) + "\n";
    }
  }
}
