import { serviceStopResponse } from "@/app/api/services/_shared/stopRoute";

export async function POST(): Promise<Response> {
  return serviceStopResponse("llmlingua");
}
