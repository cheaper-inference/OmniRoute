import {
  isFreeTierProviderRows,
  locateFreeTierProviderTable,
  renderFreeTierProviderTable,
} from "../../docs/freeTierProviderTable.mjs";

export function buildFreeTierProviderTableCheck(rows) {
  const label = "Per-provider free-tier table (live catalog)";
  const absent = rows === undefined;
  const expected = isFreeTierProviderRows(rows) ? renderFreeTierProviderTable(rows) : null;

  function compare(content) {
    // Snapshots created before the provider rows fact have no table to compare against.
    if (absent) return { ok: true, detail: "no code.freeTierProviderRows fact; table skipped" };
    if (expected === null) {
      return {
        ok: false,
        detail:
          "invalid code.freeTierProviderRows: expected an array of rows with six string cells",
      };
    }
    const { start, end, error } = locateFreeTierProviderTable(content);
    if (error) return { ok: false, detail: error };
    if (content.slice(start, end) === expected) {
      return { ok: true, detail: `table matches ${rows.length} catalog provider rows` };
    }
    return {
      ok: false,
      detail: "provider table differs from code.freeTierProviderRows",
      edit: { start, end, to: expected },
    };
  }

  return {
    label,
    claimId: "free-tier-provider-table",
    actual: absent ? null : "catalog provider rows",
    docKey: "per-provider free-tier table",
    files: ["docs/reference/FREE_TIERS.md"],
    scope: "derived",
    strict: true,
    requireClaim: true,
    validate(content) {
      const { ok, detail } = compare(content);
      return { ok, detail };
    },
    extract(content) {
      if (expected === null) return [];
      const { start, end, error } = locateFreeTierProviderTable(content);
      if (error) return [];
      const text = content.slice(start, end);
      return [{ start, end, text, value: text }];
    },
    plan(content) {
      const { ok, detail, edit } = compare(content);
      return { edits: edit ? [edit] : [], manual: ok || edit ? [] : [detail] };
    },
  };
}
