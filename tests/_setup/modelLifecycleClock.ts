// Fixes the day on which the suite reads model shutdown dates.
//
// The lifecycle policy refuses a model from its shutdown date on. Over a thousand test files name
// models such as gpt-4o without testing that policy, and they would all turn red on the day the
// vendor retires the model. A test that fakes `Date` still gets the date it chose, and a test of
// one row passes its own `asOf`.
import { __setModelLifecycleClockForTests } from "../../open-sse/services/modelLifecycle.ts";

const SUITE_DAY = Date.UTC(2026, 8, 1);
const realNow = Date.now;

__setModelLifecycleClockForTests(() => (Date.now === realNow ? SUITE_DAY : Date.now()));
