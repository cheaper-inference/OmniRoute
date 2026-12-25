import { handleStrictTranscription, OPTIONS as transcriptionOptions } from "../route";

export const maxDuration = 300;

export async function POST(request: Request) {
  return handleStrictTranscription(request);
}

export async function OPTIONS() {
  return transcriptionOptions();
}
