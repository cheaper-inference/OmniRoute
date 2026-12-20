import { getDbInstance } from "./core";
import { lookupSavingsRoute } from "./cheaperInferenceRouteStore";

export function getSavingsRoute(provider: string, model: string) {
  return lookupSavingsRoute(getDbInstance(), provider, model);
}
