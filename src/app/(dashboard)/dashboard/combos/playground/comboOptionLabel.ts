export function formatComboOptionLabel(
  combo: { name: string; strategy: string; isActive?: boolean },
  labels: { active: string; inactive: string }
): string {
  const status = combo.isActive === false ? labels.inactive : labels.active;
  return `${combo.name} (${combo.strategy}, ${status})`;
}
