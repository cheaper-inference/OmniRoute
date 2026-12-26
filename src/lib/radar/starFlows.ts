import { randomUUID } from "node:crypto";

import type { DeviceFlowStart } from "./starPass";

const MAX_FLOWS = 16;
const flows = new Map<string, { deviceCode: string; expiresAt: number }>();

export function createFlow(start: DeviceFlowStart, now: Date): string {
  for (const [id, flow] of flows) {
    if (flow.expiresAt <= now.getTime()) flows.delete(id);
  }
  if (flows.size === MAX_FLOWS) {
    const oldest = flows.keys().next();
    if (!oldest.done) flows.delete(oldest.value);
  }

  const id = randomUUID();
  flows.set(id, {
    deviceCode: start.deviceCode,
    expiresAt: now.getTime() + start.expiresInSeconds * 1000,
  });
  return id;
}

export function getFlow(flowId: string, now: Date): { deviceCode: string } | null {
  const flow = flows.get(flowId);
  if (!flow) return null;
  if (flow.expiresAt <= now.getTime()) {
    flows.delete(flowId);
    return null;
  }
  return { deviceCode: flow.deviceCode };
}

export function deleteFlow(flowId: string): void {
  flows.delete(flowId);
}

export function clearStarFlows(): void {
  flows.clear();
}
