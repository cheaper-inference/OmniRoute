# OmniRoute on DigitalOcean Marketplace

This Packer kit builds the Ubuntu 24.04 snapshot used by the OmniRoute Marketplace
1-Click Droplet. On first boot, the Droplet generates its own secrets and starts
OmniRoute and Redis through Docker Compose. Caddy proxies to OmniRoute on
`127.0.0.1:20128` and obtains a Let's Encrypt short-lived TLS certificate for the
Droplet's public IP.

For a running Droplet, see the [operations guide](OPERATIONS.md).

## Upstream and layout

The kit comes from [digitalocean/droplet-1-clicks at commit `39b3c0305a00d3b184050e3d612bad4d5423c205`](https://github.com/digitalocean/droplet-1-clicks/tree/39b3c0305a00d3b184050e3d612bad4d5423c205).
It uses `omniroute-24-04/` and the parts of `common/` referenced by the template.
Upstream is MIT-licensed. See [LICENSE.digitalocean](LICENSE.digitalocean).

Keep `files/`, `common/` and `scripts/` byte-for-byte with upstream apart from the
Docker image repository (`cheaperinference/omniroute`) and the links to
`github.com/cheaper-inference/OmniRoute`, so future upstream diffs show only those
local changes. The template uses paths relative to this directory and adds a
manifest post-processor that records the snapshot ID.

| Path                           | Purpose                                                    |
| ------------------------------ | ---------------------------------------------------------- |
| [template.json](template.json) | Packer builder, provisioning steps and manifest output     |
| [files/](files/)               | Files installed on the image, including first-boot scripts |
| [common/](common/)             | Shared DigitalOcean provisioning files and scripts         |
| [scripts/](scripts/)           | OmniRoute installation and image pull during provisioning  |

## Build a snapshot by hand

Install Packer 1.16.3 and set `DIGITALOCEAN_API_TOKEN` in your shell to a token
from the DigitalOcean team that owns the Marketplace listing. The token must
allow creating and deleting Droplets, SSH keys and snapshots. Without the delete
permissions, Packer can leave the build Droplet and its temporary SSH key behind.
Packer still exits 0 in that case, so read the end of its output; the workflow
below fails the run when it sees those cleanup errors.

```sh
cd deploy/digitalocean
packer plugins install github.com/digitalocean/digitalocean v1.4.2
packer validate template.json
packer build template.json
```

The last build in `packer-manifest.json` records the snapshot ID after the colon
in its `artifact_id`. With the template defaults, the snapshot contains whatever
`cheaperinference/omniroute:latest` pointed to at build time.

## Update the listing

The listing owner edits the image and listing text in the DigitalOcean Vendor
Portal. Once the workflow reaches the default branch, the
[DigitalOcean Marketplace image workflow](../../.github/workflows/digitalocean-marketplace.yml)
can run after each successful **Publish to Docker Hub** run from a stable tag
push or release in this repository. Set `DO_MARKETPLACE_AUTO` as a GitHub
repository variable so the job can read it before entering the
`digitalocean-marketplace` environment.

| `DO_MARKETPLACE_AUTO` | Behavior                                                               |
| --------------------- | ---------------------------------------------------------------------- |
| Unset or `off`        | Manual dispatch only (default).                                        |
| `build`               | Build the snapshot and run the HTTPS smoke test without submitting it. |
| `submit`              | Build, smoke-test and submit the snapshot for review.                  |

The workflow checks that the release tag and `cheaperinference/omniroute:latest`
have the same digest. When the Marketplace accepts a snapshot, the workflow tags it
`omniroute-submitted`. Automatic runs skip the build if a tagged
`omniroute-<version>-*` snapshot exists. If the version only has untagged snapshots,
the automatic run fails instead of skipping.

A missing tag does not prove that nothing was submitted. Tagging can fail after the
Marketplace accepts a snapshot, and snapshots submitted before the workflow used tags
have none. Check the Vendor Portal first. If the snapshot is in review or published,
add the `omniroute-submitted` tag instead of submitting it again.

With `DO_MARKETPLACE_AUTO=build` nothing is submitted, so a second automatic run for
the same version also fails. To rebuild a version, manually dispatch the workflow
with the stable version. The default `submit=false`
builds the snapshot and checks `https://<droplet-ip>/api/health` on a temporary
Droplet. Set `submit=true` to also submit the tested snapshot.

If the HTTPS check fails, the workflow reads the Caddy journal over SSH with a
temporary key before deleting the Droplet. It prints only the level, message and
error of each entry, without the Droplet IP. It never reads the generated passwords.

The run summary lists the `omniroute-*` snapshots older than the three newest.
The workflow never deletes snapshots. The owner can delete old snapshots in the
DigitalOcean console after confirming which snapshot the listing uses.

DigitalOcean reviews new submissions before the public version changes. A
submission already in review blocks the next submission, which the workflow
reports as `blocked-by-review`. To read the public listing version, run this
command from the repository root.

```sh
VERSION=X.Y.Z node scripts/ci/digitalocean-marketplace.mjs verify
```

Set `DO_MARKETPLACE_TOKEN` and `DO_MARKETPLACE_APP_ID` as a secret and a variable,
respectively, in the `digitalocean-marketplace` GitHub environment. Besides
the permissions for a build by hand, the token needs `snapshot:read`, `tag:read`,
`tag:create` and `image:update`. The smoke test also uses `ssh_key:create` and
`ssh_key:delete` for its temporary key. Without `ssh_key:create` it still runs, but a
failed HTTPS check leaves no Caddy log.

Droplets created from earlier images keep the `OMNIROUTE_IMAGE` setting in
`/opt/omniroute/.env` pointed at the `omniroute:latest` image in Docker Hub's
`diegosouzapw` namespace. Both Docker Hub repositories must keep receiving releases
so these Droplets and newly provisioned ones can update.
