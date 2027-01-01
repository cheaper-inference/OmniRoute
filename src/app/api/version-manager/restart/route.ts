"use server";

import { parseVersionManagerToolRequest } from "../request";
import { versionManagerStartResponse } from "../startResponse";

export async function POST(request: Request) {
  const parsed = await parseVersionManagerToolRequest(request);
  if (parsed.ok === false) {
    return parsed.response;
  }

  return versionManagerStartResponse("restart");
}
