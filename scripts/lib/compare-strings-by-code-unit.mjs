/** Compare strings in the default sort order, by UTF-16 code unit. */
export function compareStringsByCodeUnit(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
