type Choice = { index?: unknown } | null | undefined;

function hasIndex(choice: Choice): choice is { index: number } {
  return typeof choice?.index === "number" && Number.isFinite(choice.index);
}

/**
 * Reserve explicit indexes before filling gaps, even when a later choice owns index zero.
 * An unindexed choice can only be tracked by position within a frame. Providers that
 * reorder choices or send them separately need to supply their indexes.
 */
export function resolveChoiceIndexes(choices: readonly Choice[]): number[] | undefined {
  if (choices.length < 2 || choices.every(hasIndex)) return;

  const used = new Set<number>();
  for (const choice of choices) {
    if (hasIndex(choice)) used.add(choice.index);
  }
  let next = 0;
  return choices.map((choice, position) => {
    if (hasIndex(choice)) return choice.index;
    if (used.has(position)) {
      while (used.has(next)) next++;
      position = next++;
    }
    used.add(position);
    return position;
  });
}
