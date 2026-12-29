// Execute inside the pushed image: NODE_VERSION metadata and a Dockerfile pin
// do not prove which Node binary the final runtime actually executes (#18414).
const version = process.versions.node;
const [major, minor, patch] = version.split(".").map(Number);

// Keep the security floor aligned with tests/unit/build/docker-ca-baseline.test.mjs.
// Node 26.15.1 includes the CVE-2026-143945 V8 JSON.parse() use-after-free fix
// (superseding the 26.12.1 eMudhra CA / CVE-2026-111497 floor).
if (major !== 26 || !(minor > 15 || (minor === 15 && patch >= 1))) {
  console.error(
    `Docker image runs Node ${version}; requires Node 26.15.1 or newer in the 26.x line (CVE-2026-143945).`
  );
  process.exit(1);
}

console.log(`Verified Docker runtime: Node ${version} (CVE-2026-143945 security floor satisfied).`);
