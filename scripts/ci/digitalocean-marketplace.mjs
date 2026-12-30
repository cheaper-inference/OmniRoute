#!/usr/bin/env node
// Rebuild checks and submission for the OmniRoute DigitalOcean Marketplace 1-Click image.
//
// Env:
//   VERSION                stable release (X.Y.Z or vX.Y.Z) for guard, snapshots, submit and verify
//   IMAGE                  Docker repository for guard (default cheaperinference/omniroute)
//   MANIFEST_PATH          Packer manifest file for manifest
//   DIGITALOCEAN_API_TOKEN team API token for snapshots, smoke and submit
//   SKIP_EXISTING          "true" skips building a version whose snapshot was submitted, and fails
//                          when the version has a snapshot that no run submitted
//   KEEP                   number of newest snapshots to keep off the review list (default 3)
//   IMAGE_ID               numeric snapshot ID for smoke and submit
//   REGION                 smoke Droplet region (default nyc3)
//   SIZE                   smoke Droplet size (default s-2vcpu-4gb)
//   NAME                   smoke Droplet name (default omniroute-1click-smoke-<image ID>)
//   TIMEOUT_SECONDS        smoke polling budget (default 1200)
//   DO_MARKETPLACE_APP_ID  Vendor Portal listing ID for submit
//   REASON                 update reason for submit (default OmniRoute <version>)
//   OS_VERSION             optional OS version for submit
//   DRY_RUN                "true" prints the submit body without sending it
//   GITHUB_OUTPUT          optional file for command outputs
//   GITHUB_STEP_SUMMARY    optional file for command results
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { isIPv4 } from "node:net";
import { setTimeout as sleepFor } from "node:timers/promises";

import { createKeyPair, readCaddyLog } from "./digitalocean-caddy-log.mjs";

const DEFAULT_IMAGE = "cheaperinference/omniroute";
const DROPLETS_URL = "https://api.digitalocean.com/v2/droplets";
const KEYS_URL = "https://api.digitalocean.com/v2/account/keys";
const TAGS_URL = "https://api.digitalocean.com/v2/tags";
// Set on a snapshot once the Marketplace accepts it. The workflow submits only after the smoke test.
const SUBMITTED_TAG = "omniroute-submitted";
const SNAPSHOTS_URL = "https://api.digitalocean.com/v2/snapshots?";
const SNAPSHOT_PAGE_LIMIT = 10;
const APPS_URL = "https://api.digitalocean.com/api/v1/vendor-portal/apps";
const LISTING_URL = "https://marketplace.digitalocean.com/apps/omniroute";
const REQUEST_TIMEOUT_MS = 15_000;
const POLL_INTERVAL_MS = 5_000;
const REVIEW_BLOCK_PATTERNS = [
  /^\s*"?(?:pending|in[ _-]review)"?\s*$/i,
  /\bapp(?:lication)?(?:\s+(?:is|was|currently|already|in)){0,5}\s+(?:pending|in[ _-]review)\b/i,
  /\b(?:status|state)(?:\s+is)?[\s"':=]+(?:pending|in[ _-]review)\b/i,
  /\b(?:pending|in[ _-]review)\b['" ]{0,4}(?:status|state)\b/i,
];

export function normalizeVersion(value) {
  return /^v?(\d+\.\d+\.\d+)$/.exec(value ?? "")?.[1] || "";
}

function snapshotNumber(value) {
  const number = Number(value);
  if (!/^\d+$/.test(value ?? "") || !Number.isSafeInteger(number) || number < 1) {
    throw new Error("IMAGE_ID must be a positive snapshot ID within the safe integer range.");
  }
  return number;
}

export function snapshotIdFromManifest(manifest) {
  const builds = manifest?.builds;
  const artifact = Array.isArray(builds) ? builds.at(-1)?.artifact_id : undefined;
  const id = typeof artifact === "string" && /^[a-z0-9-]+:(\d+)$/.exec(artifact)?.[1];
  if (!id) throw new Error("The last Packer build must provide an artifact_id of region:snapshot.");
  snapshotNumber(id);
  return id;
}

export function submissionBody(env) {
  const imageId = snapshotNumber(env.IMAGE_ID);
  const version = normalizeVersion(env.VERSION);
  if (!version) throw new Error("VERSION must be a stable X.Y.Z release.");
  const body = { imageId, version, reasonForUpdate: env.REASON || `OmniRoute ${version}` };
  if (env.OS_VERSION) body.osVersion = env.OS_VERSION;
  return body;
}

function redact(text, token) {
  return token ? text.replaceAll(token, "[redacted]") : text;
}

function shortDetail(value, token) {
  return redact(String(value ?? ""), token)
    .replace(/[\p{Cc}\s]+/gu, " ")
    .trim()
    .slice(0, 350);
}

function errorDetail(error, token) {
  return shortDetail(error instanceof Error ? error.message : error, token);
}

function report(env, log, level, message, outputs = {}) {
  const line = redact(message, env.DIGITALOCEAN_API_TOKEN);
  const escaped = line.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
  log(level ? `::${level}::${escaped}` : line);
  return { exitCode: level === "error" ? 1 : 0, outputs, summary: [line] };
}

function defaultRun(command, args) {
  return spawnSync(command, args, { encoding: "utf8", shell: false, timeout: 30_000 });
}

function inspectDigest(run, image, tag) {
  const result = run("docker", [
    "buildx",
    "imagetools",
    "inspect",
    `${image}:${tag}`,
    "--format",
    "{{json .Manifest}}",
  ]);
  if (result.status !== 0) return "";
  try {
    const digest = JSON.parse(result.stdout)?.digest;
    return typeof digest === "string" && /^sha256:[a-f0-9]{64}$/.test(digest) ? digest : "";
  } catch {
    return "";
  }
}

export function guard(env, { run = defaultRun, log = console.log } = {}) {
  const version = normalizeVersion(env.VERSION);
  const skip = (reason) =>
    report(env, log, "notice", `Marketplace build skipped. ${reason}`, {
      proceed: false,
      version,
      digest: "",
    });
  if (!version) return skip("VERSION must be a stable X.Y.Z release.");

  const image = env.IMAGE || DEFAULT_IMAGE;
  const releaseDigest = inspectDigest(run, image, version);
  const latestDigest = inspectDigest(run, image, "latest");
  if (!releaseDigest || !latestDigest) return skip("Could not read both Docker tag digests.");
  if (releaseDigest !== latestDigest) return skip(`The :latest digest differs from :${version}.`);

  return report(env, log, "", `Marketplace build can proceed for OmniRoute ${version}.`, {
    proceed: true,
    version,
    digest: releaseDigest,
  });
}

function manifest(env, { log = console.log } = {}) {
  try {
    if (!env.MANIFEST_PATH) throw new Error("MANIFEST_PATH is required.");
    const builds = JSON.parse(fs.readFileSync(env.MANIFEST_PATH, "utf8"));
    const imageId = snapshotIdFromManifest(builds);
    return report(env, log, "", `Packer snapshot: ${imageId}.`, { image_id: imageId });
  } catch (error) {
    return report(env, log, "error", `Could not read Packer manifest. ${errorDetail(error)}`);
  }
}

function request(fetch, url, options = {}, timeout = REQUEST_TIMEOUT_MS) {
  return fetch(url, { ...options, redirect: "error", signal: AbortSignal.timeout(timeout) });
}

function apiOptions(token, method, body) {
  const headers = { Authorization: `Bearer ${token}` };
  if (body === undefined) return { method, headers };
  headers["Content-Type"] = "application/json";
  return { method, headers, body: JSON.stringify(body) };
}

function httpError(response, body, token) {
  const detail = shortDetail(body, token);
  return `HTTP ${response.status}${detail ? `: ${detail}` : ""}`;
}

export async function snapshots(env, { fetch = globalThis.fetch, log = console.log } = {}) {
  const token = env.DIGITALOCEAN_API_TOKEN;
  const version = normalizeVersion(env.VERSION);
  const keepValue = env.KEEP ?? "3";
  const keep = Number(keepValue);
  try {
    if (!token) throw new Error("DIGITALOCEAN_API_TOKEN is required for snapshots.");
    if (!version) throw new Error("VERSION must be a stable X.Y.Z release.");
    if (!/^\d+$/.test(keepValue) || !Number.isSafeInteger(keep) || keep < 1) {
      throw new Error("KEEP must be an integer of at least 1.");
    }

    const teamSnapshots = [];
    let url = `${SNAPSHOTS_URL}resource_type=droplet&per_page=200`;
    for (let page = 0; page < SNAPSHOT_PAGE_LIMIT; page++) {
      const response = await request(fetch, url, apiOptions(token, "GET"));
      if (response.status !== 200) {
        throw new Error(httpError(response, await response.text(), token));
      }
      const listing = await response.json();
      if (!Array.isArray(listing?.snapshots)) throw new Error("Response has no snapshots array.");
      for (const snapshot of listing.snapshots) {
        if (typeof snapshot?.name === "string" && snapshot.name.startsWith("omniroute-")) {
          teamSnapshots.push(snapshot);
        }
      }
      const next = listing.links?.pages?.next;
      if (typeof next !== "string" || !next.startsWith(SNAPSHOTS_URL)) break;
      url = next;
    }

    teamSnapshots.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
    const sameVersion = teamSnapshots.filter(({ name }) =>
      name.startsWith(`omniroute-${version}-`)
    );
    const skipExisting = env.SKIP_EXISTING === "true" && sameVersion.length > 0;
    const submitted = sameVersion.find(({ tags }) => tags?.includes(SUBMITTED_TAG));
    const found = (skipExisting && submitted) || sameVersion[0];
    const existing = shortDetail(found?.name, token);
    const older = teamSnapshots.slice(keep);
    if (skipExisting && !submitted) {
      // Skipping here would end the run green although nothing was tested or submitted.
      return report(
        env,
        log,
        "error",
        `OmniRoute ${version} already has snapshot ${existing} (ID ${shortDetail(found.id, token)}), ` +
          "but no run marked it as submitted. If the Vendor Portal shows it in review or published, " +
          `tag it ${SUBMITTED_TAG} instead of submitting again. Otherwise, dispatch the workflow ` +
          `with version=${version} to build and test again, and set submit=true to send it for review.`,
        { existing, older_count: older.length }
      );
    }
    const proceed = !skipExisting;
    const overview =
      `Found ${teamSnapshots.length} omniroute-* snapshots. Keeping the ${Math.min(keep, teamSnapshots.length)} newest (KEEP=${keep}). ` +
      "Older snapshots are listed for manual review. This workflow never deletes snapshots.";
    const result = report(
      env,
      log,
      proceed ? "" : "notice",
      proceed
        ? overview
        : `OmniRoute ${version} was already submitted with snapshot ${existing}. Skipping the build.`,
      { proceed, existing, older_count: older.length }
    );
    const olderLines = older.map(
      ({ name, id, created_at }) =>
        `- ${shortDetail(name, token)} (ID ${shortDetail(id, token)}, created ${shortDetail(created_at, token)})`
    );
    return { ...result, summary: [overview, ...olderLines] };
  } catch (error) {
    return report(
      env,
      log,
      "error",
      `Could not list DigitalOcean snapshots. ${errorDetail(error, token)}`
    );
  }
}

export async function verify(env, { fetch = globalThis.fetch, log = console.log } = {}) {
  const version = normalizeVersion(env.VERSION);
  if (!version) return report(env, log, "error", "VERSION must be a stable X.Y.Z release.");
  const token = env.DIGITALOCEAN_API_TOKEN;
  try {
    const response = await request(fetch, LISTING_URL);
    const html = await response.text();
    if (response.status !== 200) throw new Error(httpError(response, html, token));
    const listedVersion =
      /"custom_data":\{"version":"(\d+\.\d+\.\d+)"/.exec(html)?.[1] ??
      /<strong>Version<\/strong>\s{0,20}(?:<!-- -->\s{0,20})?(\d+\.\d+\.\d+)/.exec(html)?.[1];
    if (!listedVersion) throw new Error("Version not found in the listing.");

    const current = listedVersion === version;
    const message = `Marketplace listing shows OmniRoute ${listedVersion}`;
    return report(
      env,
      log,
      current ? "" : "warning",
      current ? `${message}.` : `${message}, expected ${version}.`,
      {
        listed_version: listedVersion,
        current,
      }
    );
  } catch (error) {
    return report(
      env,
      log,
      "warning",
      `Could not read the Marketplace listing version. ${errorDetail(error, token)}`,
      { listed_version: "", current: false }
    );
  }
}

function smokeConfiguration(env) {
  if (!env.DIGITALOCEAN_API_TOKEN) throw new Error("DIGITALOCEAN_API_TOKEN is required for smoke.");
  const image = snapshotNumber(env.IMAGE_ID);
  const seconds = Number(env.TIMEOUT_SECONDS || 1200);
  if (!Number.isSafeInteger(seconds * 1000) || seconds <= 0) {
    throw new Error("TIMEOUT_SECONDS must be positive with millisecond precision.");
  }
  return {
    body: {
      name: env.NAME || `omniroute-1click-smoke-${env.IMAGE_ID}`,
      region: env.REGION || "nyc3",
      size: env.SIZE || "s-2vcpu-4gb",
      image,
      tags: ["omniroute-1click-smoke"],
    },
    budget: seconds * 1000,
  };
}

async function createDroplet(fetch, token, body) {
  const response = await request(fetch, DROPLETS_URL, apiOptions(token, "POST", body));
  if (response.status !== 202) {
    throw new Error(
      `Could not create smoke Droplet. ${httpError(response, await response.text(), token)}`
    );
  }
  const id = (await response.json())?.droplet?.id;
  if (!Number.isSafeInteger(id) || id < 1) {
    // The Droplet may exist even though its ID could not be read, so name it for manual cleanup.
    throw new Error(
      `Create response has no valid Droplet ID. Delete the Droplet named ${body.name} if it exists.`
    );
  }
  return id;
}

async function deleteDroplet(fetch, token, url, id) {
  try {
    const response = await request(fetch, url, apiOptions(token, "DELETE"));
    if (response.status !== 204) {
      throw new Error(httpError(response, await response.text(), token));
    }
  } catch (error) {
    throw new Error(`Could not delete smoke Droplet ${id}. ${errorDetail(error, token)}`);
  }
}

/**
 * Register a temporary SSH key so a failed smoke test can read the Caddy journal. Returns nothing
 * when that is not possible: the smoke test must not depend on it.
 */
async function createSmokeKey(fetch, run, token, name, notes) {
  let pair;
  try {
    pair = createKeyPair(run, name);
    const body = { name, public_key: pair.publicKey };
    const response = await request(fetch, KEYS_URL, apiOptions(token, "POST", body));
    if (response.status !== 201) {
      throw new Error(httpError(response, await response.text(), token));
    }
    const id = (await response.json())?.ssh_key?.id;
    if (!Number.isSafeInteger(id) || id < 1) {
      throw new Error(
        `The response has no valid ID. Delete the SSH key named ${name} if it exists.`
      );
    }
    return { ...pair, id };
  } catch (error) {
    if (pair) fs.rmSync(pair.dir, { recursive: true, force: true });
    notes.push([
      "warning",
      `Could not create the temporary SSH key, so a failure would have no Caddy log. ${errorDetail(error, token)}`,
    ]);
  }
}

async function deleteSmokeKey(fetch, token, { id, dir }, notes) {
  try {
    const response = await request(fetch, `${KEYS_URL}/${id}`, apiOptions(token, "DELETE"));
    if (response.status !== 204) {
      throw new Error(httpError(response, await response.text(), token));
    }
  } catch (error) {
    notes.push([
      "warning",
      `Could not delete the temporary SSH key ${id}. Delete it in the DigitalOcean team. ${errorDetail(error, token)}`,
    ]);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function collectCaddyLog(run, ip, keyPair, token, notes) {
  const clean = (text) => shortDetail(String(text).replaceAll(ip, "[droplet-ip]"), token);
  try {
    for (const line of readCaddyLog({ run, ip, keyPair, clean })) notes.push(["", line]);
  } catch (error) {
    notes.push(["warning", `Could not read the Caddy log. ${clean(error.message)}`]);
  }
}

async function activePublicIp(fetch, token, url, timeout) {
  const response = await request(fetch, url, apiOptions(token, "GET"), timeout);
  if (response.status !== 200) {
    throw new Error(
      `Could not read smoke Droplet. ${httpError(response, await response.text(), token)}`
    );
  }
  const droplet = (await response.json())?.droplet;
  if (droplet?.status !== "active") return;
  const addresses = droplet.networks?.v4;
  if (!Array.isArray(addresses)) return;
  return addresses.find((address) => address?.type === "public" && isIPv4(address.ip_address))
    ?.ip_address;
}

// Returns "" when healthy, otherwise why the attempt failed. The reason ends up in the timeout
// message, which tells a missing certificate from a stack that never answered.
async function healthFailure(fetch, ip, timeout) {
  try {
    const response = await request(fetch, `https://${ip}/api/health`, {}, timeout);
    await response.body?.cancel();
    return response.status === 200 ? "" : `HTTP ${response.status}`;
  } catch (error) {
    // Cloud-init and certificate issuance can take several attempts before HTTPS is ready.
    const cause = error?.cause;
    return shortDetail(cause?.code || cause?.message || error?.message) || "request failed";
  }
}

async function poll(check, deadline, { sleep, now }, timeoutMessage) {
  let remaining = deadline - now();
  while (remaining > 0) {
    const result = await check(Math.min(REQUEST_TIMEOUT_MS, remaining));
    if (result) return result;
    remaining = deadline - now();
    if (remaining <= 0) break;
    await sleep(Math.min(POLL_INTERVAL_MS, remaining));
    remaining = deadline - now();
  }
  throw new Error(timeoutMessage());
}

// Creates the Droplet, waits for HTTPS and always tries to delete the Droplet.
async function runSmoke({ fetch, token, clock, run, notes }, { body, budget }, key) {
  const id = await createDroplet(fetch, token, key ? { ...body, ssh_keys: [key.id] } : body);
  const url = `${DROPLETS_URL}/${id}`;
  const problems = [];
  let ip;
  try {
    const deadline = clock.now() + budget;
    ip = await poll(
      (timeout) => activePublicIp(fetch, token, url, timeout),
      deadline,
      clock,
      () => `Timed out waiting for smoke Droplet ${id} to get an active public IPv4 address.`
    );
    let lastFailure = "no attempt finished";
    await poll(
      async (timeout) => {
        lastFailure = await healthFailure(fetch, ip, timeout);
        return lastFailure === "";
      },
      deadline,
      clock,
      () =>
        `Timed out waiting for HTTPS health on smoke Droplet ${id}. Last attempt: ${lastFailure}.`
    );
  } catch (error) {
    problems.push(errorDetail(error, token));
    if (ip && key) collectCaddyLog(run, ip, key, token, notes);
  }
  try {
    await deleteDroplet(fetch, token, url, id);
  } catch (error) {
    // First, because a Droplet left behind keeps costing money.
    problems.unshift(errorDetail(error, token));
  }
  if (problems.length > 0) throw new Error(problems.join(" "));
  return id;
}

export async function smoke(
  env,
  {
    fetch = globalThis.fetch,
    sleep = sleepFor,
    now = Date.now,
    log = console.log,
    run = defaultRun,
  } = {}
) {
  const token = env.DIGITALOCEAN_API_TOKEN;
  // Printed after the result, so the reason for a failure always comes first.
  const notes = [];
  let result;
  try {
    const configuration = smokeConfiguration(env);
    const key = await createSmokeKey(fetch, run, token, configuration.body.name, notes);
    try {
      const context = { fetch, token, clock: { sleep, now }, run, notes };
      const id = await runSmoke(context, configuration, key);
      result = report(env, log, "", `Smoke Droplet ${id} passed HTTPS health and was deleted.`);
    } catch (error) {
      result = report(env, log, "error", redact(error.message, token));
    } finally {
      if (key) await deleteSmokeKey(fetch, token, key, notes);
    }
  } catch (error) {
    result = report(env, log, "error", errorDetail(error, token));
  }
  for (const [level, message] of notes) report(env, log, level, message);
  return result;
}

/** Tag the snapshot so a later automatic run can tell it was submitted. */
async function markSubmitted(env, { fetch, log }) {
  const token = env.DIGITALOCEAN_API_TOKEN;
  try {
    // A tag must exist before it can be assigned. If this fails, the assignment reports why.
    const created = await request(
      fetch,
      TAGS_URL,
      apiOptions(token, "POST", { name: SUBMITTED_TAG })
    );
    await created.body?.cancel();
    const body = { resources: [{ resource_id: env.IMAGE_ID, resource_type: "image" }] };
    const url = `${TAGS_URL}/${SUBMITTED_TAG}/resources`;
    const response = await request(fetch, url, apiOptions(token, "POST", body));
    if (response.status !== 204) {
      throw new Error(httpError(response, await response.text(), token));
    }
  } catch (error) {
    report(
      env,
      log,
      "warning",
      `Could not tag snapshot ${env.IMAGE_ID} as ${SUBMITTED_TAG}. A repeated automatic run for this version will fail. ${errorDetail(error, token)}`
    );
  }
}

async function submissionResult(response, env, { fetch, log }, token) {
  const body = await response.text();
  if (response.status === 200) {
    const status = submissionStatus(body, token);
    const message = `Marketplace submission accepted. Status: ${status}.`;
    const result = report(env, log, "", message, { status });
    await markSubmitted(env, { fetch, log });
    return result;
  }
  if (response.status === 400 && REVIEW_BLOCK_PATTERNS.some((pattern) => pattern.test(body))) {
    return report(env, log, "warning", "Marketplace submission blocked by the current review.", {
      status: "blocked-by-review",
    });
  }
  return report(
    env,
    log,
    "error",
    `Marketplace submission failed. ${httpError(response, body, token)}`
  );
}

function submissionStatus(body, token) {
  try {
    const value = JSON.parse(body)?.status?.value;
    if (typeof value === "string") return shortDetail(value, token) || "unknown";
  } catch {
    // The update was accepted even if the response did not include a readable status.
  }
  return "unknown";
}

export async function submit(env, { fetch = globalThis.fetch, log = console.log } = {}) {
  const { DIGITALOCEAN_API_TOKEN: token, DO_MARKETPLACE_APP_ID: appId } = env;
  if (!token || !appId) {
    return report(
      env,
      log,
      "warning",
      "Marketplace submission skipped. Set DO_MARKETPLACE_TOKEN and DO_MARKETPLACE_APP_ID.",
      { status: "skipped" }
    );
  }
  try {
    if (!/^[A-Za-z0-9_-]{6,64}$/.test(appId)) throw new Error("Invalid DO_MARKETPLACE_APP_ID.");
    const body = submissionBody(env);
    if (env.DRY_RUN === "true") {
      return report(env, log, "", `Marketplace submission dry run. Body: ${JSON.stringify(body)}`, {
        status: "dry-run",
      });
    }
    const response = await request(fetch, `${APPS_URL}/${appId}`, apiOptions(token, "PATCH", body));
    return await submissionResult(response, env, { fetch, log }, token);
  } catch (error) {
    return report(env, log, "error", `Marketplace submission failed. ${errorDetail(error, token)}`);
  }
}

const commands = new Map(Object.entries({ guard, manifest, smoke, submit, snapshots, verify }));

if (process.argv[1] && fs.realpathSync(process.argv[1]) === import.meta.filename) {
  const env = process.env;
  const command = commands.get(process.argv[2]);
  const result = command
    ? await command(env)
    : report(
        env,
        console.log,
        "error",
        "Expected a command: guard, manifest, smoke, submit, snapshots or verify."
      );
  if (env.GITHUB_OUTPUT) {
    const outputs = Object.entries(result.outputs).map(([key, value]) => `${key}=${value}\n`);
    fs.appendFileSync(env.GITHUB_OUTPUT, outputs.join(""));
  }
  if (env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(env.GITHUB_STEP_SUMMARY, `${result.summary.join("\n")}\n`);
  }
  process.exitCode = result.exitCode;
}
