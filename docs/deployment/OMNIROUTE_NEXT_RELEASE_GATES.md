# OmniRoute Next deployment and migration release gates

OmniRoute Next is an independently maintained fork of [OmniRoute](https://github.com/diegosouzapw/OmniRoute). The GitHub repository currently retains its existing URL; repository-name changes must be performed through GitHub repository settings by an administrator.

## Safety boundaries

- Run migration validation only against a disposable Neon branch and a disposable Render service.
- Never use the production Neon branch, production database URL, or existing production Render service for destructive tests.
- Keep authentication adapters out of this migration milestone.
- Do not merge migration changes until the required CI and end-to-end evidence is green.
- Keep secrets in deployment secret stores. Do not commit credentials or presigned URLs.

## Current test constraints

- Migration API upload ceiling: **64 MiB**.
- Render durable snapshot ceiling: **64 MiB**.
- Both limits must move together. Raising one without the other can accept uploads that cannot be durably snapshotted.
- A successful CI build validates code and automated tests; it does not prove the external Neon bucket policy, browser CORS, or live Render memory behavior.

## Required disposable-environment configuration

1. Create or select a disposable Neon branch.
2. Provision the private `omniroute-migrations` bucket and the `omnimigrate` Function on that branch.
3. Set the exact HTTPS portal origin in the Function environment and CORS provisioning environment.
4. Run `npm run configure-cors` from `neon-migration` using credentials scoped to the disposable bucket.
5. Require the script's `GetBucketCors` read-back validation to match the exact origin, PUT/GET methods, and allowed headers:
   - `content-type`
   - `x-amz-meta-sha256`
   - `x-amz-meta-migrationid`
6. Do not regard a successful `PutBucketCors` request alone as sufficient. The read-back must pass.

## End-to-end validation matrix

| Gate | Required evidence | Status |
| --- | --- | --- |
| Function deployment | Active Function deployment on the disposable branch, with bundle commit/run recorded | Pending |
| CORS provisioning | Configure script succeeds and GetBucketCors read-back matches the exact policy | Pending |
| Browser preflight | Real browser page served from the configured portal origin sends OPTIONS and observes the expected CORS response | Pending |
| Presigned upload | Real browser uploads bytes with the signed headers; server-side object checksum and metadata are verified | Pending |
| SQLite restore | Upload, claim, restore, and application-level integrity check succeed | Pending |
| JSON restore | Upload, claim, restore, and application-level data validation succeed | Pending |
| Interrupted upload | Abort transfer mid-stream; partial object is not marked complete and can be safely retried or purged | Pending |
| Concurrent claims | Two independent clients race; exactly one obtains the active lease | Pending |
| Lease recovery | Expired lease can be reclaimed; active lease is not stolen or failed by another boot | Pending |
| Explicit purge | Authorized purge removes the intended migration object and metadata without touching unrelated objects | Pending |
| Render memory | Capture peak memory during streamed restore and snapshot on disposable service; remain below instance limit with headroom | Pending |

## Browser test requirements

A curl request is useful for protocol diagnosis but is not a browser test. Use Playwright or an equivalent real browser context:

- Serve the portal from the exact configured HTTPS origin.
- Execute an OPTIONS preflight for PUT with the actual requested headers.
- Assert the browser exposes the expected `Access-Control-Allow-Origin`, methods, and headers.
- Request a fresh presigned upload URL from the disposable Function.
- Upload a deterministic test payload from the browser.
- Verify the stored object's byte length, SHA-256, migration ID metadata, and content type through the Function/storage API.
- Confirm an unapproved origin is rejected by the browser.

## Restore and concurrency requirements

- Test a representative SQLite database and verify integrity after restoration.
- Test a JSON migration payload and validate restored records.
- Interrupt a large upload before completion and prove it cannot be claimed as complete.
- Race at least two independent claim requests against one migration ID. Assert one active lease.
- Verify a second Render boot does not call the failure endpoint against another instance's active restore.
- Expire a lease in the disposable environment and verify a new claimant can recover it.
- Exercise explicit purge and verify both object and metadata lifecycle behavior.

## Render memory measurement

Use a disposable Render service with the same plan, runtime, start command, and relevant environment configuration as the target deployment. Capture Render memory metrics across:

1. Streamed SQLite import/restore.
2. JSON restore.
3. Durable snapshot creation.
4. Restore followed by snapshot under realistic concurrency.

Record peak observed memory, instance memory limit, workload size, and test commit. The workload must remain below the instance limit with practical headroom. A local process memory measurement is supplemental, not a substitute for Render metrics.

## CI and pull requests

Migration changes are being validated in:

- [PR #12: isolate bucket CORS provisioning from Function startup](https://github.com/michaelkage/OmniRoute/pull/12)
- [PR #13: restore lease and snapshot guards](https://github.com/michaelkage/OmniRoute/pull/13)

Keep both pull requests unmerged until CI completes and every applicable end-to-end gate above has recorded evidence. Do not mark any pending gate complete based only on a successful build.

## Operator cleanup

After validation, explicitly purge test migrations, delete test objects, disable disposable schedules, and delete the disposable Render service and Neon branch when no longer needed. Verify the target branch and resource identifiers before every destructive operation.
