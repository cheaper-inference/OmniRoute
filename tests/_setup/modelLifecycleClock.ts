// Fixes the day on which the suite reads model shutdown dates.
//
// The lifecycle policy refuses a model from its shutdown date on. Over a thousand test files name
// models such as gpt-4o without testing that policy, and they would all turn red on the day the
// vendor retires the model. The day also stays put when a test fakes `Date`, so moving the clock
// a month ahead does not run into a shutdown.
//
// A test of the policy passes its own `asOf`, or calls `__setModelLifecycleClockForTests(null)`
// to read `Date` again.
import { __setModelLifecycleClockForTests } from "../../open-sse/services/modelLifecycle.ts";

const SUITE_DAY = Date.UTC(2026, 8, 1);

__setModelLifecycleClockForTests(() => SUITE_DAY);
