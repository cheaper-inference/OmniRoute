---
title: "Supply-Chain Gates"
---

# Supply-Chain Gates (Phase 8 · Block A)

OmniRoute publishes npm + Docker artifacts. These gates provide provenance,
inventory (SBOM) and CVE scanning, all OSS, plugged into release workflows.
**Advisory-first** posture — they report now, promote to blocking after the 1st
green release.

| Gate                         | Tool                                                                               | Where                                        | Blocks?                  | Output                                                      |
| ---------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------- | ------------------------ | ----------------------------------------------------------- |
| SLSA provenance (npm)        | `npm --provenance` (OIDC)                                                          | `npm-publish.yml`                            | only if publish fails    | badge npmjs / `npm audit signatures`                        |
| SBOM npm                     | `@cyclonedx/cyclonedx-npm`                                                         | `npm-publish.yml`                            | only if generation fails | Release asset + artifact                                    |
| SBOM image                   | `anchore/sbom-action` (syft)                                                       | `docker-publish.yml` (merge)                 | advisory                 | CycloneDX workflow run artifact                             |
| SBOM image attestation       | BuildKit via `docker/build-push-action` (`sbom: generator=…`, pinned syft scanner) | `docker-publish.yml` (build, all 4 variants) | only if build fails      | SPDX SBOM attached to the image index in the registry       |
| Provenance image attestation | BuildKit via `docker/build-push-action` (`provenance: mode=max`)                   | `docker-publish.yml` (build, all 4 variants) | only if build fails      | SLSA provenance attached to the image index in the registry |
| Trivy CVE (SARIF)            | `aquasecurity/trivy-action`                                                        | `docker-publish.yml` (merge)                 | advisory                 | SARIF (HIGH+CRITICAL) → Security tab                        |
| Trivy CRITICAL gate          | `aquasecurity/trivy-action`                                                        | `docker-publish.yml` (merge)                 | **blocking**             | `exit-code: '1'` on fixable CRITICAL                        |
| osv vulnCount                | `osv-scanner` (`check:vuln-ratchet --ratchet`)                                     | `ci.yml` (`quality-extended`)                | **blocking**             | ratchets `metrics.vulnCount` (direction:down)               |
| OpenSSF Scorecard            | `ossf/scorecard-action`                                                            | `scorecard.yml` (cron)                       | advisory                 | SARIF → Security + badge                                    |

Both `audit:deps` and `check:vuln-ratchet` skip the advisories covered by a reviewed, expiring entry in `config/quality/dependency-audit-exceptions.json` (dev-only paths, listed and non-critical advisories only). See `docs/architecture/QUALITY_GATES.md` → "Dependency advisory exceptions".

The image CVE ratchet uses **two steps** in `docker-publish.yml`: the SARIF step
(`HIGH,CRITICAL`, `exit-code: 0`) keeps HIGH+CRITICAL visible in the Security tab
without blocking; the _CRITICAL gate_ step (`severity: CRITICAL`, `ignore-unfixed: true`,
`exit-code: 1`) fails the release on a CRITICAL CVE **with a fix available**. `ignore-unfixed`
prevents blocking the release for a base-image CVE without an upstream patch.

## Verifying image attestations

The attested SPDX SBOM covers the final image stage, which is the BuildKit default.
The `merge` job still uses `anchore/sbom-action` to publish a complementary CycloneDX SBOM
as a workflow run artifact for versions other than `main`. It is not attached to the GitHub
Release: the job only has `contents: read`, so the action's release upload is turned off.

Replace `<version>` with a published version that includes attestations and run these commands.

```sh
docker buildx imagetools inspect ghcr.io/cheaper-inference/omniroute:<version> --format '{{ json .SBOM }}'
docker buildx imagetools inspect ghcr.io/cheaper-inference/omniroute:<version> --format '{{ json .Provenance }}'
```

The same commands work with the `-web`, `-bun`, and `-web-bun` tag suffixes and with
the `diegosouzapw/omniroute` image on Docker Hub.

## ⚠️ CVE Variance (blocking osv/Trivy gates)

osv and Trivy compare deps against CVE databases that **continuously grow**. A PR
that **touches no dependencies** can suddenly turn red because a new CVE was
disclosed in an existing dep (osv: measured `vulnCount` > baseline; Trivy: a new
fixable CRITICAL in the image). **This is EXPECTED operational behavior of a blocking
CVE gate, not a product regression.**

When osv or Trivy go red due to a newly disclosed CVE, the remedy is:

1. **Bump the affected dep** (preferred) — upgrade to the patched version via `package.json`
   `overrides` (transitive deps) or rebuild the image on a patched base.
2. **If there is no upstream fix:**
   - **osv:** re-baseline `metrics.vulnCount` in `config/quality/quality-baseline.json`
     (`npm run quality:ratchet -- --update` does not cover dedicated gates — edit the value by
     hand, `direction:down`) with a justification note + tracking issue.
   - **Trivy:** add an entry in `.trivyignore` (CVE-ID per line) with a justification
     comment + tracking issue. `ignore-unfixed: true` already covers CVEs without
     patches automatically.

Both gates **gracefully SKIP** (exit 0) when the tool is absent or the measurement
fails (osv-scanner not in PATH, osv.dev/network unreachable, invalid JSON) — a
**measurement** failure never blocks, only a **measured** regression blocks.

## Retired dependency risk

The root lockfile no longer includes `extract-zip` or a dependency edge to it after
upgrading the pinned promptfoo development tool. This retires the previously accepted
`promptfoo` → `@openai/codex-security` → `extract-zip` chain tracked in #14482.
The regression checks in `tests/unit/extract-zip-14482-exposure.test.ts` reject its
reintroduction and retain the prohibition on imports from production code.

The current dependency repair also scopes compatibility overrides to Azure identity's
MSAL client and get-uri's FTP client. Azure token acquisition and FTP retrieval are
tested with controlled transports; both OpenCode packages run their own build and test
suites. Registry advisory counts are measurements at a point in time and can change
after the lockfile is committed.

## Backlog: Scorecard advisory → blocking

After the 1st green release with Scorecard reporting:

- Scorecard: score ratchet (freezes the measured score; cannot decrease).

Complements the Phase 7 gates (osv-scanner, gitleaks, actionlint+zizmor): zizmor
audits the workflows themselves; Scorecard measures the repo posture in aggregate.
