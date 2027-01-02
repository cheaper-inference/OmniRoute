import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path: string) => readFileSync(path, "utf8");

test("the home blocks keep their spacing and the usage cards share one gap", () => {
  const client = read("src/app/(dashboard)/dashboard/HomePageClient.tsx");
  const widgets = read("src/app/(dashboard)/home/HomeUsageWidgets.tsx");

  assert.match(client, /if \(loading\) \{\s*return \(\s*<div className="flex flex-col gap-8">/);
  assert.match(
    client,
    /const currentEndpoint = baseUrl;\s*return \(\s*<div className="flex flex-col gap-8">/
  );

  assert.match(
    widgets,
    /<section className="grid grid-cols-1 gap-3 lg:grid-cols-\[2fr_1fr\]"/,
    "usage section: stats and quota column"
  );
  assert.doesNotMatch(widgets, /gap-y-2|gap-x-3/, "no mixed row and column gaps");
  assert.doesNotMatch(widgets, /content-start gap-2/, "stats grid uses the shared gap");
  assert.doesNotMatch(widgets, /grid-cols-2 gap-2/, "stat cards use the shared gap");
});

test("the topology map and the recent requests keep their height", () => {
  const topology = read("src/app/(dashboard)/home/ProviderTopology.tsx");
  const recent = read("src/app/(dashboard)/home/HomeRecentRequests.tsx");

  assert.match(topology, /containerClass =\s*"h-\[300px\] [^"]*sm:h-\[420px\]"/);
  assert.match(recent, /<Card[^>]*className="[^"]*h-\[300px\] sm:h-\[420px\]"/);
});
