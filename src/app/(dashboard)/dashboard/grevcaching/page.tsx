"use client";

import { useState } from "react";
import RolloverReport from "../analytics/RolloverReport";

export default function GrevCachingPage() {
  const [since, setSince] = useState("24h");
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-5 p-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">GrevCaching</h1>
          <p className="mt-1 text-sm text-text-muted">
            Keep recent messages in context and let the model retrieve older turns when needed.
          </p>
        </div>
        <select
          className="rounded-lg border border-border bg-bg-card px-3 py-2 text-sm"
          aria-label="Report period"
          value={since}
          onChange={(e) => setSince(e.target.value)}
        >
          <option value="24h">Last 24 hours</option>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="all">All retained requests</option>
        </select>
      </header>
      <RolloverReport since={since} manage />
    </main>
  );
}
