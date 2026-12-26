import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Isolate DATA_DIR before importing ipFilter: since #6131 the filter lazily
// loads/persists its config to the DB, so an un-isolated run would touch the
// real ~/.omniroute DB (side-effect + WAL-lock flake). Pin a throwaway dir.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ipfilter-unit-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const {
  checkIP,
  configureIPFilter,
  tempBanIP,
  removeTempBan,
  addToBlacklist,
  removeFromBlacklist,
  addToWhitelist,
  removeFromWhitelist,
  getIPFilterConfig,
  checkRequestIP,
  resetIPFilter,
} = await import("../../open-sse/services/ipFilter.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  resetIPFilter();
});

// ─── Disabled ───────────────────────────────────────────────────────────────

test("disabled: allows all IPs", () => {
  assert.equal(checkIP("1.2.3.4").allowed, true);
});

// ─── Blacklist Mode ─────────────────────────────────────────────────────────

test("blacklist: blocks blacklisted IP", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["1.2.3.4"] });
  assert.equal(checkIP("1.2.3.4").allowed, false);
  assert.equal(checkIP("5.6.7.8").allowed, true);
});

test("blacklist: CIDR match", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["192.168.1.0/24"] });
  assert.equal(checkIP("192.168.1.100").allowed, false);
  assert.equal(checkIP("192.168.2.1").allowed, true);
});

test("blacklist: wildcard match", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["10.0.*.*"] });
  assert.equal(checkIP("10.0.1.1").allowed, false);
  assert.equal(checkIP("10.1.0.1").allowed, true);
});

// ─── IPv6 ───────────────────────────────────────────────────────────────────
// The list is judged against the real peer address, which is IPv6 whenever the
// client (or the reverse proxy in front of the instance) connects over IPv6.
// A CIDR entry used to match nothing at all: `matchesCIDR` bailed on any mask
// above 32 and `ipToNum` required four dotted parts.

test("blacklist: IPv6 literal match", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["2001:db8::1"] });
  assert.equal(checkIP("2001:db8::1").allowed, false);
  assert.equal(checkIP("2001:db8::2").allowed, true);
});

test("blacklist: IPv6 /32 CIDR blocks the prefix", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["2a01:4f8::/32"] });
  assert.equal(checkIP("2a01:4f8:1c1c:1234::1").allowed, false);
  assert.equal(checkIP("2a01:4f8:ffff:ffff:ffff:ffff:ffff:ffff").allowed, false);
  assert.equal(checkIP("2a01:4f9::1").allowed, true);
});

test("blacklist: IPv6 /64 CIDR blocks the prefix", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["2001:db8:aa:bb::/64"] });
  assert.equal(checkIP("2001:db8:aa:bb:0:0:0:9").allowed, false);
  assert.equal(checkIP("2001:db8:aa:bc::9").allowed, true);
});

test("blacklist: IPv6 /128 matches one address only", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["2001:db8::9/128"] });
  assert.equal(checkIP("2001:db8::9").allowed, false);
  assert.equal(checkIP("2001:db8::a").allowed, true);
});

test("IPv6: equivalent spellings match the same entry", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["::1"] });
  assert.equal(checkIP("0:0:0:0:0:0:0:1").allowed, false);
  assert.equal(checkIP("0000:0000:0000:0000:0000:0000:0000:0001").allowed, false);
});

test("IPv6: a mapped address stays judged as IPv4", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["192.0.2.10"] });
  assert.equal(checkIP("::ffff:192.0.2.10").allowed, false);
});

test("IPv6: every spelling of a mapped address is judged as its IPv4", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["192.0.2.10"] });
  // Hex groups and the full eight-group form name the same mapped address.
  assert.equal(checkIP("::ffff:c000:20a").allowed, false);
  assert.equal(checkIP("0:0:0:0:0:ffff:192.0.2.10").allowed, false);
  assert.equal(checkIP("::FFFF:192.0.2.10").allowed, false);
});

test("IPv6: an address outside the mapped range keeps its IPv6 identity", () => {
  // ::ffff:1 is 0:0:0:0:0:0:ffff:1, not a mapped IPv4. Stripping the text prefix
  // turned the entry into "1", which matched no spelling of that address.
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["::ffff:1"] });
  assert.equal(checkIP("0:0:0:0:0:0:ffff:1").allowed, false);
  assert.equal(checkIP("::ffff:1").allowed, false);
});

test("whitelist: IPv6 CIDR keeps unlisted IPv6 out", () => {
  configureIPFilter({ enabled: true, mode: "whitelist", whitelist: ["2001:db8::/32"] });
  assert.equal(checkIP("2001:db8:aa::9").allowed, true);
  assert.equal(checkIP("2a01:4f8::1").allowed, false);
});

test("mixed families: an IPv6 CIDR does not match an IPv4 client and vice-versa", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["0.0.0.0/0"] });
  assert.equal(checkIP("203.0.113.5").allowed, false);
  assert.equal(checkIP("2001:db8::1").allowed, true);
});

test("tempBan: matches across IPv6 spellings", () => {
  configureIPFilter({ enabled: true, mode: "blacklist" });
  tempBanIP("2001:db8::1", 60_000, "test");
  assert.equal(checkIP("2001:db8:0:0:0:0:0:1").allowed, false);
  removeTempBan("2001:db8:0:0:0:0:0:1");
  assert.equal(checkIP("2001:db8::1").allowed, true);
});

test("lists: a short IPv6 entry saved by an older build is normalised on load and can be removed", () => {
  // Builds before the canonical form stored entries as typed. removeFromBlacklist
  // normalises its argument, so a raw "::1" left in the saved config could never
  // be removed again.
  core
    .getDbInstance()
    .prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
    .run(
      "ipFilter",
      "config",
      JSON.stringify({
        enabled: true,
        mode: "blacklist",
        blacklist: ["::1", " 2001:DB8::1 ", "::ffff:192.0.2.10", "10.0.0.0/8"],
        whitelist: ["::FFFF:198.51.100.7"],
      })
    );
  assert.deepEqual(getIPFilterConfig().blacklist, [
    "0:0:0:0:0:0:0:1",
    "2001:db8:0:0:0:0:0:1",
    "192.0.2.10",
    "10.0.0.0/8",
  ]);
  assert.deepEqual(getIPFilterConfig().whitelist, ["198.51.100.7"]);
  removeFromBlacklist("::1");
  removeFromBlacklist("2001:db8::1");
  assert.deepEqual(getIPFilterConfig().blacklist, ["192.0.2.10", "10.0.0.0/8"]);
});

test("lists: configureIPFilter stores every entry in canonical form", () => {
  configureIPFilter({
    enabled: true,
    mode: "blacklist",
    blacklist: ["::1", "::ffff:192.0.2.10", "2001:db8::/32"],
    whitelist: [" 2001:DB8::2 "],
  });
  assert.deepEqual(getIPFilterConfig().blacklist, [
    "0:0:0:0:0:0:0:1",
    "192.0.2.10",
    "2001:db8::/32",
  ]);
  assert.deepEqual(getIPFilterConfig().whitelist, ["2001:db8:0:0:0:0:0:2"]);
  removeFromBlacklist("0:0:0:0:0:0:0:1");
  removeFromWhitelist("2001:db8::2");
  assert.deepEqual(getIPFilterConfig().blacklist, ["192.0.2.10", "2001:db8::/32"]);
  assert.deepEqual(getIPFilterConfig().whitelist, []);
});

test("CIDR: an IPv4-mapped network keeps its prefix in IPv4 terms", () => {
  // ::ffff:10.0.0.0/104 is the IPv6 spelling of 10.0.0.0/8. The network is judged
  // as its IPv4 address, so the 96 bits of the ::ffff:0:0/96 wrapper come off the mask.
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["::ffff:10.0.0.0/104"] });
  assert.equal(checkIP("10.1.2.3").allowed, false);
  assert.equal(checkIP("::ffff:10.200.0.1").allowed, false);
  assert.equal(checkIP("11.0.0.1").allowed, true);

  configureIPFilter({ blacklist: ["::ffff:192.0.2.0/120"] });
  assert.equal(checkIP("192.0.2.77").allowed, false);
  assert.equal(checkIP("192.0.3.1").allowed, true);

  // A prefix shorter than the wrapper is not an IPv4 range: it still matches nothing.
  configureIPFilter({ blacklist: ["::ffff:0.0.0.0/80"] });
  assert.equal(checkIP("10.1.2.3").allowed, true);
});

// ─── Whitelist Mode ─────────────────────────────────────────────────────────

test("whitelist: only allows listed IPs", () => {
  configureIPFilter({ enabled: true, mode: "whitelist", whitelist: ["1.2.3.4"] });
  assert.equal(checkIP("1.2.3.4").allowed, true);
  assert.equal(checkIP("5.6.7.8").allowed, false);
});

test("whitelist: CIDR match", () => {
  configureIPFilter({ enabled: true, mode: "whitelist", whitelist: ["10.0.0.0/8"] });
  assert.equal(checkIP("10.255.255.255").allowed, true);
  assert.equal(checkIP("11.0.0.1").allowed, false);
});

test("whitelist: empty whitelist allows all IPs (admin can still reach dashboard)", () => {
  configureIPFilter({ enabled: true, mode: "whitelist", whitelist: [] });
  assert.equal(checkIP("1.2.3.4").allowed, true);
  assert.equal(checkIP("5.6.7.8").allowed, true);
});

test("whitelist: non-empty whitelist blocks unlisted IPs", () => {
  configureIPFilter({ enabled: true, mode: "whitelist", whitelist: ["1.2.3.4"] });
  assert.equal(checkIP("1.2.3.4").allowed, true);
  assert.equal(checkIP("5.6.7.8").allowed, false);
});

// ─── Whitelist Priority Mode ────────────────────────────────────────────────

test("whitelist-priority: whitelist overrides blacklist", () => {
  configureIPFilter({
    enabled: true,
    mode: "whitelist-priority",
    blacklist: ["192.168.1.0/24"],
    whitelist: ["192.168.1.100"],
  });
  assert.equal(checkIP("192.168.1.100").allowed, true); // Whitelisted
  assert.equal(checkIP("192.168.1.50").allowed, false); // Blacklisted
  assert.equal(checkIP("10.0.0.1").allowed, true); // Neither
});

// ─── Temporary Bans ─────────────────────────────────────────────────────────

test("tempBanIP: bans temporarily", () => {
  configureIPFilter({ enabled: true, mode: "blacklist" });
  tempBanIP("5.5.5.5", 60000, "abuse");
  assert.equal(checkIP("5.5.5.5").allowed, false);
  assert.ok(checkIP("5.5.5.5").reason.includes("banned"));
});

test("removeTempBan: removes ban", () => {
  configureIPFilter({ enabled: true, mode: "blacklist" });
  tempBanIP("5.5.5.5", 60000, "abuse");
  removeTempBan("5.5.5.5");
  assert.equal(checkIP("5.5.5.5").allowed, true);
});

// ─── Dynamic List Management ────────────────────────────────────────────────

test("addToBlacklist/removeFromBlacklist: dynamic updates", () => {
  configureIPFilter({ enabled: true, mode: "blacklist" });
  addToBlacklist("9.9.9.9");
  assert.equal(checkIP("9.9.9.9").allowed, false);
  removeFromBlacklist("9.9.9.9");
  assert.equal(checkIP("9.9.9.9").allowed, true);
});

test("addToWhitelist/removeFromWhitelist: dynamic updates", () => {
  configureIPFilter({ enabled: true, mode: "whitelist" });
  addToWhitelist("1.1.1.1");
  addToWhitelist("2.2.2.2");
  assert.equal(checkIP("1.1.1.1").allowed, true);
  removeFromWhitelist("1.1.1.1");
  assert.equal(checkIP("1.1.1.1").allowed, false);
  // #13534: removing the last entry leaves an empty whitelist, which no longer
  // enforces (so an admin who has not populated the list yet is not locked out).
  removeFromWhitelist("2.2.2.2");
  assert.equal(checkIP("1.1.1.1").allowed, true);
});

// ─── IPv6 Normalization ─────────────────────────────────────────────────────

test("normalizes ::ffff: prefix", () => {
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["1.2.3.4"] });
  assert.equal(checkIP("::ffff:1.2.3.4").allowed, false);
});

// ─── T07: X-Forwarded-For validation ───────────────────────────────────────

test("checkRequestIP: skips invalid XFF entries and uses next valid IP", () => {
  configureIPFilter({ enabled: true, mode: "whitelist", whitelist: ["1.2.3.4"] });
  const req = {
    headers: {
      get(name) {
        if (name === "x-forwarded-for") return "unknown, 1.2.3.4";
        return null;
      },
    },
  };
  assert.equal(checkRequestIP(req).allowed, true);
});

test("checkRequestIP: all-invalid XFF falls back to x-real-ip", () => {
  configureIPFilter({ enabled: true, mode: "whitelist", whitelist: ["9.9.9.9"] });
  const req = {
    headers: {
      get(name) {
        if (name === "x-forwarded-for") return "unknown, -, not_an_ip";
        if (name === "x-real-ip") return "9.9.9.9";
        return null;
      },
    },
  };
  assert.equal(checkRequestIP(req).allowed, true);
});

test("checkRequestIP: empty headers fall back to request.ip", () => {
  configureIPFilter({ enabled: true, mode: "whitelist", whitelist: ["7.7.7.7"] });
  const req = {
    headers: {
      get() {
        return null;
      },
    },
    ip: "7.7.7.7",
  };
  assert.equal(checkRequestIP(req).allowed, true);
});

// ─── Config API ─────────────────────────────────────────────────────────────

test("getIPFilterConfig: returns serializable config", () => {
  configureIPFilter({ enabled: true, mode: "whitelist", whitelist: ["1.2.3.4"] });
  const config = getIPFilterConfig();
  assert.equal(config.enabled, true);
  assert.equal(config.mode, "whitelist");
  assert.ok(Array.isArray(config.whitelist));
  assert.ok(config.whitelist.includes("1.2.3.4"));
});
