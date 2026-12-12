/**
 * @param combo - Combo name, strategy, and optional active state. An omitted `isActive`
 * means active, and only `false` means inactive.
 * @param labels - Localized labels for the active and inactive states.
 * @returns The combo name followed by its strategy and status in parentheses.
 */
export function formatComboOptionLabel(
  combo: { name: string; strategy: string; isActive?: boolean },
  labels: { active: string; inactive: string }
): string {
  const status = combo.isActive === false ? labels.inactive : labels.active;
  return `${combo.name} (${combo.strategy}, ${status})`;
}
