import { useCallback, useLayoutEffect, useRef } from "react";

export function useApiKeyDialogSession(provider: string | undefined, isOpen: boolean) {
  const generation = useRef(0);
  useLayoutEffect(() => {
    return () => {
      generation.current += 1;
    };
  }, [provider, isOpen]);

  return useCallback(() => {
    const started = generation.current;
    return () => started === generation.current;
  }, []);
}
