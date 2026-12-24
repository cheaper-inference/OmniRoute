// tests/unit/k8s-helm-security-hardening-20998.test.mjs
//
// Regression guards for the Kubernetes & Helm follow-up hardening wave of #20998
// (issues #21008 and #21014, base commit 5ffa68e835442a12ed1204a2eebf4076c298aecb):
//
//   1. F4 / F6 (P1, #21008) — deploy/kubernetes/base/configmap.yaml and
//      deploy/helm/omniroute/values.yaml must require an API key by default
//      (REQUIRE_API_KEY="true" / config.requireApiKey=true), no overlay may
//      silently revert that posture, NOTES.txt must document both keyed default
//      and explicit keyless warning, and /healthz must stay unauthenticated so
//      startupProbe/readinessProbe remain 200 under REQUIRE_API_KEY=true.
//   2. F8 (P3, #21014) — deploy/kubernetes/base/deployment.yaml and
//      deploy/helm/omniroute/values.yaml + templates/deployment.yaml must set
//      readOnlyRootFilesystem: true with writable mounts for DATA_DIR (/app/data),
//      /tmp (emptyDir), and /app/.build/next/cache (emptyDir matching distDir).

import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { load as yamlLoad, loadAll as yamlLoadAll } from "js-yaml";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (rel) => readFileSync(path.join(ROOT, rel), "utf8");
const loadDocs = (rel) => yamlLoadAll(read(rel)).filter((d) => d && typeof d === "object");
const loadDoc = (rel) => {
  const doc = yamlLoad(read(rel));
  assert.ok(doc && typeof doc === "object", `expected YAML object in ${rel}`);
  return doc;
};

function findKubectl() {
  for (const candidate of [
    "kubectl",
    path.join(homedir(), ".docker", "bin", "kubectl"),
    "/usr/local/bin/kubectl",
  ]) {
    try {
      execFileSync(candidate, ["version", "--client"], { stdio: "ignore" });
      return candidate;
    } catch {
      // continue probing
    }
  }
  return null;
}

const KUBECTL = findKubectl();

// ── 1. F4 & F6: REQUIRE_API_KEY default true in Kustomize + Helm (#21008) ────

test('k8s base ConfigMap defaults REQUIRE_API_KEY to "true" (#21008)', () => {
  const cm = loadDoc("deploy/kubernetes/base/configmap.yaml");
  assert.equal(cm.kind, "ConfigMap");
  assert.equal(
    cm.data?.REQUIRE_API_KEY,
    "true",
    'deploy/kubernetes/base/configmap.yaml must ship REQUIRE_API_KEY: "true" so overlays with Ingress never expose keyless /v1/*'
  );
});

test("no k8s overlay reverts REQUIRE_API_KEY back to false (#21008)", () => {
  const overlaysRoot = path.join(ROOT, "deploy/kubernetes/overlays");
  const overlays = readdirSync(overlaysRoot).filter((d) =>
    statSync(path.join(overlaysRoot, d)).isDirectory()
  );
  assert.ok(overlays.length >= 2, "expected k8s and k3s overlays");

  for (const overlay of overlays) {
    const dir = path.join(overlaysRoot, overlay);
    for (const file of readdirSync(dir)) {
      if (!file.endsWith(".yaml")) continue;
      for (const doc of loadDocs(`deploy/kubernetes/overlays/${overlay}/${file}`)) {
        if (doc.kind === "ConfigMap" && doc.data && "REQUIRE_API_KEY" in doc.data) {
          assert.equal(
            doc.data.REQUIRE_API_KEY,
            "true",
            `overlay ${overlay}/${file} must not disable REQUIRE_API_KEY by default`
          );
        }
      }
    }
  }
});

test("Helm chart defaults config.requireApiKey to true and documents it in NOTES.txt (#21008)", () => {
  const values = loadDoc("deploy/helm/omniroute/values.yaml");
  assert.equal(
    values.config?.requireApiKey,
    true,
    "deploy/helm/omniroute/values.yaml must default config.requireApiKey to true"
  );

  const cmTpl = read("deploy/helm/omniroute/templates/configmap.yaml");
  assert.match(
    cmTpl,
    /REQUIRE_API_KEY:\s*\{\{\s*\.Values\.config\.requireApiKey\s*\|\s*quote\s*\}\}/,
    "Helm ConfigMap template must render REQUIRE_API_KEY from .Values.config.requireApiKey"
  );

  const notes = read("deploy/helm/omniroute/templates/NOTES.txt");
  assert.match(notes, /if \.Values\.config\.requireApiKey/, "NOTES.txt must cover keyed default");
  assert.match(notes, /config\.requireApiKey=true/, "NOTES.txt must state API key auth is on");
  assert.match(notes, /config\.requireApiKey is false/, "NOTES.txt must keep the keyless warning");
});

test("Kubernetes startup/readiness /healthz probes remain exempt from REQUIRE_API_KEY", () => {
  const deploy = loadDoc("deploy/kubernetes/base/deployment.yaml");
  const container = deploy.spec?.template?.spec?.containers?.[0];
  assert.equal(container?.startupProbe?.httpGet?.path, "/healthz");
  assert.equal(container?.readinessProbe?.httpGet?.path, "/healthz");

  // /healthz must stay out of src/proxy.ts matcher and import no auth layer so
  // enabling REQUIRE_API_KEY="true" never causes probe 401s.
  const proxySrc = read("src/proxy.ts");
  assert.doesNotMatch(proxySrc, /\/healthz/, "/healthz must remain outside src/proxy.ts matcher");
  const healthzSrc = read("src/app/healthz/route.ts");
  assert.doesNotMatch(healthzSrc, /apiAuth|routeGuard|requireApiKey/i);
});

// ── 2. F8: readOnlyRootFilesystem: true + writable emptyDir mounts (#21014) ──

test("k8s base Deployment enforces readOnlyRootFilesystem: true with emptyDir mounts (#21014)", () => {
  const deploy = loadDoc("deploy/kubernetes/base/deployment.yaml");
  const podSpec = deploy.spec?.template?.spec;
  const container = podSpec?.containers?.[0];
  assert.ok(container, "expected omniroute container");

  assert.equal(
    container.securityContext?.readOnlyRootFilesystem,
    true,
    "container.securityContext.readOnlyRootFilesystem must be true"
  );
  assert.equal(container.securityContext?.allowPrivilegeEscalation, false);
  assert.deepEqual(container.securityContext?.capabilities?.drop, ["ALL"]);

  assert.equal(
    loadDoc("deploy/kubernetes/base/configmap.yaml").data?.npm_config_cache,
    "/tmp/npm-cache",
    "ConfigMap must point npm_config_cache at writable /tmp/npm-cache under readOnlyRootFilesystem"
  );

  // Verify next.config.mjs still uses .build/next so the cache mount path stays accurate.
  const nextCfg = read("next.config.mjs");
  assert.match(nextCfg, /\.build\/next/, "re-check Next.js distDir if next.config.mjs changed");

  const mounts = new Map((container.volumeMounts ?? []).map((m) => [m.mountPath, m.name]));
  assert.equal(mounts.get("/app/data"), "data", "DATA_DIR (/app/data) must stay mounted");
  assert.ok(mounts.has("/tmp"), "must mount writable /tmp for Node/SQLite temp files");
  assert.ok(
    mounts.has("/app/.build/next/cache"),
    "must mount writable /app/.build/next/cache for Next.js standalone distDir"
  );

  const volumes = new Map((podSpec.volumes ?? []).map((v) => [v.name, v]));
  assert.ok(volumes.get("data")?.persistentVolumeClaim, "data volume must stay backed by PVC");
  assert.ok(
    volumes.get(mounts.get("/tmp"))?.emptyDir !== undefined,
    "/tmp volume must be an emptyDir"
  );
  assert.ok(
    volumes.get(mounts.get("/app/.build/next/cache"))?.emptyDir !== undefined,
    "/app/.build/next/cache volume must be an emptyDir"
  );
});

test("Helm chart enforces readOnlyRootFilesystem: true and mounts emptyDir volumes (#21014)", () => {
  const values = loadDoc("deploy/helm/omniroute/values.yaml");
  assert.equal(
    values.containerSecurityContext?.readOnlyRootFilesystem,
    true,
    "deploy/helm/omniroute/values.yaml must default containerSecurityContext.readOnlyRootFilesystem to true"
  );

  const deployTpl = read("deploy/helm/omniroute/templates/deployment.yaml");
  const configMapTpl = read("deploy/helm/omniroute/templates/configmap.yaml");
  assert.match(configMapTpl, /^  npm_config_cache:/m, "Helm ConfigMap must set npm_config_cache");
  assert.match(
    configMapTpl,
    /npm_config_cache:\s*"\/tmp\/npm-cache"/,
    "Helm ConfigMap npm_config_cache path"
  );
  assert.match(deployTpl, /mountPath:\s*\/tmp/, "Helm Deployment must mount /tmp");
  assert.match(
    deployTpl,
    /mountPath:\s*\/app\/\.build\/next\/cache/,
    "Helm Deployment must mount /app/.build/next/cache"
  );
  assert.match(deployTpl, /emptyDir:\s*\{\}/, "Helm Deployment must define emptyDir volumes");
});

test("k8s base Deployment and Helm chart point OMNIROUTE_PLUGINS_DIR under DATA_DIR (#21014)", () => {
  assert.equal(
    loadDoc("deploy/kubernetes/base/configmap.yaml").data?.OMNIROUTE_PLUGINS_DIR,
    "/app/data/plugins",
    "k8s base ConfigMap must keep the plugin scanner and installer on the writable /app/data volume"
  );

  assert.match(
    read("deploy/helm/omniroute/templates/configmap.yaml"),
    /^  OMNIROUTE_PLUGINS_DIR: \{\{ printf "%s\/plugins" \(\.Values\.config\.dataDir \| trimSuffix "\/"\) \| quote \}\}$/m,
    "Helm ConfigMap must derive OMNIROUTE_PLUGINS_DIR from config.dataDir"
  );
});

test("k8s base Deployment and Helm chart point CLI_CONFIG_HOME under DATA_DIR (#21014)", () => {
  assert.equal(
    loadDoc("deploy/kubernetes/base/configmap.yaml").data?.CLI_CONFIG_HOME,
    "/app/data/cli-home",
    "k8s base ConfigMap must keep the CLI tool config writes on the writable /app/data volume"
  );

  assert.match(
    read("deploy/helm/omniroute/templates/configmap.yaml"),
    /^  CLI_CONFIG_HOME: \{\{ printf "%s\/cli-home" \(\.Values\.config\.dataDir \| trimSuffix "\/"\) \| quote \}\}$/m,
    "Helm ConfigMap must derive CLI_CONFIG_HOME from config.dataDir"
  );
});

test("k8s base and Helm chart keep the MiniMax Code sign-in under DATA_DIR (#21014)", () => {
  assert.equal(
    loadDoc("deploy/kubernetes/base/configmap.yaml").data?.MINIMAX_CODE_PROFILE_DIR,
    "/app/data/minimax",
    "k8s base ConfigMap must keep the MiniMax Code profile on the writable /app/data volume"
  );

  assert.match(
    read("deploy/helm/omniroute/templates/configmap.yaml"),
    /^  MINIMAX_CODE_PROFILE_DIR: \{\{ printf "%s\/minimax" \(\.Values\.config\.dataDir \| trimSuffix "\/"\) \| quote \}\}$/m,
    "Helm ConfigMap must derive MINIMAX_CODE_PROFILE_DIR from config.dataDir"
  );
});

test("the writable-path defaults never override an operator's own value (#21014)", () => {
  const keys = [
    "npm_config_cache",
    "OMNIROUTE_SKILLS_OUTPUT_DIR",
    "OMNIROUTE_PLUGINS_DIR",
    "CLI_CONFIG_HOME",
    "MINIMAX_CODE_PROFILE_DIR",
  ];
  const container = loadDoc("deploy/kubernetes/base/deployment.yaml").spec.template.spec
    .containers[0];
  const configMap = loadDoc("deploy/kubernetes/base/configmap.yaml").data;
  const deployTpl = read("deploy/helm/omniroute/templates/deployment.yaml");
  const configMapTpl = read("deploy/helm/omniroute/templates/configmap.yaml");
  for (const key of keys) {
    // `env` beats every envFrom source, so a default there would hide the operator's value.
    assert.ok(!(container.env ?? []).some((e) => e.name === key), `${key} must not be in env`);
    assert.ok(configMap[key], `k8s base ConfigMap must set ${key}`);
    assert.doesNotMatch(deployTpl, new RegExp(`name: ${key}\\b`));
    assert.match(configMapTpl, new RegExp(`^  ${key}: `, "m"));
  }
  // The last envFrom source wins: the ConfigMap must stay first.
  assert.deepEqual(
    container.envFrom.map((source) => Object.keys(source)[0]),
    ["configMapRef", "secretRef"]
  );
  assert.match(deployTpl, /configMapRef:[\s\S]*secretRef:[\s\S]*\.Values\.extraEnvFrom[\s\S]*env:/);
});

test("omniroute deploy k8s sets the same writable-path defaults as the base ConfigMap (#21014)", async () => {
  const { buildConfigMap, defaultSpec } =
    await import("../../src/lib/deploy/kubernetes/manifestGenerator.ts");
  const base = loadDoc("deploy/kubernetes/base/configmap.yaml").data;
  const generated = buildConfigMap(defaultSpec("local")).data;
  for (const key of [
    "npm_config_cache",
    "OMNIROUTE_SKILLS_OUTPUT_DIR",
    "OMNIROUTE_PLUGINS_DIR",
    "CLI_CONFIG_HOME",
    "MINIMAX_CODE_PROFILE_DIR",
  ]) {
    assert.ok(base[key], `k8s base ConfigMap must set ${key}`);
    assert.equal(generated[key], base[key], key);
  }
});

test("both manifests mount a writable emptyDir for the embedded CLIProxyAPI accounts (#21014)", () => {
  const mountPath = "/home/node/.cli-proxy-api";
  const podSpec = loadDoc("deploy/kubernetes/base/deployment.yaml").spec.template.spec;
  const mount = podSpec.containers[0].volumeMounts.find((m) => m.mountPath === mountPath);
  assert.ok(mount, `k8s base Deployment must mount ${mountPath}`);
  assert.notEqual(mount.readOnly, true);
  assert.deepEqual(podSpec.volumes.find((v) => v.name === mount.name)?.emptyDir, {});
  // fsGroup makes the emptyDir writable for the container user.
  assert.equal(podSpec.securityContext.runAsUser, 1000);
  assert.equal(podSpec.securityContext.fsGroup, 1000);

  const deployTpl = read("deploy/helm/omniroute/templates/deployment.yaml");
  assert.match(
    deployTpl,
    /- name: cliproxy-auth\n\s+mountPath: \/home\/node\/\.cli-proxy-api\n(?!\s+readOnly)/,
    "Helm Deployment must mount the same path, writable"
  );
  assert.match(deployTpl, /- name: cliproxy-auth\n\s+emptyDir: \{\}/);
  const { podSecurityContext } = loadDoc("deploy/helm/omniroute/values.yaml");
  assert.equal(podSecurityContext.runAsUser, 1000);
  assert.equal(podSecurityContext.fsGroup, 1000);
});

test("the deployment guide's Upgrades section covers the read-only root filesystem (#21014)", () => {
  const guide = read("docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md");
  const section = guide.slice(guide.indexOf("## 5. Upgrades"), guide.indexOf("## 6. Storage"));
  assert.match(section, /--set containerSecurityContext\.readOnlyRootFilesystem=true/);
  assert.match(section, /kubectl apply -k/);
  assert.match(section, /even if your root filesystem stays writable/);
  assert.match(section, /--build-arg OMNIROUTE_BASE_PATH/);
  assert.match(section, /Values you already set/);
  assert.match(section, /Plugins installed before the upgrade/);
  assert.match(section, /Files that now outlive the pod/);
  assert.match(section, /CLI tool screens that stop saving/);
  assert.match(section, /Embedded CLIProxyAPI accounts/);
  assert.match(section, /Embedded OpenWA/);
});

// ── 3. Live kubectl kustomize render verification (base + both overlays) ─────

test("kubectl kustomize renders valid hardened manifests for base, k8s, and k3s", (t) => {
  if (!KUBECTL) {
    t.skip("kubectl not installed in PATH");
    return;
  }

  for (const target of [
    "deploy/kubernetes/base",
    "deploy/kubernetes/overlays/k8s",
    "deploy/kubernetes/overlays/k3s",
  ]) {
    const rendered = execFileSync(KUBECTL, ["kustomize", path.join(ROOT, target)], {
      encoding: "utf8",
    });
    const docs = yamlLoadAll(rendered).filter((d) => d && typeof d === "object");

    const cm = docs.find((d) => d.kind === "ConfigMap" && d.metadata?.name === "omniroute-config");
    assert.ok(cm, `${target}: missing rendered ConfigMap`);
    assert.equal(
      cm.data?.REQUIRE_API_KEY,
      "true",
      `${target}: rendered REQUIRE_API_KEY must be "true"`
    );

    const deploy = docs.find((d) => d.kind === "Deployment" && d.metadata?.name === "omniroute");
    assert.ok(deploy, `${target}: missing rendered Deployment`);
    const container = deploy.spec?.template?.spec?.containers?.[0];
    assert.equal(
      container?.securityContext?.readOnlyRootFilesystem,
      true,
      `${target}: rendered Deployment must keep readOnlyRootFilesystem: true`
    );
  }
});
test("KUBERNETES_DEPLOYMENT_GUIDE.md warns that --reuse-values does not merge new chart defaults (#21014)", () => {
  const guide = read("docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md");

  assert.match(
    guide,
    /--reuse-values[\s\S]{0,600}config\.requireApiKey=true/,
    "deployment guide must warn that --reuse-values does not merge new chart defaults"
  );

  const scaleOutIdx = guide.indexOf("### Scale-out");
  assert.ok(scaleOutIdx !== -1, "expected ### Scale-out section in KUBERNETES_DEPLOYMENT_GUIDE.md");

  const troubleIdx = guide.indexOf("## 8. Troubleshooting");
  assert.ok(troubleIdx !== -1, "expected ## 8. Troubleshooting section");
});
