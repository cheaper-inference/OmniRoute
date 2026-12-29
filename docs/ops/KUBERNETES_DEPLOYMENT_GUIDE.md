---
title: "Kubernetes Deployment Guide"
version: 3.8.51
lastUpdated: 2026-09-22
---

# Kubernetes deployment guide (k3s and k8s)

Manifests and a Helm chart for running OmniRoute on Kubernetes — k3s (single node
or small clusters) and generic k8s.

| Path                             | What it is                                           |
| -------------------------------- | ---------------------------------------------------- |
| `deploy/kubernetes/base/`        | Kustomize base — Deployment, Service, PVC, ConfigMap |
| `deploy/kubernetes/overlays/k3s` | `local-path` storage (Ingress opt-in)                |
| `deploy/kubernetes/overlays/k8s` | cluster-default storage (Ingress opt-in)             |
| `deploy/kubernetes/components/`  | Opt-in pieces: `ingress-nginx`, `ingress-traefik`    |
| `deploy/helm/omniroute/`         | Helm chart (same topology, values-driven)            |
| `omniroute deploy k8s`           | Prints manifests built from this instance's settings |

Related: [Docker guide](../guides/DOCKER_GUIDE.md) ·
[Monitoring — probes](MONITORING_GUIDE.md#kubernetes-probe-recommendations) ·
[SQLite runtime](SQLITE_RUNTIME.md)

---

## Read this before you deploy

**OmniRoute on Kubernetes is a single replica. That is the design, not a
starting point you scale up from.**

Stock OmniRoute is one Node process writing one SQLite file. Two pods bound to
the same volume corrupt the database. Everything below follows from that:

| Constraint            | What it means for you                                                                                                  |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `replicas: 1`, always | The Helm chart **refuses to render** with `replicaCount > 1`. The Kustomize base pins it too.                          |
| `strategy: Recreate`  | RollingUpdate would briefly run two writers. Recreate means **every upgrade is a short full outage**.                  |
| ReadWriteOnce PVC     | The chart refuses any other access mode. Never NFS/CIFS — SQLite corrupts under WAL journaling on network filesystems. |
| No rolling restarts   | Every pod restart drops all in-flight SSE streams and dashboard sessions.                                              |

If you need more capacity, run **N independent releases**, each with its own PVC
— see [Scale-out](#scale-out) below. Multi-writer HA is tracked upstream in
[#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075) and is not a
supported path today.

---

## Prerequisites

- A cluster: k3s ≥ 1.27 or any k8s ≥ 1.27
- `kubectl` (Kustomize is built in), and `helm` ≥ 3.12 for the chart route
- A StorageClass supporting `ReadWriteOnce` with real block storage
- An Ingress controller if you want to expose the dashboard beyond a port-forward

---

## 1. Create the secrets

Never commit these. `deploy/kubernetes/base/secret.example.yaml` is a template
carrying only placeholders and is deliberately **not** referenced by the base
kustomization — applying it would start OmniRoute with fake auth secrets.

```bash
kubectl create namespace omniroute

kubectl -n omniroute create secret generic omniroute-secrets \
  --from-literal=JWT_SECRET="$(openssl rand -base64 48)" \
  --from-literal=API_KEY_SECRET="$(openssl rand -hex 32)" \
  --from-literal=STORAGE_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  --from-literal=INITIAL_PASSWORD="$(openssl rand -base64 24)"
```

Read `INITIAL_PASSWORD` back for your first login, then change it in the
dashboard immediately:

```bash
kubectl -n omniroute get secret omniroute-secrets \
  -o jsonpath='{.data.INITIAL_PASSWORD}' | base64 -d; echo
```

> **`STORAGE_ENCRYPTION_KEY` encrypts provider credentials at rest.** Losing it
> makes every stored provider connection unreadable. Back it up somewhere other
> than the cluster, and rotate it only through the documented re-encryption
> path — never by editing the Secret in place.

---

## 2a. Deploy with Kustomize

```bash
# k3s
kubectl apply -k deploy/kubernetes/overlays/k3s

# generic k8s
kubectl apply -k deploy/kubernetes/overlays/k8s
```

This gives you a ClusterIP Service and **nothing reachable from outside the
cluster**. Reach it with `kubectl port-forward` (§2c) until you have decided
how you want it published.

### Publishing it with an Ingress

Uncomment the `components:` block in your overlay's `kustomization.yaml`:

```yaml
components:
  - ../../components/ingress-nginx # or ingress-traefik on k3s
```

Then edit the host in `deploy/kubernetes/components/ingress-nginx/ingress.yaml`
(`omniroute.example.com`) or `.../ingress-traefik/ingress.yaml`
(`omniroute.local`) before applying. Enabling the component also adds the
NetworkPolicy that lets your ingress controller through the default-deny in the
base — the two travel together on purpose.

Before you expose it, read §3 for the SSE settings your controller needs.

Preview without applying — worth doing before every change:

```bash
kubectl kustomize deploy/kubernetes/overlays/k3s
```

Watch it come up. Cold start runs SQLite migrations, replays the WAL, rebuilds
the file in the legacy call-log offload and reclaims freed pages in the startup
cleanup pass — minutes on a large database. The startup probe
allows 10 minutes before liveness begins counting, and readiness keeps traffic
away for exactly as long as it takes:

```bash
kubectl -n omniroute rollout status deploy/omniroute
kubectl -n omniroute logs -f deploy/omniroute
```

## 2b. Deploy with Helm

```bash
helm upgrade --install omniroute deploy/helm/omniroute \
  --namespace omniroute --create-namespace \
  --set secrets.existingSecret=omniroute-secrets \
  --set persistence.storageClass=local-path \
  --set ingress.enabled=true \
  --set ingress.className=traefik \
  --set ingress.hosts[0].host=omniroute.example.com
```

Prefer `secrets.existingSecret` over `secrets.create=true`: values passed with
`--set` land in Helm release history and in your shell history.

The chart fails fast — with an explanatory message rather than a broken
release — on `replicaCount > 1`, a non-RWO access mode, a shutdown budget that
does not fit the termination grace period, no secret configured, and
`secrets.create` combined with `secrets.existingSecret`.

## 2c. No Ingress yet?

```bash
kubectl -n omniroute port-forward svc/omniroute 20128:20128
# http://localhost:20128
```

---

## 2d. Generate from this instance instead

The manifests above are a starting point you edit. If an instance is already
configured the way you want, `omniroute deploy k8s` prints the equivalent
manifests with those settings filled in, so you do not transcribe ports, origins
and flags by hand.

One difference: these manifests set the same `DATA_DIR` paths for plugins, agent skills, CLI
tool configs and the MiniMax Code sign-in, but keep a writable root filesystem and mount only
the data volume.

It writes to stdout and touches nothing:

```bash
# k3s on this machine
omniroute deploy k8s --target local | kubectl apply -f -

# a cluster other people can reach
omniroute deploy k8s --target vps --host llms.example.com > omniroute.yaml
kubectl --context omniroute-vps apply -f omniroute.yaml
```

The two targets differ only in defaults. `local` assumes k3s here: Traefik,
`local-path` storage, no TLS. `vps` assumes a real hostname in front of a
cluster others can reach, so it turns TLS on, sets `REQUIRE_API_KEY=true`, binds
the cluster's default StorageClass, and derives `LIVE_WS_ALLOWED_ORIGINS` from
the host you pass. Everything else is a flag — `omniroute deploy k8s --help`
lists them.

The command refuses to print a configuration that fails at runtime: a heap
ceiling at or above the memory limit (OOMKilled instead of a recoverable heap
error), a shutdown budget larger than the termination grace period (SSE cut
mid-drain rather than drained), an Ingress with no host. It exits `2` and names
the field.

What it will not do is decide anything the topology forbids: replica count,
update strategy and volume access mode are fixed in the generator, not exposed
as flags.

## 2e. Creating a cluster

If there is no cluster yet, `provision` prints the commands to stand one up:

```bash
omniroute deploy k8s provision --target local
omniroute deploy k8s provision --target vps --server 203.0.113.10
```

**OmniRoute never runs these and never connects to the server.** Provisioning is
a privileged host-level operation; doing it from a long-running proxy would mean
shipping an SSH client and holding a private key — a large standing surface for
a one-off task. You read the commands and run them, the same shape as
[contrib/vps](../../contrib/vps/README.md).

Two details in the VPS output are easy to get wrong by hand:

- **`--tls-san <address>`** puts the public address into the API server
  certificate. Without it the cluster is only reachable as `127.0.0.1`, and a
  remote `kubectl` fails TLS verification with no obvious cause.
- **The kubeconfig k3s writes points at `127.0.0.1`**, which is the VPS itself.
  The plan rewrites that address and renames the context before merging it into
  `~/.kube/config`, so it does not collide with an existing `default`.

Port 6443 is the Kubernetes API. Restrict it by source address, or reach it over
a private network or tunnel — the plan includes a `ufw` step for that. The
resulting kubeconfig is a full cluster credential: treat it like a private key.

Once the context exists, deploy into it with `--context`, exactly as you would
any other cluster.

## 3. Ingress and SSE

This is the step that most often looks like "OmniRoute is hanging" when it is
actually the ingress controller. `/v1/chat/completions` streams; a proxy that
buffers responses holds the whole stream until the provider turn ends.

### ingress-nginx

The k8s overlay already sets these. If you write your own Ingress, keep them:

```yaml
nginx.ingress.kubernetes.io/proxy-buffering: "off"
nginx.ingress.kubernetes.io/proxy-request-buffering: "off"
nginx.ingress.kubernetes.io/proxy-read-timeout: "3600"
nginx.ingress.kubernetes.io/proxy-send-timeout: "3600"
nginx.ingress.kubernetes.io/proxy-body-size: "32m"
```

Without `proxy-buffering: off` the client sees nothing until the response
completes — indistinguishable from a hung request.

### Exposing the dashboard separately

The overlay ships **one** Ingress, which puts the dashboard on the same host and
behind the same authentication as `/v1`. On a private cluster that is fine. On a
reachable one it means the dashboard is only as protected as `INITIAL_PASSWORD`.
The published image sets no default for it, so put a strong value in the Secret.

Two audiences that differ this much do not fit in one Ingress resource, because
they need different authentication. `deploy/kubernetes/overlays/k8s/ingress-split-example.yaml`
shows the split: `/v1` and `/api/v1` on an API host protected by
`REQUIRE_API_KEY=true`, and the dashboard on its own host behind an external
identity provider (oauth2-proxy in the example). To use it, keep the
`ingress-nginx` component enabled (it carries the controller's NetworkPolicy
allowance), add `ingress-split-example.yaml` to the overlay's `resources:`, and
delete the component's single Ingress with a patch, then set both hosts:

```yaml
resources:
  - ../../base
  - ingress-split-example.yaml
components:
  - ../../components/ingress-nginx
patches:
  - patch: |-
      $patch: delete
      apiVersion: networking.k8s.io/v1
      kind: Ingress
      metadata:
        name: omniroute
```

The body-size annotation matters on the API Ingress specifically: it must not
sit below `OMNIROUTE_CHAT_HARD_MAX_BODY_BYTES` (50 MB default), or nginx returns
413 for requests the application would have accepted — and the app's own 413
response, which tells the client to compact and retry, never runs. Saving a
`maxBodySizeMb` above 50 MB in the dashboard needs this annotation raised as well.

### k3s: Traefik timeouts

Traefik streams without buffering, so SSE works out of the box. What it gets
wrong by default is the idle timeout: long provider turns are cut off. Raise it
on the **entrypoint**, not per-Ingress — on k3s that is a `HelmChartConfig`:

```yaml
# /var/lib/rancher/k3s/server/manifests/traefik-config.yaml
apiVersion: helm.cattle.io/v1
kind: HelmChartConfig
metadata:
  name: traefik
  namespace: kube-system
spec:
  valuesContent: |-
    ports:
      web:
        transport:
          respondingTimeouts:
            readTimeout: 0
            idleTimeout: 600s
```

k3s reconciles the file automatically; no restart needed.

### WebSocket

The dashboard's live view uses a WebSocket on port 20132, exposed on the Service
as `live-ws`. Two things must line up or the browser silently falls back to
polling:

1. Route `live-ws` through your Ingress (or use a separate host/path).
2. Set `LIVE_WS_ALLOWED_ORIGINS` to the real dashboard origin — the default only
   allows `localhost`, and a mismatched origin is rejected server-side.

---

## 4. Probes

The manifests follow
[MONITORING_GUIDE.md](MONITORING_GUIDE.md#kubernetes-probe-recommendations):

| Probe     | Target                   | Why                                                   |
| --------- | ------------------------ | ----------------------------------------------------- |
| Startup   | `GET /healthz`, 120 × 5s | Cold start = migrations + WAL replay + file rebuild   |
| Readiness | `GET /healthz`           | Lifecycle state; 200 vs 503                           |
| Liveness  | **tcpSocket** on `http`  | Process-alive only, and cannot be starved by the loop |

**Never point liveness at `/api/monitoring/health`.** It does real DB and
monitoring work and will false-positive under load, restarting your only pod.

### Why liveness is TCP by default

`better-sqlite3` is synchronous. A large checkpoint or a `VACUUM` blocks the
event loop for as long as it runs — minutes on a multi-hundred-MB database on
network storage — and every HTTP handler stops answering while the process is
perfectly healthy. `/livez` is no exception: it shares the loop.

The failure that follows is self-amplifying, and has been observed in
production on this topology: HTTP liveness times out mid-VACUUM → the kubelet
kills the pod → the interrupted write leaves a larger WAL → the next cold start
is slower → it gets killed again.

The asymmetry decides the default. A wrong HTTP liveness restarts a pod
mid-write and grows the data file; a wrong TCP liveness merely lets a
hung-but-listening process survive until someone looks. **Readiness stays on
HTTP** and is what pulls a stalled pod out of the Service — liveness only
exists to restart a process that cannot recover.

Both budgets follow from the same fact:

| Setting                         | Value | Because                                                                           |
| ------------------------------- | ----- | --------------------------------------------------------------------------------- |
| `startupProbe.failureThreshold` | `120` | 10 min for WAL replay + the cold-start rebuild; readiness holds traffic meanwhile |
| `terminationGracePeriodSeconds` | `300` | The post-drain WAL checkpoint has no timeout; a healthy pod exits in ~45s         |

`terminationGracePeriodSeconds` is a **ceiling, not a delay**. `SHUTDOWN_TIMEOUT_MS`
(30s) bounds only the request drain; `closeDbInstance()` then checkpoints the
WAL with no timeout of its own, and a `SIGKILL` mid-checkpoint carries the fat
WAL into the next boot. Note the interaction with `Recreate`: a pod that really
does hang delays the replacement by up to 5 minutes.

To go back to HTTP liveness — defensible on a small database on fast local
storage, where no single SQLite operation can outlast the failure threshold, and
where HTTP catches a wedged server that TCP cannot. Verify with
`PRAGMA wal_checkpoint(TRUNCATE)` timings on your own volume first. Kustomize:

```bash
# add deploy/kubernetes/overlays/k8s/liveness-http.yaml to the overlay's patches:
```

Helm:

```bash
--set probes.livenessType=http
```

---

## 5. Upgrades

```bash
# Kustomize: pin a real tag rather than relying on :latest. This changes only the image
kubectl -n omniroute set image deploy/omniroute omniroute=cheaperinference/omniroute:3.8.56

# Helm (--reuse-values keeps your prior values and does NOT merge new chart defaults)
helm upgrade omniroute deploy/helm/omniroute -n omniroute --reuse-values \
  --set image.tag=3.8.56 \
  --set config.requireApiKey=true \
  --set containerSecurityContext.readOnlyRootFilesystem=true
```

> **Note on `--reuse-values`:** Helm reuses the previous release's stored values
> without merging newly changed defaults from `values.yaml`. Review new chart
> defaults on upgrade — such as `config.requireApiKey=true` and
> `containerSecurityContext.readOnlyRootFilesystem=true` — and pass them explicitly when
> adopting them, with `--set` or with `-f` and a small file of your own that has only the keys
> you are changing. Do not pass the chart's own `values.yaml`: values from `-f` win over the
> reused ones, so it puts every value it sets back to the chart default, including the Secret,
> the image tag and the storage.

<!-- -->

> **Note on Kustomize:** `kubectl set image` does not bring the new manifests. Run
> `kubectl apply -k deploy/kubernetes/overlays/<your-overlay>` for that. It also puts the image
> from the manifests back, so pin the tag in your overlay first.

### Read-only root filesystem when upgrading

The Kustomize base and the Helm chart now run the container with
`readOnlyRootFilesystem: true`. Plugins, generated agent skills, CLI tool configs and the MiniMax
Code sign-in move to `DATA_DIR` with the new manifests even if your root filesystem stays writable,
as in a Helm upgrade with `--reuse-values` or in manifests from `omniroute deploy k8s`. Check
these points before the upgrade:

- **`OMNIROUTE_BASE_PATH` set at runtime.** On start the container rewrites the bundle
  when the variable differs from the subpath the image was built with. That write fails on
  a read-only root and the pod exits. Build the image with
  `--build-arg OMNIROUTE_BASE_PATH=/your-subpath`, or keep `readOnlyRootFilesystem: false`
  (Helm: `--set containerSecurityContext.readOnlyRootFilesystem=false`; Kustomize: a patch
  in your overlay). That second option needs an image built without a subpath, like the
  published one. An image built for a different subpath exits on start even with a writable
  root, so rebuild it.
- **Values you already set.** The ConfigMap now sets `npm_config_cache`,
  `OMNIROUTE_SKILLS_OUTPUT_DIR`, `OMNIROUTE_PLUGINS_DIR`, `CLI_CONFIG_HOME` and
  `MINIMAX_CODE_PROFILE_DIR`. Your own value wins when it comes from the Secret, from
  `extraEnvFrom` or `extraEnv` in Helm, or from a Kustomize patch of `omniroute-config`; it must
  point to a mounted volume. A patch keeps the other keys. If you replace the whole ConfigMap
  with your own, these five are gone: add them to it. If you set `MINIMAX_CODE_AUTH_FILE`, it
  wins over `MINIMAX_CODE_PROFILE_DIR`: point it to a file in a writable folder on a mounted
  volume.
- **A different `DATA_DIR` in Kustomize.** The four folders under `/app/data` in that ConfigMap
  are fixed paths. If you patch `DATA_DIR`, patch them and the volume's `mountPath` too. In
  Helm, the chart derives all of them from `config.dataDir`.
- **Your own volume at `/home/node/.omniroute`, `/home/node/.codex` or `/home/node/.minimax`.**
  Plugins, CLI tool configs and the MiniMax Code sign-in now go to `DATA_DIR`, not to that
  volume. To keep the old paths, set `OMNIROUTE_PLUGINS_DIR=/home/node/.omniroute/plugins`,
  `CLI_CONFIG_HOME=/home/node` (the parent of `.codex`, not `.codex` itself) or
  `MINIMAX_CODE_PROFILE_DIR=/home/node/.minimax`. With that `CLI_CONFIG_HOME`, only the tools
  whose folder is on a mounted volume can save.
- **MiniMax Code requests that fail with `401` after the upgrade.** If the error says
  `MiniMax Code auth profile not found`, there is no sign-in at the new path. Sign in again
  from the MiniMax Code page in the dashboard. If the old folder is on a volume that is still
  mounted, you can set `MINIMAX_CODE_PROFILE_DIR` to it instead, as above. If you move to the
  new path, delete the old `.minimax` folder once requests work and nothing else uses it: it
  still holds tokens in plain text.
- **`DATA_DIR` on a path without a volume.** With a read-only root the app cannot create that
  folder, and the pod is expected to fail on start. Mount a volume there first. In Helm,
  `config.dataDir` moves the mount too.
- **Plugins installed before the upgrade.** Plugins now live in `<DATA_DIR>/plugins`. The
  earlier location was inside the container, so its files do not survive the new pod while
  the plugin stays registered with the old path, and uninstalling or upgrading it then fails.
  Uninstall your plugins before the upgrade and install them again after it. Local-path
  installs now read from `<DATA_DIR>/plugin-sources`. If you already upgraded, follow the
  steps below this list.
- **Generated agent skills.** `POST /api/agent-skills/generate` with `dryRun: false` writes to
  `<DATA_DIR>/agent-skills`. Treat that folder as an export: the dashboard keeps reading the
  `SKILL.md` files bundled in the image, and the hand-written blocks of those files are not
  copied into the export. With `prune: true` the generator deletes every directory there that
  is not in the catalog, so keep nothing else in it. It refuses a folder that overlaps
  `<DATA_DIR>/skills`.
- **CLI tool screens that stop saving.** The Cline, Kilo, Letta and Omp screens write to the
  home directory of the container user, which is now read-only, so saving there returns an
  error. The Hermes Agent screen does too, unless `HERMES_HOME` points to a mounted volume.
  Those files used to be lost with the pod. Configure these tools on your own machine.
- **Embedded CLIProxyAPI accounts.** The service keeps its accounts in
  `/home/node/.cli-proxy-api`, a temporary volume in these manifests. They are lost when the
  pod is replaced, as before.
- **Embedded OpenWA.** It downloads its browser to the home directory of the container user,
  which is now read-only, so installing or starting it may fail. If you use it, keep
  `readOnlyRootFilesystem: false`.
- **Local memory embeddings with Transformers.js.** This option is off by default. The model is
  downloaded inside `/app/node_modules`, so with a read-only root it is expected to fail. Keep
  `readOnlyRootFilesystem: false` if you use it.
- **Files that now outlive the pod.** `<DATA_DIR>/cli-home` holds the CLI tool configs
  written from the dashboard, such as `.codex/auth.json` and `.claude/settings.json`, and
  `<DATA_DIR>/minimax` holds the MiniMax Code sign-in. They contain API keys and OAuth tokens
  in plain text: `STORAGE_ENCRYPTION_KEY` covers the database, not these files. Restrict access
  to the volume and its snapshots as you do for the Secret. To remove the MiniMax Code sign-in,
  delete `<DATA_DIR>/minimax`, its default place. If you set `MINIMAX_CODE_PROFILE_DIR` or
  `MINIMAX_CODE_AUTH_FILE`, delete the folder or file it points to instead (the file wins when
  both are set). Deleting the connection in the dashboard leaves the sign-in in place.
  OmniRoute does not revoke the token at MiniMax: do that in your MiniMax account, if it
  offers the option. Files in `<DATA_DIR>/plugins` stay too, and active plugins load again on the
  first request after a start: to remove a plugin, uninstall it. Restarting the pod is not
  enough.
- **The `-web` image.** It was not tested with these manifests. The `/tmp` volume hides the
  `/tmp/.X11-unix` directory that the image creates for Xvfb, so providers that need a headed
  browser may fail. Test them before you rely on that image here.

If you upgraded with plugins still installed, point the plugin root back at the old path,
uninstall them, and restore it. Each `set env` restarts the pod:

```bash
kubectl -n omniroute set env deploy/omniroute OMNIROUTE_PLUGINS_DIR=/home/node/.omniroute/plugins
kubectl -n omniroute rollout status deploy/omniroute
kubectl -n omniroute port-forward svc/omniroute 20128:20128
# Uninstall each old plugin at http://localhost:20128/dashboard/plugins, then stop the port-forward
kubectl -n omniroute set env deploy/omniroute OMNIROUTE_PLUGINS_DIR-
```

These commands use the Kustomize names, which are also the Helm names when the release is
called `omniroute`. The trailing `-` removes the override, so the value from the ConfigMap
applies again. Then install the plugins again.

**Every upgrade is a full outage.** Recreate terminates the only pod before
starting its replacement:

1. `preStop` sleeps 15s so the Service drops the endpoint before SIGTERM.
2. In-flight SSE drains for up to `SHUTDOWN_TIMEOUT_MS` (30s default). New
   requests reaching the dying process get `503` with a `Retry-After` hint.
3. The endpoint stays empty until the new pod is Ready — clients hitting the
   ingress in that window get a controller-generated `502`, not OmniRoute JSON.

Drain clients first if you can. `:latest` only moves when a stable release
promotes it, so it lags merged fixes — pin `:X.Y.Z` or a digest for anything
you care about.

### The Ingress is no longer applied by default

Until this release both Kustomize overlays listed `ingress.yaml` under
`resources`, so `kubectl apply -k` published `/` through an Ingress on a fresh
install. That is what [#21008](https://github.com/cheaper-inference/OmniRoute/issues/21008)
described: a keyless, internet-reachable `/v1`. The key is now required
(§"API key enforcement" below), and the Ingress has moved to an opt-in
component.

**This changes what an upgrade does.** `kubectl apply -k` no longer manages an
Ingress, and because the object is gone from the built output, `kubectl apply
--prune` or Argo CD / Flux syncing this directory **will delete the Ingress you
are currently serving through**, and the host stops answering.

Before upgrading, either:

- uncomment the `components:` block in your overlay as shown in §2a, which
  keeps the Ingress under Kustomize exactly as before; or
- accept that the Ingress is now yours to manage, and remove it from the
  pruning scope of whatever applies these manifests.

A plain `kubectl apply -k` without `--prune` leaves an existing Ingress object
alone, but it still installs the default-deny NetworkPolicy below. On a cluster
that enforces it (stock k3s included), the controller in its own namespace can
no longer reach the pod, and the retained Ingress stops serving. Keeping the
Ingress out of the pruning scope is therefore not enough on its own: if you
manage the Ingress yourself, also apply the matching controller allow policy
(`networkpolicy-allow-ingress-nginx.yaml` or
`networkpolicy-allow-ingress-traefik.yaml` from `deploy/kubernetes/components/`)
before upgrading.

### A default-deny NetworkPolicy now ships in the base

`deploy/kubernetes/base/networkpolicy.yaml` adds an ingress default-deny for
the OmniRoute pod, plus an allow for traffic from inside the namespace on both
ports (20128, and 20132 for the live WebSocket). Other pods in the namespace,
such as a Redis, are not selected and keep the access they had. Each ingress
component brings the allow rule for its own controller.

This only takes effect where something enforces NetworkPolicy — Calico, Cilium
and Weave do. Plain flannel does not, but **stock k3s enforces them**: it runs
an embedded kube-router policy controller alongside flannel unless the server
was started with `--disable-network-policy`.

Where it is enforced, check two things after upgrading:

- **Monitoring from another namespace.** Prometheus running outside the
  OmniRoute namespace is blocked. `networkpolicy.yaml` carries a commented
  `omniroute-allow-monitoring` policy — uncomment it and set your monitoring
  namespace's name.
- **Anything else reaching in from outside the namespace**, such as a gateway, a
  service mesh sidecar injected from elsewhere, or a LoadBalancer or NodePort
  Service you added, needs its own allow rule.

Egress is deliberately not restricted: OmniRoute's job is calling provider APIs,
and a default-deny egress would need a rule per endpoint and would break the
moment a catalog synced.

### API key enforcement when upgrading with Kustomize or Helm

The Kustomize base now sets `REQUIRE_API_KEY` to `"true"`, and the Helm chart
defaults to `config.requireApiKey: true`. Before enabling enforcement, create keys
in the dashboard's **API Manager** (`/dashboard/api-manager`) and configure clients
to send them. Clients that omit the key will receive `401`.

For Helm upgrades, `--reuse-values` carries forward the previous release's values.
Pass `--set config.requireApiKey=true` explicitly to `helm upgrade` to enable
enforcement. To keep keyless access, pass `--set config.requireApiKey=false`.

In **Feature Flags** (`/dashboard/settings/feature-flags`), check for a stored
`REQUIRE_API_KEY=false` override and reset that flag if you are enabling enforcement.
With either deployment method, a SQLite override takes precedence over the ConfigMap
value and survives a restart.

For Kustomize, recreate the pod after applying the manifests so it picks up the new
environment value. The `Recreate` strategy causes a brief outage while the replacement starts.
Once the pod is Ready, send a valid `POST /v1/chat/completions` request with a
configured model through the Ingress or, if disabled, through a port-forward.
Expect `401` without a key and `200` when you repeat the request with a valid
bearer key. Avoid `GET /v1/models` for this check. Its own authentication rules
can return `401` even when `REQUIRE_API_KEY` is `"false"`.

---

## 6. Storage and backups

| Cluster        | StorageClass                  | Caveat                                                                 |
| -------------- | ----------------------------- | ---------------------------------------------------------------------- |
| k3s            | `local-path` (default)        | Node-local: the pod is pinned to one node and data dies with that node |
| k3s multi-node | Longhorn                      | Survives node loss; still RWO                                          |
| Managed k8s    | Cluster default (EBS/PD/etc.) | Must be RWO block storage                                              |

Never put `DATA_DIR` on NFS or CIFS. SQLite WAL journaling corrupts there.

Do not mount the data volume in another pod.
[`ReadWriteOnce`](https://kubernetes.io/docs/concepts/storage/persistent-volumes/#access-modes)
limits it to one node, not to one pod, so a second pod on the same node can still mount it. A
second writer can corrupt the database, and the volume also holds tokens in plain text.

**Size the volume for telemetry growth, not just for configuration.** The control
plane is small — provider connections, keys, combos are hundreds of rows — but
`conversation_turn_nodes` and `agentic_conversations` currently have no retention
path and grow with traffic (a reported ~190 MB/day under agentic load). Until
[#12453](https://github.com/cheaper-inference/OmniRoute/issues/12453) lands, treat the
PVC as sized by your retention window, and watch actual growth before trusting
the 10Gi/20Gi defaults here.

OmniRoute writes its database to `$DATA_DIR/storage.sqlite` and takes its own
consistent snapshots into `$DATA_DIR/db_backups/` (`src/lib/db/backup.ts`, on by
default — `DISABLE_SQLITE_AUTO_BACKUP=false`). Copy those out rather than the
live file: `storage.sqlite` runs in WAL mode, so a plain `cp` under a live
writer can capture a torn database. The published image ships no `sqlite3` CLI.

```bash
POD=$(kubectl -n omniroute get pod -l app.kubernetes.io/name=omniroute \
  -o jsonpath='{.items[0].metadata.name}')

kubectl -n omniroute exec "$POD" -- ls -1t /app/data/db_backups | head -5
kubectl -n omniroute cp "omniroute/$POD:/app/data/db_backups" ./omniroute-backups
```

The dashboard exposes the same snapshots under **Settings → Database backups**
(`/api/db-backups`), including on-demand creation and restore. That API is
loopback-only by route guard, so drive it from the dashboard or a port-forward —
it is not reachable through the Ingress.

The Helm PVC carries `helm.sh/resource-policy: keep`, so `helm uninstall` leaves
the database behind. Delete it deliberately.

---

## 7. Sizing

One Node process is one V8 heap. Two overlapping large `/v1/responses` requests
(~3 MiB / ~750k tokens) can abort a heap at ~12 GiB — see
[#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

| Workload                 | requests     | limits   | `config.maxOldSpaceSizeMb` |
| ------------------------ | ------------ | -------- | -------------------------- |
| Dashboard + light chat   | 250m / 512Mi | 1 / 2Gi  | 1536                       |
| Default (chart)          | 250m / 512Mi | 2 / 4Gi  | 3072                       |
| Coding agents, large SSE | 1 / 4Gi      | 4 / 16Gi | 12288                      |

Keep `maxOldSpaceSizeMb` **below** the memory limit. If V8's ceiling exceeds the
cgroup, the kernel OOM-kills the pod instead of Node raising a recoverable heap
error — you lose the process and every in-flight stream with no useful log.

Heavyweight chat admission (`src/shared/middleware/chatBodyAdmission.ts`) derives
its budget from the process's real memory ceiling. Two knobs are worth knowing
before you tune anything, because their interaction is not obvious:

- **`OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` is a legacy count cap that only binds
  when you set it.** Left unset it resolves to effectively unlimited, and the
  auto-derived ingest byte budget is what actually gates. Setting it — to `4`,
  say — _enables_ the count cap rather than relaxing anything. If parallel agent
  sessions are hitting `chat_admission_busy`, the byte budget is the constraint,
  and more memory is the lever; adding this variable makes it stricter.
- **`OMNIROUTE_CHAT_ADMISSION_QUEUE_MS`** bounds how long a heavy request waits
  for capacity before a retryable 503. Agent loops fan out sub-requests that land
  on the gate together, so a short wait serializes the burst instead of burning
  the client's retry budget.

Leave the rest of the `OMNIROUTE_CHAT_ADMISSION_*` family alone unless you have
measured a reason: raising them on an already-sized process reintroduces the
heap abort.

### Scale-out

To serve more than ~2 concurrent large jobs, install the chart **N times**:

```bash
helm install omniroute-1 deploy/helm/omniroute -n omniroute \
  --set secrets.existingSecret=omniroute-secrets
helm install omniroute-2 deploy/helm/omniroute -n omniroute \
  --set secrets.existingSecret=omniroute-secrets
```

Each release gets its own PVC, its own SQLite file, and its own dashboard. Front
them with any load balancer; sticky-by-API-key is enough. Provider credentials
must be duplicated into each instance, and call logs stay partitioned per
instance. Optionally share quota counters with
`QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` — Redis is a shared counter
store, not shared SQLite.

---

## 8. Troubleshooting

| Symptom                                           | Cause                                                                                                                                                                                                               |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pod restarts under load                           | HTTP liveness timing out on a busy event loop. The base manifests already use TCP — check you did not apply `liveness-http.yaml` or `--set probes.livenessType=http`                                                |
| Streaming responses arrive all at once at the end | Ingress response buffering is on                                                                                                                                                                                    |
| Long requests cut off mid-stream                  | Ingress read/idle timeout too low                                                                                                                                                                                   |
| `502` right after an upgrade                      | Expected: the Recreate empty-endpoint window                                                                                                                                                                        |
| Pod `Pending`, PVC `Pending`                      | No default StorageClass, or the class cannot do RWO                                                                                                                                                                 |
| `OOMKilled`                                       | `maxOldSpaceSizeMb` ≥ memory limit                                                                                                                                                                                  |
| Dashboard live view stuck                         | `LIVE_WS_ALLOWED_ORIGINS` does not match the browser origin, or `live-ws` is not routed                                                                                                                             |
| Ingress created but nothing routes                | The `ingressClassName` names a controller the cluster does not run. A k3s installed with `--disable=traefik` has no `traefik` class, and the API server accepts the object anyway. Check `kubectl get ingressclass` |
| `database is locked` / corruption                 | Two writers, or the PVC is on NFS/CIFS                                                                                                                                                                              |
| Restart loop that gets slower each time           | A probe is killing the pod mid-VACUUM/checkpoint, growing the WAL. Check the startup budget and that liveness is TCP                                                                                                |

```bash
kubectl -n omniroute describe pod -l app.kubernetes.io/name=omniroute
kubectl -n omniroute logs deploy/omniroute --previous   # after a restart
# The image ships neither wget nor curl — node is the only HTTP client in it.
# healthcheck.mjs is the same probe the Docker HEALTHCHECK uses; exit 0 is healthy.
kubectl -n omniroute exec deploy/omniroute -- node healthcheck.mjs

# Or reach it from your machine, which also exercises the Service:
kubectl -n omniroute port-forward svc/omniroute 20128:20128 &
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:20128/healthz
```
