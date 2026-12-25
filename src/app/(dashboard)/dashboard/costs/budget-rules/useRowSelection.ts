import { useState } from "react";
import type { PersonRow } from "./helpers";

/** Checkbox selection over the people of the current page, keyed by key id. */
export function useRowSelection(rows: PersonRow[]) {
  const [selected, setSelected] = useState<Record<string, PersonRow>>({});
  const toggle = (row: PersonRow) =>
    setSelected((cur) => {
      const next = { ...cur };
      if (next[row.keyId]) delete next[row.keyId];
      else next[row.keyId] = row;
      return next;
    });
  const allOnPage = rows.length > 0 && rows.every((r) => selected[r.keyId]);
  const togglePage = () =>
    setSelected((cur) => {
      const next = { ...cur };
      for (const r of rows) {
        if (allOnPage) delete next[r.keyId];
        else next[r.keyId] = r;
      }
      return next;
    });
  return { selected, setSelected, toggle, allOnPage, togglePage };
}
