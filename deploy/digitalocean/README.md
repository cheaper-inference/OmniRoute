# OmniRoute on DigitalOcean Marketplace

This Packer kit builds the Ubuntu 24.04 snapshot used by the OmniRoute Marketplace
1-Click Droplet. On first boot, the Droplet generates its own secrets and starts
OmniRoute and Redis through Docker Compose. Caddy proxies to OmniRoute on
`127.0.0.1:20128` and obtains a Let's Encrypt short-lived TLS certificate for the
Droplet's public IP.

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
Portal. The listing description lives in the portal. To submit a new image for
review, the owner can also manually dispatch the
[DigitalOcean Marketplace image workflow](../../.github/workflows/digitalocean-marketplace.yml)
with a stable release version and `submit=true`. The workflow checks the
published Docker tags, builds the snapshot and checks `https://<droplet-ip>/api/health`
on a temporary Droplet. With the default `submit=false`, the workflow rehearses
the build and smoke test without submitting the snapshot.

Set `DO_MARKETPLACE_TOKEN` and `DO_MARKETPLACE_APP_ID` as a secret and a variable,
respectively, in the `digitalocean-marketplace` GitHub environment. The token also
needs permission to tag the smoke Droplet.

Droplets created from earlier images keep the `OMNIROUTE_IMAGE` setting in
`/opt/omniroute/.env` pointed at the `omniroute:latest` image in Docker Hub's
`diegosouzapw` namespace. Both Docker Hub repositories must keep receiving releases
so these Droplets and newly provisioned ones can update.
