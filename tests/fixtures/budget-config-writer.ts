import { mock } from "node:test";
import { deleteBudget, setBudget } from "../../src/domain/costRules.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const [, , key, config, now] = process.argv;
mock.timers.enable({ apis: ["Date"], now: Number(now) });
try {
  if (config === "delete") deleteBudget(key);
  else setBudget(key, JSON.parse(config));
} finally {
  resetDbInstance();
}
