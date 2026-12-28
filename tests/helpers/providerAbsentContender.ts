import { once } from "node:events";

import * as core from "../../src/lib/db/core.ts";
import * as providers from "../../src/lib/db/providers.ts";
core.getDbInstance();
// Widen the busy window so CI scheduling jitter cannot turn the forced contention into SQLITE_BUSY.
core.getDbInstance().pragma("busy_timeout = 5000");
process.send?.({ ready: true });
try {
  const [message] = await once(process, "message");
  process.send?.({ started: true });
  const connection = await providers.createProviderConnection({
    provider: "atomic-cross-process",
    authType: "apikey",
    name: String(message),
    apiKey: `synthetic-${message}`,
    createIfProviderAbsent: true,
  });
  process.send?.({ id: connection?.id });
} catch (error) {
  process.send?.({
    code: error && typeof error === "object" && "code" in error ? error.code : "unexpected",
  });
} finally {
  core.resetDbInstance();
  process.disconnect?.();
}
