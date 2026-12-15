# Operating OmniRoute on DigitalOcean Marketplace

## What runs on the Droplet

Docker Compose runs the `omniroute` and `redis` services under the `omniroute`
project. The OmniRoute container publishes port `20128` on `127.0.0.1` only.
The `omniroute-redis` container requires a password and is reachable on port
`6379` only within the Compose network.

| Compose volume         | Docker volume name               | Container path             |
| ---------------------- | -------------------------------- | -------------------------- |
| `omniroute-data`       | `omniroute_omniroute-data`       | `/app/data` in `omniroute` |
| `omniroute-redis-data` | `omniroute_omniroute-redis-data` | `/data` in `redis`         |

The stack reads `/opt/omniroute/.env`, a host file with mode `0600`. First boot
generates `INITIAL_PASSWORD`, `JWT_SECRET`, `API_KEY_SECRET`, and
`REDIS_PASSWORD`. The initial dashboard password is also in
`/root/omniroute_info.txt`, which has mode `0600`.

Caddy runs on the host, accepts HTTP and HTTPS on ports `80` and `443`, and
proxies to OmniRoute on loopback. It requests a short-lived Let's Encrypt
certificate for the Droplet IP. The host firewall allows HTTP and HTTPS and
rate-limits SSH. Open the dashboard at the Droplet's HTTPS address and use
`/v1` on the same address as the client API base path. To use a domain, point
its DNS A record at the Droplet and run
`/opt/setup-omniroute-domain.sh`. The helper rewrites the Caddy site and the
public URLs in the environment file, then restarts Caddy and OmniRoute.

| Command                     | Action                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------ |
| `/opt/start-omniroute.sh`   | Starts the Compose services and waits for them to be ready.                                            |
| `/opt/stop-omniroute.sh`    | Takes down the Compose stack and preserves its volumes. Caddy keeps running.                           |
| `/opt/restart-omniroute.sh` | Recreates the `omniroute` service and attempts to restart Caddy.                                       |
| `/opt/status-omniroute.sh`  | Shows systemd, Compose and Caddy status, endpoints, and the initial password. Keep the output private. |

## Where requests go

- **No provider connection configured.** The dashboard and API run on the
  Droplet. Leave the model access key blank to skip the DigitalOcean preset.
  Requests for a provider that requires credentials fail locally if it has no
  eligible connection. If a request targets a built-in provider that allows
  anonymous access, its payload can still go to that provider.
- **DigitalOcean Serverless Inference preset.** Set `MODEL_ACCESS_KEY` as a
  Droplet variable or enter a model access key in the first-login SSH wizard
  (`/etc/setup_wizard.sh`). The setup code saves the key in the environment
  file, configures the DigitalOcean connection through the local OmniRoute API,
  and checks key access at `https://inference.do-ai.run/v1/models`. Requests routed to
  this connection send their inference payload, including prompts and any
  supplied conversation context, and the model access key to
  `https://inference.do-ai.run` over HTTPS. OmniRoute returns the model response
  to the caller. Zero-data-retention and processing-region guarantees for this
  setup are unconfirmed. See [DigitalOcean's inference data privacy documentation](https://docs.digitalocean.com/products/inference/details/data-privacy/).
- **Another provider added in the dashboard.** Inference payloads and any
  upstream credentials go to the endpoint of the provider selected for the
  request. The kit's only preset is DigitalOcean. Add Cheaper Inference in the
  dashboard if you want to use that hosted provider. Requests routed there go to
  `https://api.cheaperinference.com`.

Caddy also contacts Let's Encrypt for TLS, and the upgrade command pulls images
from the configured container registries.

## Remote and local models

The preset calls a remote API, so a CPU-only Droplet can run it. The build
Droplet size in [the Marketplace template](template.json) is for running the
router stack. For a local model, size the machine for that runtime and model.
For example, see [Ollama's hardware documentation](https://docs.ollama.com/gpu).

## Who operates what

- The Droplet owner operates the Droplet and manages its secrets, backups, and upgrades.
- DigitalOcean operates the underlying infrastructure and Serverless Inference.
- The OmniRoute project ships the image and the Marketplace kit. Report
  OmniRoute problems through [the project's GitHub issues](https://github.com/cheaper-inference/OmniRoute/issues).

## Costs

- DigitalOcean bills for the selected Droplet size and any paid add-ons you use,
  including optional Droplet backups, snapshots, Reserved IPs where charges
  apply, and DigitalOcean block storage volumes. See [DigitalOcean pricing](https://www.digitalocean.com/pricing)
  and the billing docs for [Droplets](https://docs.digitalocean.com/products/droplets/details/pricing/),
  [backups](https://docs.digitalocean.com/products/backups/details/pricing/),
  [snapshots](https://docs.digitalocean.com/products/snapshots/details/pricing/),
  [Reserved IPs](https://docs.digitalocean.com/products/networking/reserved-ips/details/pricing/),
  and [block storage](https://docs.digitalocean.com/products/volumes/details/pricing/).
- DigitalOcean bills for token usage through the Serverless Inference preset.
  With a usable `MODEL_ACCESS_KEY` set as a Droplet variable, first boot
  applies the preset without a confirmation prompt. From the first billable
  inference request, the DigitalOcean team associated with the key pays for usage. See
  [Inference pricing](https://docs.digitalocean.com/products/inference/details/pricing/).
- Other providers bill you for the usage you route to them under their own terms.

## Backup and restore

For disk-level recovery, use [DigitalOcean Droplet backups](https://docs.digitalocean.com/products/backups/how-to/create-and-restore/)
or [Droplet snapshots](https://docs.digitalocean.com/products/snapshots/how-to/snapshot-droplets/).
Both can be used to create a replacement Droplet or restore an existing one.
See [restoring from a snapshot](https://docs.digitalocean.com/products/snapshots/how-to/create-and-restore-droplets/).

A replacement Droplet created from a backup or snapshot gets a new IP address but
keeps the old one in the Caddy site (`/etc/caddy/Caddyfile`) and in the public
URLs in `/opt/omniroute/.env`. First boot only replaces placeholder values, so it
leaves them as they are, and the replacement does not serve HTTPS until you update
them. With a domain, point its DNS A record at the replacement and run
`/opt/setup-omniroute-domain.sh`. Without one, replace the old IP with the new one
in `/etc/caddy/Caddyfile` and in `NEXT_PUBLIC_BASE_URL`,
`OMNIROUTE_PUBLIC_BASE_URL` and `LIVE_WS_ALLOWED_ORIGINS` in
`/opt/omniroute/.env`, then run `systemctl restart caddy` and
`/opt/restart-omniroute.sh`.

OmniRoute also provides database backup and restore controls in the dashboard's
System Storage section. Those database backups are stored in `db_backups`
under the application data directory, and they do not include the storage key.
On first start the container generates `STORAGE_ENCRYPTION_KEY` and saves it in
`server.env` on the data volume (`/app/data/server.env` inside the container),
not in `/opt/omniroute/.env`. A database backup made under one key is refused
under another, because its stored provider credentials would be unreadable. Keep
a secure copy of `server.env` with every database backup, or use the file-level
backup below, which includes it. To copy it, run as root:

```sh
umask 077
docker run --rm -v omniroute_omniroute-data:/app/data:ro \
  docker.io/library/redis:8.6.5-alpine cat /app/data/server.env > ./omniroute-server.env
```

To restore a database backup on a replacement Droplet, put the saved key back
first. This overwrites the replacement's `server.env` in place, then you restore
the database from the dashboard:

```sh
/opt/stop-omniroute.sh &&
  docker run --rm -i -v omniroute_omniroute-data:/app/data \
    docker.io/library/redis:8.6.5-alpine sh -c 'cat > /app/data/server.env' \
    < ./omniroute-server.env &&
  /opt/start-omniroute.sh
```

Keep a separate copy of the environment file and a backup off the Droplet.

### File-level backup

Run the following as root from a new private backup directory outside
`/opt/omniroute`. The stop script takes both services offline so there are no
application writes while the volume is copied. This procedure saves the
OmniRoute volume and its environment file. Use a disk-level backup if you need
the Redis volume or host configuration as well.

```sh
umask 077
/opt/stop-omniroute.sh &&
  docker inspect omniroute_omniroute-data >/dev/null &&
  cp /opt/omniroute/.env ./omniroute.env &&
  docker run --rm -v omniroute_omniroute-data:/app/data:ro \
    docker.io/library/redis:8.6.5-alpine tar -C /app/data -czf - . > ./omniroute-data.tar.gz &&
  tar -tzf ./omniroute-data.tar.gz >/dev/null
```

Run `/opt/start-omniroute.sh` to bring the stack back up, including if the copy
failed. Keep the verified archive and its matching `omniroute.env` together in
secure off-Droplet storage. Both can contain sensitive data.

### Restore the files

**This replaces all files in the OmniRoute data volume.** Take a backup of the
target first if you need its current data. On a replacement Marketplace Droplet,
let first boot finish and skip provider setup. Restore the existing connections
from the data volume. If the saved environment file contains `MODEL_ACCESS_KEY`,
disable `omniroute-apply-inference.service` on the replacement before rebooting
so it uses the restored connections without reapplying the preset.

If the public address has changed, update the public URLs in the saved
environment file to match the target before copying it back. The target's Caddy
site must use the same address.

Restore the original environment secrets with the data. Keep the original
`JWT_SECRET` and `API_KEY_SECRET` for session and API key validation, along with
the original `INITIAL_PASSWORD` and `REDIS_PASSWORD` for the stack's
configuration. The kit generates these values on first boot. The data volume
also holds `server.env` with the generated `STORAGE_ENCRYPTION_KEY`, so the
volume restore brings back the key that the stored provider credentials need. If
you set `STORAGE_ENCRYPTION_KEY` in `/opt/omniroute/.env` instead, the saved
environment file restores it.

From the directory containing both backup files, run as root.

```sh
tar -tzf ./omniroute-data.tar.gz >/dev/null &&
  /opt/stop-omniroute.sh &&
  docker inspect omniroute_omniroute-data >/dev/null &&
  cp ./omniroute.env /opt/omniroute/.env &&
  chmod 600 /opt/omniroute/.env &&
  docker run --rm -i -v omniroute_omniroute-data:/app/data \
    docker.io/library/redis:8.6.5-alpine sh -c \
    'find /app/data -mindepth 1 -maxdepth 1 -exec rm -rf {} + && tar -C /app/data -xzf -' \
    < ./omniroute-data.tar.gz &&
  /opt/start-omniroute.sh
```

If the restore stops partway, for example because the disk fills during the
extraction, do not start the stack: the environment file has already been
replaced and the data volume holds partial data. Free disk space (`df -h /` and
`docker system df` show where it went), then run the same restore command
again. To return to the state before the restore instead, run it with the target
backup you took first, its archive and its `omniroute.env`.

After a successful restore, sign in to the dashboard and check the restored
connections under **Providers**.

## Upgrade

Run `/opt/update-omniroute.sh` as root after making a backup. Unless `OMNIROUTE_IMAGE` is set
in `/opt/omniroute/.env`, the Compose file uses `cheaperinference/omniroute:latest`, so an
upgrade without a tag moves to whatever `latest` is at that moment. Pass a version tag, for
example `/opt/update-omniroute.sh 3.8.55`, to pin the version. It runs these steps.

1. Checks that `/opt/omniroute/.env` exists. With no argument it leaves the image
   setting as-is. With a tag argument, it sets `OMNIROUTE_IMAGE` in that file to
   the `cheaperinference/omniroute` image with the supplied tag.
2. Runs `/opt/omniroute/run.sh upgrade`. The wrapper rejects an environment file
   with setup placeholders, pulls the configured Compose images, and runs
   `docker compose up -d --wait` with the kit's Compose file and environment.
3. Attempts to restart Caddy. The script continues if that restart fails.
4. Runs `/opt/status-omniroute.sh`. Check that Caddy is active and the Compose
   services are healthy. The output includes the initial password.

## Rotate the model access key or handle exhausted credits

1. Create a replacement in the DigitalOcean control panel. See
   [managing model access keys](https://docs.digitalocean.com/products/inference/how-to/manage-model-access-keys/).
2. In OmniRoute, open **Providers**, select **DigitalOcean**, and edit the
   existing connection. Replace the key, save and test the connection. If you
   keep `MODEL_ACCESS_KEY` in `/opt/omniroute/.env` for the preset, update that
   copy too and preserve mode `0600`. Revoke the old key in DigitalOcean once
   the replacement works.

Running `/etc/setup_wizard.sh --force` again saves the entered key and calls
`/opt/apply-inference-from-env.sh`. The script sends a POST for a connection
named `DigitalOcean`. When a connection with that name or key already exists,
the POST updates it instead of creating a second one: it replaces the key and
default model, sets the priority back to `1`, and keeps the connection inactive
until its connection test passes. If you changed that connection's priority or
default model, note them first and set them again afterward. The script tries a
PATCH only when the POST fails.

If credits run out, check the billing balance in DigitalOcean and follow
[the Serverless Inference prepayment guide](https://docs.digitalocean.com/products/inference/how-to/manage-serverless-inference-prepayment/).
Then retest the DigitalOcean connection in OmniRoute. To route requests
elsewhere, disable the affected connection in **Providers** and use a model
from another configured provider.

## Uninstall

**Destroying the Droplet permanently deletes its local data.** From the
DigitalOcean control panel, open the Droplet's **Destroy** action. Review any
associated resources before confirming. Afterward, check for separately billed
resources and delete the snapshots, volume snapshots, Reserved IPs, and block
storage volumes you no longer need. Review automated backups and their scheduled
deletion dates under **Backups & Snapshots**. Remove any DNS records you created
for the Droplet. See [destroying a Droplet](https://docs.digitalocean.com/products/droplets/how-to/destroy/),
[removing Reserved IPs](https://docs.digitalocean.com/products/networking/reserved-ips/getting-started/quickstart/),
and [deleting DNS records](https://docs.digitalocean.com/products/networking/dns/how-to/manage-records/).

**In-place removal permanently deletes both Docker volumes and the local
environment file.** If you are keeping the Droplet, stop and disable the
`omniroute.service` and `omniroute-apply-inference.service` systemd units first.
Then run as root.

```sh
docker compose --env-file /opt/omniroute/.env -f /opt/omniroute/compose.yml down -v &&
  rm -rf /opt/omniroute
```

Remove the `/opt/omniroute.env` symlink and `/root/omniroute_info.txt`. Remove the wizard
invocation from `/root/.bashrc` if present. Disable Caddy if it served only
OmniRoute, or remove the OmniRoute site from `/etc/caddy/Caddyfile` if Caddy is
shared.
