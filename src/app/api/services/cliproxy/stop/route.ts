import { persistedStopResponse } from "@/app/api/services/_shared/persistedStopResponse";

export async function POST(): Promise<Response> {
  return persistedStopResponse("cliproxy");
}
