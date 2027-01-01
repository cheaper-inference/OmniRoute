/**
 * Database module: AgentBridgeMappings
 * CRUD operations for agent_bridge_mappings table.
 */

import { backupDbFile } from "./backup";
import { getDbInstance } from "./core";
import type { AgentBridgeMappingRow } from "./_rowTypes";
import { writeMitmAlias } from "./repositories/sqliteMitmAliasRepository";

/** The agents whose mappings used to reach the proxy only through a `mitmAlias` copy. */
const MITM_ALIAS_AGENTS = new Set(["antigravity", "claude-code", "kiro"]);

export function getMappingsForAgent(agentId: string): AgentBridgeMappingRow[] {
  const db = getDbInstance();
  const rows = db
    .prepare(
      "SELECT agent_id, source_model, target_model, updated_at FROM agent_bridge_mappings WHERE agent_id = ? ORDER BY source_model ASC"
    )
    .all(agentId) as AgentBridgeMappingRow[];
  return rows;
}

/**
 * Replace the agent's mappings and, in the same transaction, its `mitmAlias` copy: a failure
 * of either write throws and leaves both as they were.
 */
export function setMappings(
  agentId: string,
  mappings: Array<{ source: string; target: string }>
): void {
  const db = getDbInstance();
  const now = new Date().toISOString();

  const deleteStmt = db.prepare("DELETE FROM agent_bridge_mappings WHERE agent_id = ?");
  const insertStmt = db.prepare(
    `INSERT INTO agent_bridge_mappings (agent_id, source_model, target_model, updated_at)
     VALUES (?, ?, ?, ?)`
  );
  const hasCopy = MITM_ALIAS_AGENTS.has(agentId);

  const runTransaction = db.transaction(() => {
    deleteStmt.run(agentId);
    for (const mapping of mappings) {
      insertStmt.run(agentId, mapping.source, mapping.target, now);
    }
    if (hasCopy) copyMappingsToMitmAlias(agentId);
  });

  runTransaction();
  if (hasCopy) backupDbFile("pre-write");
}

export function deleteMapping(agentId: string, source: string): void {
  const db = getDbInstance();
  db.prepare("DELETE FROM agent_bridge_mappings WHERE agent_id = ? AND source_model = ?").run(
    agentId,
    source
  );
}

/**
 * Copy the agent's mappings to its `mitmAlias` entry in key_value (#8656).
 *
 * The MITM proxy reads agent_bridge_mappings first and falls back to `mitmAlias`
 * (standaloneRouting.cjs::resolveMappedOverride). The copy must follow the table:
 * otherwise a mapping removed on the screen would still be found in the fallback.
 * Agents that never had a copy do not need one.
 */
function copyMappingsToMitmAlias(agentId: string): void {
  const rows = getMappingsForAgent(agentId);
  const mappings: Record<string, string> = {};
  for (const row of rows) {
    mappings[row.source_model] = row.target_model;
  }
  writeMitmAlias(agentId, mappings);
}
