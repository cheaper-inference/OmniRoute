import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { CORE_SCHEMA, load, mergeTag } from "js-yaml";

const read = (path) => readFileSync(new URL(`../../../${path}`, import.meta.url), "utf8");

function assertStartPeriod(duration, location) {
  const match = typeof duration === "string" && /^(\d+(?:\.\d+)?)([sm])$/.exec(duration);
  assert.ok(match, `${location} must declare a start period in seconds or minutes`);
  const [, amount, unit] = match;
  const seconds = Number(amount) * (unit === "m" ? 60 : 1);
  assert.ok(seconds >= 180, `${location} uses ${duration}, expected at least 180s`);
}

for (const path of ["Dockerfile", "Dockerfile.bun"]) {
  test(`${path} gives every healthcheck at least 180s to start`, () => {
    const dockerfile = read(path).replace(/\\\r?\n/g, " ");
    const healthchecks = [...dockerfile.matchAll(/^[ \t]*HEALTHCHECK\b((?:[ \t]+--\S+)*)/gim)];
    assert.ok(healthchecks.length > 0, `${path} must declare a HEALTHCHECK`);

    for (const [, flags] of healthchecks) {
      const options = flags.trim().split(/\s+/);
      const startPeriod = options.find((option) => option.startsWith("--start-period="));
      assertStartPeriod(startPeriod?.slice("--start-period=".length), path);
      for (const option of ["--interval=30s", "--timeout=5s", "--retries=3"]) {
        assert.ok(options.includes(option), `${path} HEALTHCHECK must retain ${option}`);
      }
    }
  });
}

for (const path of [
  "docker-compose.yml",
  "docker-compose.prod.yml",
  "docker-compose.selfhost.yml",
  "contrib/vps/compose.yaml",
]) {
  test(`${path} gives each OmniRoute app healthcheck at least 180s to start`, () => {
    const { services } = load(read(path), { schema: CORE_SCHEMA.withTags(mergeTag) });
    const appServices = Object.entries(services).filter(([, service]) => {
      const command = service.healthcheck?.test;
      return /\bhealthcheck\.mjs\b/.test(Array.isArray(command) ? command.join(" ") : command);
    });
    assert.ok(appServices.length > 0, `${path} must have a service that runs healthcheck.mjs`);

    for (const [name, service] of appServices) {
      assertStartPeriod(service.healthcheck.start_period, `${path} service ${name}`);
    }
  });
}
