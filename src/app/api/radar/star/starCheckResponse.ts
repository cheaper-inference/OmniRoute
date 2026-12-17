import type { StarVerify } from "@/lib/radar/starPass";

import { starJson } from "./starRequest";

export function starCheckResponse(result: StarVerify) {
  if (result.state === "unlocked") {
    return starJson({ state: result.state, login: result.login, expiresAt: result.expiresAt });
  }
  return starJson(result);
}
