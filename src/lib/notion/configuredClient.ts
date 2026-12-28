import { createNotionClient } from "./api.ts";
import { getNotionToken } from "../db/notion.ts";

export function createConfiguredNotionClient() {
  const token = getNotionToken();
  if (!token)
    throw new Error(
      "Notion integration token not configured. Set it in Settings > Context Sources."
    );
  return createNotionClient(token);
}
