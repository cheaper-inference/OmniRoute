# shellcheck shell=bash
# Guarded single-instance rollback orchestration. Sourced by rollback.sh.

breaker_tool="$REPO_ROOT/bin/cli/connectionBreakerRollback.mjs"
marker="$(node "$breaker_tool" marker)"
artifact_probe='const fs=require("node:fs");const [root,dir,m]=process.argv.slice(1);
const info=JSON.parse(fs.readFileSync(root+"/package.json","utf8"));
if(!fs.statSync(dir).isDirectory()) throw new Error("Expected migrations directory");
console.log(JSON.stringify({name:info.name,version:info.version,marker:fs.existsSync(dir+"/"+m),uid:process.getuid?.(),gid:process.getgid?.()}));'

rollback_npm() (
  ops_require_cmd npm
  ops_require_cmd pm2
  ops_require_cmd tar
  ops_require_cmd node
  [ -n "$ROLLBACK_DATA_DIR" ] || ops_die "npm rollback requires --data-dir matching the existing PM2 DATA_DIR"
  data="$(node -e 'const f=require("node:fs");const p=process.argv[1];if(!require("node:path").isAbsolute(p)||!f.statSync(p).isDirectory())process.exit(1);console.log(f.realpathSync(p));' "$ROLLBACK_DATA_DIR")"
  [ -f "$data/storage.sqlite" ] || ops_die "storage.sqlite is missing from the supplied data directory"
  package_root="$(npm root --global)/omniroute"
  # Refuse absent, multiply-managed, unrelated or implicitly configured instances.
  pm2_check='const fs=require("node:fs");const [root,data,stage]=process.argv.slice(1);
  const all=JSON.parse(fs.readFileSync(0,"utf8"));
  const matches=all.filter(p=>p.name==="omniroute");
  const p=matches[0], e=p?.pm2_env;
  const canonical=x=>fs.realpathSync(x);
  const configured=e?.DATA_DIR ?? e?.env?.DATA_DIR;
  const peerUsesData=o=>{
    const v=o.pm2_env?.DATA_DIR ?? o.pm2_env?.env?.DATA_DIR;
    if(!v)return false;
    try{return canonical(v)===data;}catch{return require("node:path").resolve(v)===data;}
  };
  if(matches.length!==1 || !e || !(canonical(e.pm_exec_path).startsWith(canonical(root)+"/")) ||
     (e.uid != null && Number(e.uid)!==process.getuid()) ||
     (e.gid != null && Number(e.gid)!==process.getgid()) ||
     typeof configured!=="string" || !require("node:path").isAbsolute(configured) || canonical(configured)!==data ||
     (e.DATA_DIR && e.env?.DATA_DIR && canonical(e.DATA_DIR)!==canonical(e.env.DATA_DIR)) ||
     all.some(o=>o!==p && o.pid>0 && peerUsesData(o)) ||
     (stage==="stopped" && (p.pid!==0 || e.status!=="stopped")))
    throw new Error("Unable to verify one matching PM2 service and its explicit data directory");'
  pm2 jlist | node -e "$pm2_check" "$package_root" "$data" current
  temp="$(mktemp -d)"
  trap 'rm -rf -- "$temp"' EXIT
  source="$(node -e "$artifact_probe" "$package_root" "$package_root/src/lib/db/migrations" "$marker")"
  # Inspect the exact tarball before installing it or stopping the service.
  npm pack --ignore-scripts --pack-destination "$temp" "omniroute@$VERSION" >/dev/null
  target_file="$temp/omniroute-$VERSION.tgz"
  [ -f "$target_file" ] || ops_die "expected target npm archive was not downloaded"
  tar -tf "$target_file" > "$temp/contents"
  grep -Eq '^package/src/lib/db/migrations/[^/]+\.sql$' "$temp/contents" || ops_die "target npm archive has no migration inventory"
  target_marker=false
  if grep -Fxq "package/src/lib/db/migrations/$marker" "$temp/contents"; then target_marker=true; fi
  target="$(tar -xOf "$target_file" package/package.json | node -e '
    const p=JSON.parse(require("node:fs").readFileSync(0,"utf8"));
    console.log(JSON.stringify({name:p.name,version:p.version,marker:process.argv[1]==="true"}));
  ' "$target_marker")"
  from="$(node "$breaker_tool" verify "$source" "$target" "$VERSION")"
  pm2 stop omniroute
  pm2 jlist | node -e "$pm2_check" "$package_root" "$data" stopped
  node "$breaker_tool" snapshot "$data/storage.sqlite" "$from" "$VERSION"
  node "$breaker_tool" reverse "$data/storage.sqlite" "$from" "$VERSION"
  npm install -g "$target_file"
  installed="$(node -e "$artifact_probe" "$package_root" "$package_root/src/lib/db/migrations" "$marker")"
  node "$breaker_tool" verify "$source" "$installed" "$VERSION" >/dev/null
  pm2 jlist | node -e "$pm2_check" "$package_root" "$data" stopped
  pm2 restart omniroute
)

rollback_docker() (
  ops_require_cmd docker
  ops_require_cmd node
  [ -z "$ROLLBACK_DATA_DIR" ] || ops_die "Docker data identity comes from the verified production volume, not --data-dir"
  compose=(docker compose -f "$REPO_ROOT/docker-compose.prod.yml")
  service=omniroute-prod
  current="$("${compose[@]}" ps -a -q "$service")"
  [[ "$current" =~ ^[a-f0-9]{12,64}$ ]] || ops_die "expected exactly one production service container"
  volume="$(docker inspect --format '{{json .Mounts}}' "$current" | node -e '
    const mounts=JSON.parse(require("node:fs").readFileSync(0,"utf8"));
    const found=mounts.filter(m=>m.Destination==="/app/data");
    if(found.length!==1||found[0].Type!=="volume"||!found[0].RW||
       !/^[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(found[0].Name)) process.exit(1);
    console.log(found[0].Name);
  ')"
  [ "$(docker inspect --format '{{range .Config.Env}}{{if eq . "DATA_DIR=/app/data"}}{{println .}}{{end}}{{end}}' "$current")" = "DATA_DIR=/app/data" ] ||
    ops_die "the running service does not use the expected DATA_DIR"
  "${compose[@]}" config --format json | node -e '
    const c=JSON.parse(require("node:fs").readFileSync(0,"utf8"));
    const s=c.services?.["omniroute-prod"];
    const v=s?.volumes?.filter(x=>x.target==="/app/data")??[];
    if(s?.image!=="omniroute:prod"||s.environment?.DATA_DIR!=="/app/data"||
       v.length!==1||v[0].type!=="volume"||v[0].read_only||
       c.volumes?.[v[0].source]?.name!==process.argv[1]) process.exit(1);
  ' "$volume" || ops_die "production Compose no longer identifies the same writable data volume"
  source_id="$(docker inspect --format '{{.Image}}' "$current")"
  target_id="$(docker image inspect --format '{{.Id}}' "omniroute:$VERSION")"
  [[ "$source_id" =~ ^sha256:[a-f0-9]{64}$ && "$target_id" =~ ^sha256:[a-f0-9]{64}$ ]] ||
    ops_die "could not verify immutable source and target image IDs"
  [ "$(docker inspect --format '{{.Config.User}}' "$current")" = "$(docker image inspect --format '{{.Config.User}}' "$source_id")" ] ||
    ops_die "production container overrides the source image user"
  # Probe actual images without mounting app data or starting the service.
  source="$(docker run --rm --network none --read-only --entrypoint node "$source_id" \
    -e "$artifact_probe" /app /app/migrations "$marker")"
  target="$(docker run --rm --network none --read-only --entrypoint node "$target_id" \
    -e "$artifact_probe" /app /app/migrations "$marker")"
  node -e 'const [a,b]=process.argv.slice(1).map(JSON.parse);
    if(!Number.isInteger(a.uid)||!Number.isInteger(a.gid)||a.uid!==b.uid||a.gid!==b.gid)process.exit(1);
  ' "$source" "$target" || ops_die "source and target images do not use the same data-volume identity"
  from="$(node "$breaker_tool" verify "$source" "$target" "$VERSION")"
  "${compose[@]}" stop "$service"
  [ "$(docker inspect --format '{{.State.Running}}' "$current")" = "false" ] ||
    ops_die "production service is still running"
  [ -z "$(docker ps -q --filter "volume=$volume")" ] ||
    ops_die "another running container has the production data volume mounted"
  docker run --rm --network none --read-only --mount "type=volume,source=$volume,target=/app/data" --entrypoint node "$source_id" \
    /app/bin/cli/connectionBreakerRollback.mjs snapshot /app/data/storage.sqlite "$from" "$VERSION"
  docker run --rm --network none --read-only --mount "type=volume,source=$volume,target=/app/data" --entrypoint node "$source_id" \
    /app/bin/cli/connectionBreakerRollback.mjs reverse /app/data/storage.sqlite "$from" "$VERSION"
  docker tag "$target_id" omniroute:prod
  [ "$(docker image inspect --format '{{.Id}}' omniroute:prod)" = "$target_id" ] ||
    ops_die "production tag changed before restart"
  "${compose[@]}" up -d --no-build --no-deps "$service"
)
