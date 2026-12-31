# ── Common base with runtime deps ──────────────────────────────────────────
# Pinned to a patch release (Dependabot bumps it) instead of the floating `26-trixie-slim`
# tag: the floating tag let v3.8.52 ship with node 26.12.0, whose bundled root store still
# trusts the compromised eMudhra intermediates (https://emudhra.we-have-a-problem.com/).
# 26.12.1 is the first 26.x that rejects them, and 26.15.1 fixes the V8 JSON.parse()
# use-after-free vulnerability (CVE-2026-143945); tests/unit/build/docker-ca-baseline.test.mjs
# keeps it from going below that.
FROM node:26.15.1-trixie-slim AS base
WORKDIR /app

# Mirrors for builders whose network cannot reach the default sources
# (deb.debian.org / registry.npmjs.org / nodejs.org). Defaults keep upstream
# behavior byte-identical; override at build time, e.g.:
#   podman build \
#     --build-arg APT_MIRROR=http://mirrors.tuna.tsinghua.edu.cn \
#     --build-arg NPM_REGISTRY=https://registry.npmmirror.com \
#     --build-arg NODE_DIST_URL=https://npmmirror.com/mirrors/node ...
# APT_MIRROR replaces the whole scheme-plus-host. The default matches the base
# image, whose single /etc/apt/sources.list.d/debian.sources lists both
# /debian and /debian-security under http://deb.debian.org, so the default
# substitution changes nothing. A mirror must serve both paths and include its
# own scheme (e.g. http://mirrors.example.cn).
# NODE_DIST_URL, when set, is exported as NODEJS_ORG_MIRROR only for the
# node-gyp rebuild in the builder stage (lib/process-release.js). Left empty,
# the variable is never set and node-gyp uses nodejs.org. The npm config write
# persists in ~/.npmrc for every stage derived from base.
ARG APT_MIRROR=http://deb.debian.org
ARG NPM_REGISTRY=
ARG NODE_DIST_URL=

# `apt-get upgrade` pulls the security-patched versions of the Debian (trixie)
# base-image packages at build time — clears the subset of container-scan CVEs
# (perl / util-linux / systemd / ncurses / zlib / tar / sqlite / shadow / pam …)
# that already have a fix published in trixie. CVEs without an upstream fix yet
# (local-only TOCTOU, etc.) remain until the distro patches them and the image
# is rebuilt; none are reachable from the proxy's request surface at runtime.
RUN --mount=type=cache,id=s/92ca8a61-c1ba-421f-a389-d48ac7258c2d-apt-cache,target=/var/cache/apt,sharing=locked \
  --mount=type=cache,id=s/92ca8a61-c1ba-421f-a389-d48ac7258c2d-apt-lists,target=/var/lib/apt/lists,sharing=locked \
  sed -i -E "s|https?://deb.debian.org|${APT_MIRROR}|g" /etc/apt/sources.list.d/debian.sources \
  && if [ -n "${NPM_REGISTRY}" ]; then npm config set registry "${NPM_REGISTRY}"; fi \
  && apt-get update \
  && apt-get upgrade -y \
  && apt-get install -y --no-install-recommends libsecret-1-0 ca-certificates \
  && rm -rf /var/lib/apt/lists/*

# Match config/ci/toolchain.json before applying the bundled security overlay.
RUN npm install -g --ignore-scripts --no-audit --no-fund npm@11.15.0 \
  && test "$(npm --version)" = 11.15.0 \
  && npm --version

# npm's *bundled* node_modules (brace-expansion, ip-address, tar, undici) are
# npm's own internals — not application dependencies (the app resolves its own,
# already-fixed copies) — but the container scanner reads them off
# /usr/local/lib/node_modules/npm/node_modules and reports 9 HIGH/MEDIUM CVEs.
#
# Refreshing npm does NOT fix them. Measured on npm@12.0.2 (2026-08-12, latest):
#   brace-expansion 5.0.7  (needs >= 5.0.9)   CVE-2026-69152, CVE-2026-14257
#   ip-address      10.2.0 (needs >= 10.5.1)  CVE-2026-69192/-69198/-54272 + the
#                   isLinkLocal / NAT64 local-use SSRF advisories fixed in 10.5.1
#   tar             7.5.19 (needs >= 7.5.21)  GHSA-r292-9mhp-454m
#   undici          6.27.0 (needs >= 6.29.1)  GHSA-2m5v-pch6-74hx and October 2026 fixes
# Apply the reviewed package pins in a separate layer after selecting npm.
#
# Deleting npm from the runner stages is NOT an option: the application shells
# out to npm at runtime (src/lib/services/installers/utils.ts::runNpm for the
# embedded services, src/lib/system/{autoUpdate,globalPackagePath}.ts,
# src/app/api/system/version). The previous version of this comment claimed the
# opposite; it was wrong.
#
# The overlay is semver-compatible with the ranges npm's own tree declares
# (minimatch → brace-expansion ^5.0.5, socks → ip-address ^10.1.1, node-gyp →
# tar ^7.5.4 and undici ^6.25.0 — hence undici stays on the 6.x line, NOT 8.x).
# --install-strategy=nested makes each replacement self-contained, so it cannot
# perturb the versions the rest of npm's flat tree resolves.
RUN set -eux; \
  npm install --prefix /tmp/npm-cve-patch --no-audit --no-fund --ignore-scripts \
    --install-strategy=nested \
    brace-expansion@5.0.12 ip-address@10.7.4 postcss-selector-parser@7.1.6 tar@7.5.22 undici@6.29.1; \
  for pkg in brace-expansion ip-address postcss-selector-parser tar undici; do \
    test -d "/usr/local/lib/node_modules/npm/node_modules/$pkg"; \
    rm -rf "/usr/local/lib/node_modules/npm/node_modules/$pkg"; \
    cp -R "/tmp/npm-cve-patch/node_modules/$pkg" \
      "/usr/local/lib/node_modules/npm/node_modules/$pkg"; \
  done; \
  rm -rf /tmp/npm-cve-patch; \
  node -e "for (const p of ['brace-expansion','ip-address','postcss-selector-parser','tar','undici']) console.log(p, require('/usr/local/lib/node_modules/npm/node_modules/'+p+'/package.json').version);"; \
  npm --version; \
  npm cache clean --force

# ── Builder ────────────────────────────────────────────────────────────────
FROM base AS builder
ARG NODE_DIST_URL=

# No telemetry, anywhere. Disable Next.js's anonymous build-time telemetry
# (it otherwise pings Vercel during `next build`). Set on the builder stage so
# every image build is silent; the runtime never builds, so this covers the
# only phase Next telemetry can fire.
ENV NEXT_TELEMETRY_DISABLED=1

# Build tools for native module compilation
# apt-get update needed here because base's rm -rf clears the shared cache
RUN --mount=type=cache,id=s/92ca8a61-c1ba-421f-a389-d48ac7258c2d-apt-cache,target=/var/cache/apt,sharing=locked \
  --mount=type=cache,id=s/92ca8a61-c1ba-421f-a389-d48ac7258c2d-apt-lists,target=/var/lib/apt/lists,sharing=locked \
  apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json .npmrc ./
# Workspace package manifests MUST be present before `npm ci` so npm materializes
# the workspace and installs its *workspace-only* deps (e.g. safe-regex,
# @toon-format/toon — declared in open-sse/package.json, not hoisted to root).
# Without this, `npm ci` skips them and the application build fails with "Module not
# found" (root cause of the v3.8.39 Docker build break).
COPY open-sse/package.json ./open-sse/package.json
COPY packages/browser-pool/package.json ./packages/browser-pool/package.json
COPY packages/ui-kit/package.json ./packages/ui-kit/package.json
COPY scripts/build/postinstall.mjs ./scripts/build/postinstall.mjs
COPY scripts/build/postinstallSupport.mjs ./scripts/build/postinstallSupport.mjs
COPY scripts/build/native-binary-compat.mjs ./scripts/build/native-binary-compat.mjs
ENV NPM_CONFIG_LEGACY_PEER_DEPS=true
# --ignore-scripts blocks broad dependency install/postinstall hooks, closing
# the supply-chain attack surface where a transitive dep can run arbitrary code
# at install time. better-sqlite3 still needs a native binding for the target
# platform, so rebuild and smoke-test only that known runtime dependency below.
#
# We REQUIRE a committed package-lock.json so resolved dependency versions
# are reproducible.
RUN test -f package-lock.json \
  || (echo "package-lock.json is required for reproducible Docker builds" >&2 && exit 1)
# `npm rebuild <pkg>` re-runs the package's own install script, so under npm 11 +
# `--ignore-scripts` on the parent `npm ci` it depends on npm's script-allowlist
# machinery correctly re-enabling that one package's script. Some self-hosted build
# environments (e.g. Dokploy) hit a broken/incomplete better-sqlite3 native binding
# from that indirection. Invoking `node-gyp rebuild` directly inside the package
# directory bypasses npm's script-running layer entirely and is deterministic
# regardless of npm version or ignore-scripts allowlist behavior.
# node-gyp comes from npm's own bundled copy (deterministic, already in the image)
# instead of `npx --yes`, which would install an arbitrary registry version
# on-demand and run its lifecycle scripts (Sonar docker:S6505).
RUN --mount=type=cache,id=s/92ca8a61-c1ba-421f-a389-d48ac7258c2d-npm-cache,target=/root/.npm \
  npm ci --include=optional --no-audit --no-fund --legacy-peer-deps --ignore-scripts \
  && (cd node_modules/better-sqlite3 \
      && if [ -n "${NODE_DIST_URL}" ]; then export NODEJS_ORG_MIRROR="${NODE_DIST_URL}"; fi \
      && node /usr/local/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js rebuild --force_build=1) \
  && test -f node_modules/better-sqlite3/build/Release/better_sqlite3.node \
  && node -e "require('better-sqlite3')(':memory:').close()" \
  && node -e "const wreq=require('wreq-js'); if(typeof wreq.createTransport!=='function') process.exit(1)"

# Bundler for the image build. The DOCKERFILE default is webpack
# (OMNIROUTE_USE_TURBOPACK=0), deliberately different from the repo's code
# default for local dev and non-Docker builds (Turbopack, =1 — read by
# scripts/dev/run-next.mjs and scripts/build/build-next-isolated.mjs). A bare
# `docker build .` with no build args is what one-click hosts (Railway and
# similar) and ad-hoc self-hosters run, usually on memory-capped builders, and
# Turbopack is the bundler that gets OOM-killed silently there (see the ARG+ENV
# note below). The official images are unaffected: docker-publish.yml already
# pins OMNIROUTE_USE_TURBOPACK=0 explicitly. On a big builder, opt back into
# Turbopack with `--build-arg OMNIROUTE_USE_TURBOPACK=1`: the v3.8.27-era
# TurbopackInternalError panic ("entered unreachable code: there must be a path
# to a root" in ImportTracer::get_traces) no longer reproduces on Next 16.2.9 —
# validated 2026-07-05 with clean amd64 (12min14s, image smoke-tested:
# /api/monitoring/health 200) and arm64 (qemu, exit 0, zero panic strings)
# builds, and Turbopack cut the bare build from 17min to 9min on the same
# 32-core box. See docs/ops/QUALITY_GATE_PLAYBOOK.md Parte 6.
#
# Declared as ARG+ENV, not a bare ENV: a bare ENV shadows any same-named ARG for
# the rest of the stage, so `--build-arg OMNIROUTE_USE_TURBOPACK=0` was silently
# ignored and the webpack escape hatch only ever worked via `-e` at runtime,
# never at build time. Turbopack compiles in native Rust memory that lives outside the
# V8 heap, so OMNIROUTE_BUILD_MEMORY_MB cannot bound it and a memory-constrained
# build host gets SIGKILLed by the cgroup OOM killer with no error message.
ARG OMNIROUTE_USE_TURBOPACK=0
ENV OMNIROUTE_USE_TURBOPACK="${OMNIROUTE_USE_TURBOPACK}"

# Next.js basePath is fixed at build time; pass OMNIROUTE_BASE_PATH here when the
# image should serve under a reverse-proxy subpath without a runtime patch.
ARG OMNIROUTE_BASE_PATH=""
ENV OMNIROUTE_BASE_PATH=$OMNIROUTE_BASE_PATH

# #10273: the dashboard's `frame-ancestors` policy is compiled into the route
# manifest by next.config.mjs (via scripts/build/dashboardEmbed.mjs), so it is
# fixed when the image is built and cannot be flipped with `-e` on a running
# container. Build with `--build-arg DASHBOARD_ALLOW_EMBED=vscode` to produce an
# image whose HTML pages may be framed by the VS Code Simple Browser
# (OmniCopilot's `dashboardOpen: "editor"`). Unset — the default — keeps every
# route on `frame-ancestors 'none'` + X-Frame-Options: DENY. Builder-stage only:
# the runner stage deliberately does not carry it, because a runtime value would
# suggest an effect it cannot have.
ARG DASHBOARD_ALLOW_EMBED=""
ENV DASHBOARD_ALLOW_EMBED=$DASHBOARD_ALLOW_EMBED

# Quota-tracker iframe (/embed/quota only). Empty keeps that path unframable.
# The value is compiled into the CSP at build and read again by the route, so
# the runner stage repeats it. Dashboard and API framing stay denied.
ARG QUOTA_WIDGET_EMBED_ORIGINS=""
ENV QUOTA_WIDGET_EMBED_ORIGINS=$QUOTA_WIDGET_EMBED_ORIGINS

# Docker containers cannot run the MITM/Agent-Bridge stack (no host DNS/cert
# access), so keep @/mitm/manager on the graceful stub (#3390). This flag is
# Docker-only: npm/Electron/VPS builds must bundle the REAL manager (#6344).
ENV OMNIROUTE_MITM_STUB=1

# Raise the V8 heap ceiling for the build. The webpack production optimization
# pass needs more than V8's default ceiling (~2 GB) for a codebase this size; a
# memory-constrained Docker build otherwise dies with "FATAL ERROR: ... JavaScript
# heap out of memory" during the builder stage (#4076). Turbopack's compile is
# native (Rust) and less V8-heap-bound, but the prerender/export phase still runs
# on V8, so keep the ceiling. NODE_OPTIONS propagates to the spawned `next build`
# child (build-next-isolated.mjs → resolveNextBuildEnv spreads process.env).
# Build-only; the runtime heap is set separately on the runner stage
# (OMNIROUTE_MEMORY_MB). Override: `--build-arg OMNIROUTE_BUILD_MEMORY_MB=6144`.
# Default raised 4096 → 6144 (#10060): the Next 16 production pass on a codebase
# this size intermittently OOMs a build worker at 4 GB on memory-tight hosts.
ARG OMNIROUTE_BUILD_MEMORY_MB=6144
ENV NODE_OPTIONS="--max-old-space-size=${OMNIROUTE_BUILD_MEMORY_MB}"

# Cap Next.js build worker pools. Next 16 defaults to `os.cpus().length - 1`
# workers for page-data collection (31 on a 32-core builder); on memory-tight
# hosts 31 workers + webpack's multi-GB heap blow past RAM and a worker dies
# with SIGSEGV at teardown ("worker exited with code: null and signal: SIGSEGV"),
# silently leaving no standalone bundle. Next derives the worker count from
# CIRCLE_NODE_TOTAL (workers = N-1). (#10060)
#
# Lowered 8 → 3 (7 workers → 2) in #11419, then 3 → 2 (2 workers → 1) in #7518.
# Every page-data worker inherits NODE_OPTIONS above, so the ceiling is per
# PROCESS, not per build: 7 workers on a 16 GB GitHub runner (ubuntu-24.04 /
# ubuntu-24.04-arm, 4 vCPU) exhausted the host and buildkit failed the whole
# step with `ResourceExhausted: ... cannot allocate memory`. The compile phase
# always finished ("✓ Compiled successfully in 4.2min"); the kernel killed the
# build right after "Collecting page data using N workers".
#
# #11419's first fix (8 → 3) modeled the per-worker peak as an INFERENCE
# (2560 MB, guessed from "7 workers didn't fit") and assumed the parent
# process's RSS tracked the V8 heap ceiling. Both assumptions were wrong: a
# live VPS reproduction (issue #7518, dmesg OOM-killer report) measured the
# real per-process RSS directly at ~4.5 GB, independent of the NODE_OPTIONS
# heap flag (Turbopack itself is native/Rust, outside the V8 heap) — and it
# applies to the parent process too, not just workers. 2 workers (3 processes
# × 4.5 GB = 13.5 GB) still didn't fit the 12.288 GB (75%) budget on a 16 GB
# runner, matching the still-live publish failures after #11419 merged. 1
# worker (2 processes × 4.5 GB = 9 GB) fits with headroom to spare.
# tests/unit/docker-build-memory-budget.test.ts does the arithmetic against
# the measured figure and fails if either knob is raised past what a 16 GB
# runner holds. Override for a big builder: `--build-arg
# OMNIROUTE_BUILD_WORKERS=8`.
ARG OMNIROUTE_BUILD_WORKERS=2
ENV CIRCLE_NODE_TOTAL=${OMNIROUTE_BUILD_WORKERS}

# Webpack production builds skip the persistent cache unless this is 1 (see
# next.config.mjs). Declared as ARG+ENV so `--build-arg
# OMNIROUTE_WEBPACK_BUILD_CACHE=1` reaches `npm run build`.
ARG OMNIROUTE_WEBPACK_BUILD_CACHE=""
ENV OMNIROUTE_WEBPACK_BUILD_CACHE=$OMNIROUTE_WEBPACK_BUILD_CACHE

COPY . ./
RUN --network=none node scripts/ci/verify-ci-install.mjs
# The cache mount keeps .build/next/cache across builds on the same BuildKit host.
# It holds only the SWC cache unless OMNIROUTE_WEBPACK_BUILD_CACHE=1.
RUN --mount=type=cache,id=s/92ca8a61-c1ba-421f-a389-d48ac7258c2d-next-cache,target=/app/.build/next/cache \
  mkdir -p /app/data \
  && npm run build \
  && node --input-type=module -e "import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; const standaloneRoot = '/app/.build/next/standalone/node_modules/'; const require = createRequire('/app/.build/next/standalone/package.json'); for (const pkg of ['@atjsh/llmlingua-2', '@huggingface/transformers', 'js-tiktoken']) { const resolved = require.resolve(pkg); if (!resolved.startsWith(standaloneRoot)) throw new Error(pkg + ' resolved outside standalone: ' + resolved); await import(pathToFileURL(resolved).href); } const onnxRuntime = require.resolve('onnxruntime-node'); if (!onnxRuntime.startsWith(standaloneRoot)) throw new Error('onnxruntime-node resolved outside standalone: ' + onnxRuntime); await import(pathToFileURL(onnxRuntime).href);"

# ── Runtime OS (Wolfi) ─────────────────────────────────────────────────────
# The runner stages start from Wolfi (Chainguard's open, glibc-based container distro), not
# from Debian. Debian trixie ships its security fixes slowly: 3.8.54 carried 49 HIGH findings
# in the base image and ~150 in -web, almost none with a fix published. Wolfi rebuilds its
# packages as fixes land, so the same runtime scans clean (Trivy 0/0/0/0, measured on the .113
# build host, 2026-11-24). The builder stays on the Debian `base` stage above: Wolfi's glibc
# (2.44) is newer than trixie's (2.41), so the native addons built there run here unchanged.
# Unlike Docker Hardened Images, wolfi-base keeps a shell (busybox) and apk, which the
# entrypoint script, child_process.exec() and the npm-based installers need; unlike Alpine it
# is glibc, which onnxruntime-node requires. Pinned by digest (Dependabot docker bumps it);
# `apk add` then pulls the current, patched package set at build time.
FROM cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd AS runtime-os
WORKDIR /app
# Same `node` user and UID/GID 1000 as the Debian image, so an existing /app/data volume keeps
# working after an upgrade. The Node floor (26.15.1, CVE-2026-143945; supersedes the 26.12.1
# eMudhra root-store rule) matches tests/unit/build/docker-ca-baseline.test.mjs.
# The pinned digest is only the starting point: `apk upgrade` brings the base's own packages
# (glibc, openssl, ...) to the same index `apk add` reads at build time, so a fix published in
# Wolfi reaches the image before the next digest bump. Code scanning alerts #1454-#1487 sat on
# glibc 2.44-r25 and openssl 4.0.3-r8 from the pinned base. The Debian base stage does the same
# with apt-get upgrade. apko writes every base package into /etc/apk/world with its exact version
# (openssl-4.0-libcrypto=4.0.3-r8), and apk upgrade honours those pins, so they are dropped first.
# apk.cgr.dev refused every package download for about two minutes on 2026-12-09 ("Permission
# denied", an HTTP 403, with the index already loaded; Publish to Docker Hub run 48321531517), so
# the upgrade and the install retry up to three times before the build fails.
# APK_PROXY (optional, default off) routes those apk fetches through a proxy on hosts where
# apk.cgr.dev is unreachable directly (apk-tools honours http_proxy/https_proxy). Deliberately
# NOT named http_proxy: Docker's predeclared proxy build-args surface in every RUN — including
# the Node-based npm install steps — where Node's fetch would pick the proxy up globally. With
# a custom ARG, the proxy env is exported only inside the pure-apk RUNs that read it; left
# unset, nothing changes. The same contract applies to the optional ffmpeg step in runner-base
# and in runner-cli-core (which runner-cli inherits).
# The value stays in the image history, so the address must not contain a user name or password.
ARG APK_PROXY=
RUN sed -i 's/[=<>~].*$//' /etc/apk/world \
  && if [ -n "${APK_PROXY:-}" ]; then export http_proxy="$APK_PROXY" https_proxy="$APK_PROXY"; fi \
  && for attempt in 1 2 3; do \
       apk upgrade --no-cache \
         && apk add --no-cache nodejs-26 npm-12 libsecret libstdc++ ca-certificates-bundle tzdata \
         && break; \
       if [ "$attempt" = 3 ]; then exit 1; fi; \
       echo "apk could not fetch packages (attempt $attempt of 3); retrying in 45 s" >&2; \
       sleep 45; \
     done \
  && addgroup -g 1000 node \
  && adduser -u 1000 -G node -h /home/node -s /bin/sh -D node \
  && node -e "const [a,b,c]=process.versions.node.split('.').map(Number); if (a<26 || (a===26 && (b<15 || (b===15 && c<1)))) { console.error('node ' + process.version + ' is below the 26.15.1 floor'); process.exit(1); } console.log('node', process.version);" \
  && npm --version

# ── Runner base ────────────────────────────────────────────────────────────
FROM runtime-os AS runner-base

# Optional for MediaRecorder WebM uploads to MiniMax ASR. Keep the default image lean.
# Uses APK_PROXY as runtime-os does; this stage inherits the ARG from it.
ARG OMNIROUTE_INSTALL_FFMPEG=0
RUN if [ "$OMNIROUTE_INSTALL_FFMPEG" = "1" ]; then \
      if [ -n "${APK_PROXY:-}" ]; then export http_proxy="$APK_PROXY" https_proxy="$APK_PROXY"; fi; \
      apk add --no-cache ffmpeg; \
    fi

LABEL org.opencontainers.image.title="omniroute" \
  org.opencontainers.image.description="Unified AI proxy — route any LLM through one endpoint" \
  org.opencontainers.image.url="https://omniroute.online" \
  org.opencontainers.image.source="https://github.com/cheaper-inference/OmniRoute" \
  org.opencontainers.image.licenses="MIT"

ENV NODE_ENV=production
ENV PORT=20128
ENV HOSTNAME=0.0.0.0
# Runtime heap ceiling. 1024MB is enough for normal traffic but can be tight
# for large fusion-combo panels (many models fanned out in parallel, each
# response buffered in full — see open-sse/services/fusion.ts::FUSION_DEFAULTS
# .maxPanel, issue #1905). Override at `docker run` time with
# `-e OMNIROUTE_MEMORY_MB=2048` (or higher) if you raise fusionTuning.maxPanel
# above the default cap.
ENV OMNIROUTE_MEMORY_MB=1024
ENV NODE_OPTIONS="--max-old-space-size=${OMNIROUTE_MEMORY_MB}"

# Data directory inside Docker — must match the volume mount in docker-compose.yml
ENV DATA_DIR=/app/data
# New Compose named volumes inherit the ownership of their mount points in the image.
RUN mkdir -p /app/data /run/codex-appserver /home/node/.codex \
  && chown node:node /app /app/data /run/codex-appserver /home/node/.codex

# #13679: default the PUBLISHED image to requiring an API key. A bare
# `docker run -p 20128:20128 … cheaperinference/omniroute` (README/QUICK-START
# one-liners) does not pass `--env-file .env`, so without this default the
# anonymous /v1 LLM proxy would be both keyless AND world-reachable on the
# published container. This does NOT change the npm/CLI local-dev default
# (`REQUIRE_API_KEY` stays `"false"` in featureFlags/REQUIRE_API_KEY.ts) — only the
# shipped deployment artifact's posture. docker-compose.yml is unaffected: it
# loads the operator's own `.env` (env_file:) which overrides this ENV, and
# already binds loopback-only by default (#12568). Override with
# `-e REQUIRE_API_KEY=false` for an intentionally keyless deployment.
ENV REQUIRE_API_KEY=true

# Same allowlist the builder compiled into /embed/quota's CSP. Override with -e
# only to narrow it; a runtime value cannot add ancestors the build did not allow.
ARG QUOTA_WIDGET_EMBED_ORIGINS=""
ENV QUOTA_WIDGET_EMBED_ORIGINS=$QUOTA_WIDGET_EMBED_ORIGINS

# `npm run build` (build-next-isolated → assembleStandalone) bundles ALL runtime
# files into .build/next/standalone/ — .next, node_modules, migrations, scripts,
# docs, and the previously hand-COPY'd modules below (@swc/helpers, pino-*, split2,
# migrations). assembleStandalone copies them straight from the builder's
# node_modules, so they are present regardless of NFT/Turbopack trace behaviour.
# The old per-module overrides were therefore pure duplication and were removed
# (build-output-isolation cleanup). See scripts/build/assembleStandalone.mjs
# (EXTRA_MODULE_ENTRIES) for the single source of truth.
COPY --chown=node:node --from=builder /app/.build/next/standalone ./
# better-sqlite3 is the one exception still copied explicitly: assembleStandalone
# only syncs its native build/ dir; the JS wrapper (lib/, package.json) is left to
# Next.js tracing. bootstrap-env requires SQLite BEFORE the standalone server
# starts, so guarantee the complete package independent of trace behaviour.
COPY --chown=node:node --from=builder /app/node_modules/better-sqlite3 ./node_modules/better-sqlite3
RUN test -f /app/node_modules/better-sqlite3/build/Release/better_sqlite3.node
# migrations land at <standalone>/migrations via assembleStandalone; point the runtime at them.
ENV OMNIROUTE_MIGRATIONS_DIR=/app/migrations
# The stopped-volume rollback helper runs with Node, without starting the app.
COPY --chown=node:node --from=builder /app/bin/cli/connectionBreakerRollback.mjs /app/bin/cli/connectionBreakerDowngrade.mjs /app/bin/cli/

# Docker healthcheck script — not traced by Next.js standalone output, so copy
# it explicitly. The HEALTHCHECK CMD references it as `node healthcheck.mjs`.
COPY --chown=node:node --from=builder /app/scripts/dev/healthcheck.mjs ./healthcheck.mjs

# Next.js standalone tracing omits the root LICENSE, so the published image shipped
# without the license text. Copy it explicitly.
COPY --chown=node:node --from=builder /app/LICENSE ./LICENSE

# Every COPY above hands its files to the baked-in `node` non-root user
# (UID/GID 1000) at copy time. Do NOT add a `RUN chown -R node:node /app`
# afterwards: in the overlay filesystem changing ownership rewrites every file
# into a new layer, which stored the ~2 GB standalone build twice (#13990).

EXPOSE 20128

# Drop to non-root before ENTRYPOINT/CMD so every derived stage (runner-cli,
# runner-web) also runs as a non-root user unless they explicitly switch back.
USER node

# Warns if the mounted data volume has wrong ownership
COPY --chmod=755 scripts/check-permissions.sh /app/check-permissions.sh
ENTRYPOINT ["/app/check-permissions.sh"]

# The first boot runs every database migration before the app answers: measured
# 64 s (Node) and 103 s (Bun) on a busy host. Probe failures inside the start
# period are not counted, and the first passing probe marks the container healthy
# at once, so a long period only delays the unhealthy verdict of a failed boot.
HEALTHCHECK --interval=30s --timeout=5s --start-period=180s --retries=3 \
  CMD ["node", "healthcheck.mjs"]

CMD ["node", "dev/run-standalone.mjs"]

# ── Runner Web (web-cookie providers: Gemini Web, Claude Turnstile) ───────────
#
#  Two image flavors:
#    runner-base  →  omniroute:VERSION        Lean base (~500 MB). No browsers.
#    runner-web   →  omniroute:VERSION-web    +Chromium/Playwright (~800 MB).
#
#  Use runner-web when you need web-cookie providers (gemini-web, claude-web,
#  claude-turnstile). For all other providers runner-base is sufficient.
#
#  Build:
#    docker build --target runner-web -t omniroute:web .
#  Compose:
#    build:
#      context: .
#      target: runner-web
FROM runner-base AS runner-web

USER root

# Copy playwright and playwright-core from the builder stage.
# The slim runtime image does not have playwright in node_modules, so npx falls
# back to a registry download — unreliable on CI runners (exits 127 on failure).
# Copying from the builder avoids any network access at image-build time and also
# ensures the same playwright version is available at runtime for web-session providers.
COPY --from=builder /app/node_modules/playwright-core ./node_modules/playwright-core
COPY --from=builder /app/node_modules/playwright ./node_modules/playwright

# xvfb is installed explicitly (#15300): zai-web needs a headed Chromium and the browser pool
# starts a private Xvfb when the container has no DISPLAY.
# Chromium is Playwright's own build, as before. Its system libraries come from Wolfi; the
# list is what Wolfi's chromium package depends on, minus Qt (Playwright's build does not link
# it) and minus Wolfi's chromium itself, whose free channel stopped at 149 and carries hundreds
# of fixed-upstream CVEs. The NSS/NSPR libraries are requested by soname because the `nss`
# package does not ship libnss3.so. The ld-linux check fails the build if any library is
# missing, instead of a launch failing at runtime. Xvfb needs xkbcomp + xkeyboard-config to
# start. The build creates /tmp/.X11-unix owned by `node`, which runs Xvfb.
# Mode 0755 grants write permission only to the owner.
# PLAYWRIGHT_BROWSERS_PATH puts the browsers under /home/node, owned by the runtime user.
# /usr/bin/chromium points to Playwright's build for the system-browser lookups in
# ChatGPT Web, Codex Web, and the Adobe Firefly login.
ENV PLAYWRIGHT_BROWSERS_PATH=/home/node/.cache/ms-playwright
RUN apk add --no-cache fontconfig font-liberation font-opensans gtk-3 mesa mesa-glx \
     so:libnss3.so so:libnssutil3.so so:libsmime3.so so:libnspr4.so \
     so:libX11.so.6 so:libXcomposite.so.1 so:libXdamage.so.1 so:libXext.so.6 so:libXfixes.so.3 \
     so:libXrandr.so.2 so:libasound.so.2 so:libatk-1.0.so.0 so:libatk-bridge-2.0.so.0 so:libatspi.so.0 \
     so:libcairo.so.2 so:libcups.so.2 so:libdbus-1.so.3 so:libexpat.so.1 so:libgbm.so.1 \
     so:libglib-2.0.so.0 so:libpango-1.0.so.0 so:libxcb.so.1 so:libxkbcommon.so.0 so:libudev.so.1 \
     xvfb xkbcomp xkeyboard-config \
  && install -d -o node -g node -m 0755 /tmp/.X11-unix \
  && node node_modules/playwright/cli.js install chromium \
  && for bin in "$PLAYWRIGHT_BROWSERS_PATH"/*/*/chrome "$PLAYWRIGHT_BROWSERS_PATH"/*/*/chrome-headless-shell; do \
       missing="$(/lib/ld-linux-*.so.* --list "$bin" 2>&1 | grep 'not found' || true)"; \
       if [ -n "$missing" ]; then echo "$bin is missing libraries:"; echo "$missing"; exit 1; fi; \
     done \
  && ln -sf "$(node -e 'process.stdout.write(require("playwright-core").chromium.executablePath())')" /usr/bin/chromium \
  && /usr/bin/chromium --version \
  && chown -R node:node /home/node/.cache

ENV PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium

USER node

FROM runner-base AS runner-cli-core

# Shared CLI runtime: retains every supported AI CLI while keeping Docker client
# packages out of the common layer. Deployments without a Docker socket (including
# the homelab image) can stop at runner-cli-no-docker and avoid installing tools
# that cannot reach a daemon. The published runner-cli target below keeps its
# historical Docker client + Compose behavior. Drop back to root briefly so we can
# install system + global npm packages, then return to the `node` non-root user
# before the CMD inherited from runner-base runs.
USER root

# The CLI image can use the internal ChatGPT Web (Codex) Chromium sidecar over
# CDP without installing a second browser in this container.
COPY --from=builder /app/node_modules/playwright-core ./node_modules/playwright-core
COPY --from=builder /app/node_modules/playwright ./node_modules/playwright

# Install system dependencies required by openclaw (git+ssh references).
# Same APK_PROXY contract as runtime-os: exported only inside the pure-apk RUNs below
# (this step and the runner-cli package-install step, which inherits the ARG) — the
# npm-global install RUNs in this stage run Node and must never see a proxy env.
ARG APK_PROXY=
RUN if [ -n "${APK_PROXY:-}" ]; then export http_proxy="$APK_PROXY" https_proxy="$APK_PROXY"; fi \
  && apk add --no-cache git openssh-client \
  && git config --system url."https://github.com/".insteadOf "ssh://git@github.com/"

# Install CLI tools globally. Separate layer from apt for better cache reuse.
# Pinned to exact versions per Diego's diagnosis in #12576 — floating
# `@latest` causes two CI failures:
#   1. `openclaw` ships a breaking major ~weekly; overnight builds silently
#      advance to a version that no longer matches the tested combo stack.
#   2. `codex` / `claude-code` dev pre-releases (`@next`, dist-tags) mutate
#      API surface without notice; reproducible builds need a SHA-pinned dev
#      build, not the floating `@latest`.
# `@qoder-ai/qodercli` (#9292): the Qoder PAT (`pt-*`) login path shells out to
# this binary for WASM-signed Cosy auth; without it the executor's own
# `cli_not_found` handling is correct but every PAT login fails with
# `spawn qodercli ENOENT`. Same pinning rationale as the tools above.
# Install the platform optionals with lifecycle scripts disabled. Claude needs
# its launcher materialized and OpenClaw finalizes its packaged dist offline.
RUN --mount=type=cache,id=s/92ca8a61-c1ba-421f-a389-d48ac7258c2d-npm-cache,target=/root/.npm \
  npm install -g --ignore-scripts --include=optional --no-audit --no-fund @openai/codex@0.177.4 \
  && npm install -g --ignore-scripts --include=optional --no-audit --no-fund @anthropic-ai/claude-code@2.1.347 \
  && npm install -g --ignore-scripts --include=optional --no-audit --no-fund droid@0.212.0 \
  && npm install -g --ignore-scripts --include=optional --no-audit --no-fund openclaw@2026.12.3 \
  && npm install -g --ignore-scripts --include=optional --no-audit --no-fund @qoder-ai/qodercli@1.1.112

RUN --network=none node "$(npm root --global)/@anthropic-ai/claude-code/install.cjs"
RUN --network=none node "$(npm root --global)/openclaw/scripts/postinstall-bundled-plugins.mjs"

USER node

RUN --network=none codex --version \
  && claude --version \
  && droid --version \
  && openclaw --version \
  && qodercli --version

# Docker-client-free CLI flavor for hosts that do not mount /var/run/docker.sock
# and do not set DOCKER_HOST. It still includes Codex, Claude Code, Droid,
# OpenClaw, Qoder CLI, Playwright, and git; only the unusable Docker/Compose
# clients differ.
FROM runner-cli-core AS runner-cli-no-docker

# Backward-compatible generic CLI flavor. Existing builds targeting runner-cli
# retain Docker and Compose clients for operators that connect to a daemon. It
# stays the LAST stage so a build without --target still produces it.
FROM runner-cli-core AS runner-cli

USER root

# APK_PROXY export is step-scoped again (pure apk RUN, no Node); unset = direct.
RUN if [ -n "${APK_PROXY:-}" ]; then export http_proxy="$APK_PROXY" https_proxy="$APK_PROXY"; fi \
  && apk add --no-cache docker-cli docker-compose

USER node
