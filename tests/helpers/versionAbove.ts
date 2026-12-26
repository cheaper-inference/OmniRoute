/**
 * A version `steps` minor releases above `floor`. Tests that need "newer than the pinned
 * floor" derive it from the floor, so bumping the floor does not invalidate them.
 */
export function minorAbove(floor: string, steps: number): string {
  const [major, minor] = floor.split(".").map(Number);
  return `${major}.${minor + steps}.0`;
}
