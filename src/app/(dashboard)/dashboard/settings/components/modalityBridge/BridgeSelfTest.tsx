"use client";

import { useState } from "react";

import Button from "@/shared/components/Button";

type BridgeMeta = Record<string, unknown> | null;
type Bridge = "vision-bridge" | "audio-bridge";

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : null;
}

function findBridgeMeta(value: unknown, bridge: Bridge): BridgeMeta {
  const body = asRecord(value);
  if (!Array.isArray(body?.results)) return null;
  for (const entry of body.results) {
    const result = asRecord(entry);
    if (result?.guardrail === bridge) return asRecord(result.meta);
  }
  return null;
}

function readErrorMessage(value: unknown): string | null {
  const body = asRecord(value);
  const error = asRecord(body?.error);
  return typeof error?.message === "string" ? error.message : null;
}

export default function BridgeSelfTest({
  bridge,
  createInput,
  disabledGuardrails,
  label,
  formatResult,
  formatError,
}: {
  bridge: Bridge;
  createInput: () => unknown;
  disabledGuardrails: string[];
  label: (running: boolean) => string;
  formatResult: (meta: BridgeMeta) => string;
  formatError: (message: string) => string;
}) {
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const runTest = async () => {
    setRunning(true);
    setResult(null);
    try {
      const response = await fetch("/api/guardrails/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: createInput(),
          disabledGuardrails,
        }),
      });
      const body: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(readErrorMessage(body) ?? `HTTP ${response.status}`);
      }

      setResult(formatResult(findBridgeMeta(body, bridge)));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setResult(formatError(message));
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        variant="outline"
        size="sm"
        icon="play_arrow"
        loading={running}
        disabled={running}
        onClick={() => void runTest()}
      >
        {label(running)}
      </Button>
      {result && (
        <p className="text-xs text-text-muted" role="status">
          {result}
        </p>
      )}
    </div>
  );
}
