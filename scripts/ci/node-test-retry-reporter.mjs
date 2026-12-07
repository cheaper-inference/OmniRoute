// node:test reporter for scripts/ci/run-tests-with-retry.mjs: one JSON line per event the
// retry decision needs. The runner passes it with a file as --test-reporter-destination;
// under --test-force-exit Node waits for that file to close before it exits.
export default async function* testRetryReporter(source) {
  for await (const { type, data } of source) {
    if (type === "test:fail" || type === "test:pass") {
      yield JSON.stringify({
        event: type === "test:fail" ? "fail" : "pass",
        // file: where test() was called. entryFile: the test file the runner started.
        file: data.file,
        entryFile: data.entryFile,
        name: data.name,
        line: data.line,
        column: data.column,
        type: data.details?.type,
        failureType: data.details?.error?.failureType,
        skip: data.skip !== undefined,
        todo: data.todo !== undefined,
      }) + "\n";
    } else if (type === "test:summary" && data.file === undefined) {
      // The run-wide summary is the last event: its line proves the runner reached the end.
      const { failed, cancelled } = data.counts ?? {};
      yield JSON.stringify({
        event: "summary",
        success: data.success,
        counts: { failed, cancelled },
      }) + "\n";
    }
  }
}
