// The callable factory is sharp's default export; `typeof import("sharp")` is the
// module namespace and is not callable under this tsconfig (TS2349).
export type SharpModule = (typeof import("sharp"))["default"];

// Each normalizer caches its own first attempt, including an unavailable native binary.
export function createSharpLoader() {
  let pending: Promise<SharpModule | null> | undefined;
  return () => {
    pending ??= import("sharp").then((m) => (m.default ?? m) as SharpModule).catch(() => null);
    return pending;
  };
}
