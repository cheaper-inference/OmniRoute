import type { Task } from "./task.js";

type Route = { model: string };

// Delegation is a native, read-only helper for the launch's direct model.
// Never resume a task saved earlier under a gateway profile.
export function selectedRoute(model: string): Route {
  return { model };
}

export function matchesRoute(task: Task, route: Route): boolean {
  return (
    route.model === task.model &&
    route.model === (task.route ?? task.model) &&
    task.bindingId === undefined &&
    task.profileSelector === undefined
  );
}
