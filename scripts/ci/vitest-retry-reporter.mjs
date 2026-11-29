// Vitest reporter for omni-queue candidates, where the suite runs with --retry=1: prints the
// annotations scripts/ci/run-tests-with-retry.mjs prints for the node:test suites.
import { annotation } from "./run-tests-with-retry.mjs";

export default class RetryAnnotationsReporter {
  #failedTwice = [];
  #flaky = [];

  onTestCaseResult(testCase) {
    const { flaky, retryCount } = testCase.diagnostic() ?? {};
    const entry = { file: testCase.module.relativeModuleId, name: testCase.fullName };
    if (flaky) this.#flaky.push(entry);
    // retryCount is 0 for a test Vitest did not repeat: that one failed once.
    else if (testCase.result().state === "failed" && retryCount > 0) this.#failedTwice.push(entry);
  }

  // After the run, so the lines are not mixed into another reporter's output.
  onTestRunEnd() {
    for (const entry of this.#failedTwice)
      console.log(annotation("error", "Test failed twice", entry));
    for (const entry of this.#flaky)
      console.log(annotation("warning", "Flaky test (passed on retry)", entry));
  }
}
