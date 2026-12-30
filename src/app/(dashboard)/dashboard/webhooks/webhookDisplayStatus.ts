import type { WebhookItem } from "./components/WebhookCard";

export function webhookDisplayStatus(
  wh: Pick<WebhookItem, "enabled" | "failure_count" | "last_status">
): "active" | "inactive" | "errored" {
  if (!wh.enabled) return "inactive";
  if (wh.failure_count > 0 || (wh.last_status !== null && wh.last_status >= 400)) return "errored";
  return "active";
}
