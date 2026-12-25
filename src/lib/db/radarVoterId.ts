import { randomBytes } from "node:crypto";

import { getDbInstance } from "./core";

/** Read the installation's voter ID without creating one during opt-out. */
export function readRadarVoterId(): string | null {
  const row = getDbInstance()
    .prepare<{ voterId: string }>("SELECT voter_id AS voterId FROM radar_voter_id WHERE id = 1")
    .get();
  return row?.voterId ?? null;
}

export function getRadarVoterId(): string {
  const existing = readRadarVoterId();
  if (existing) return existing;

  const db = getDbInstance();
  return db.transaction(() => {
    db.prepare(
      "INSERT INTO radar_voter_id (id, voter_id) VALUES (1, ?) ON CONFLICT(id) DO NOTHING"
    ).run(randomBytes(32).toString("base64url"));
    return readRadarVoterId()!;
  })();
}

export function clearRadarVoterId(): void {
  getDbInstance().prepare("DELETE FROM radar_voter_id WHERE id = 1").run();
}
