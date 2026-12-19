"use client";

import { useState } from "react";
import { Card, Toggle } from "@/shared/components";
import { useServiceStatus } from "../hooks/useServiceStatus";

const endpoints = {
  autoStart: "auto-start",
  autoRestartAdopted: "auto-restart-adopted",
} as const;

export default function ServiceFlagToggle({
  name,
  flag,
  label,
  description,
}: {
  name: string;
  flag: keyof typeof endpoints;
  label: string;
  description: string;
}) {
  const { data, mutate } = useServiceStatus(name);
  const [pending, setPending] = useState(false);

  async function handleToggle(enabled: boolean) {
    setPending(true);
    try {
      await fetch(`/api/services/${name}/${endpoints[flag]}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled }),
      });
      mutate();
    } finally {
      setPending(false);
    }
  }

  return (
    <Card padding="md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium">{label}</p>
          <p className="text-xs text-text-muted mt-0.5">{description}</p>
        </div>
        <Toggle
          ariaLabel={label}
          checked={data?.[flag] ?? false}
          onChange={handleToggle}
          disabled={pending || !data}
        />
      </div>
    </Card>
  );
}
