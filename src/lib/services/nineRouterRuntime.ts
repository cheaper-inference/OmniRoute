import { getOrCreateApiKey } from "@/lib/services/apiKey";
import { getSupervisor } from "@/lib/services/registry";

/** Capture the current port before starting the per-request lookup, without adding an await. */
export function readNineRouterRuntime() {
  const supervisor = getSupervisor("9router");
  const status = supervisor?.getStatus();
  if (!supervisor || status?.state !== "running") {
    return { running: false, stateLabel: status?.state ?? "unknown" } as const;
  }
  const port = status.port;
  const baseUrl = `http://127.0.0.1:${port}`;
  return { running: true, port, baseUrl, pendingApiKey: getOrCreateApiKey("9router") } as const;
}
