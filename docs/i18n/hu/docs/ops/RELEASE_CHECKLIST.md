# Release Checklist (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Áramvonalas kiadási folyamat, amely kihasználja Claude Code készségeit az automatizáláshoz.
>
> **A queue/branch zöld legyen a kiadások között:** lásd: [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` család + `npm run check:release-green` + `/babysit` + nightly). Futás ezt időszakosan — és különösen** előtt** ez a — ellenőrzőlista zöldre váltja a PR kiadást.

## Röviden

```bash
# 1. Verzió növelése + CHANGELOG generálása (készség)
/version-bump-cc patch    # vagy minor/major

# 2. Minőségi ellenőrzések helyi futtatása
npm run check              # lintelés + tesztek
npm run test:coverage      # teljes lefedettségi ellenőrzés (60/60/60/60)

# 3. Build és smoke teszt
npm run build
npm run test:e2e           # opcionális, de ajánlott

# 4. Kiadás generálása (készség)
/generate-release-cc

# 5. Telepítés (készség)
/deploy-vps-both-cc        # vagy akamai-cc / local-cc

# 6. Kiadási bizonyítékok rögzítése (készség)
/capture-release-evidences-cc
```

## npm Trusted Publishing (alapértelmezett a 3.8.51-es verzió óta) — kérésre, közvetlenül tartalékként

`npm-publish.yml` keresztül publikálja** npm Trusted Publishing (OIDC)** alapértelmezés szerint: a `stage-npm` job (github-hosted) kicseréli GitHub id-tokenjét egy rövid élettartamú npm hitelesítő adatra az adott futáshoz. — nincs hosszú életű npm token a lerakattitkokban, nincs 2FA prompt, származás csatolva. Ez a bypass npm szankció most, amikor a 2FA-t kihagyó tokeneket visszavonják; visszaállítja a projekt teljesen automatikus folyamatát a v3.8.48-ig, miközben megtartja a WS1.3 garanciát (a kiszivárgott token nem tud egyedül közzétenni — nincs token).

**Egyszeri beállítás (tulajdonos):** npmjs.com → csomag `omniroute` → Beállítások → _Trusted Publisher_ → GitHub: tulajdonos `diegosouzapw`, repo `OmniRoute`, munkafolyamat `npm-publish.yml` (környezet: nincs). Amíg ez nem létezik, az automatikus lépés meghiúsul `ENEEDAUTH`: re-dispatch `publish_mode=staged` (lent) vagy `direct` segítségével.

Küldje el `npm-publish.yml` a jelölt ref-re `dry_run=true` vel, hogy érvényesítse a tarballját, és telepítse a mátrixot közzététel nélkül. A futtatás összegzése rögzíti a SHA-256.

### Szakaszos közzététel (kérésre — `publish_mode=staged`)

Az npm-publish munkafolyamat már nem tesz közzé közvetlenül: elindítja a csomagolt tarballt (`check:pack-boot`), majd futtatja `npm stage publish` — parancsot, a pontos bájtok a rendszerleíró adatbázisban vannak parkolva,** nem telepíthető** amíg a tulajdonos jóváhagyja. Az emberi 2FA-kapu a bizonyíték AFTER jára mozdult, nem előtte.

**A tulajdonosi folyamat a munkafolyamat után zöldre vált:**

1. `npm stage list omniroute` — keresse meg a szakaszazonosítót (a munkafolyamat-összefoglalóban is kinyomtatva).
2. Ellenőrizze a szakaszos bájtokat (ajánlott): `npm stage download <id>`, majd telepítse a letöltött tarballt egy ideiglenes előtagba, és indítsa el (`npm run check:pack-boot` automatizálja ugyanazt a csomagot → install → boot verdict CI ben).
3. `npm stage approve <id>` — a 2FA prompt IS a közzététel. `npm stage reject <id>` eldobja.
4. Közzététel utáni hálózat: a közzététel utáni ellenőrző (a v3.8.49-es terv WS1.4-je) telepíti a közzétett verziót a nyilvános nyilvántartásból egy tiszta tárolóba, és elindítja azt.

**Vészhelyzeti tartalék:** `workflow_dispatch` `publish_mode=direct` vel visszaállítja az örökölt azonnali `npm publish` (csak akkor használja, ha maga a staging rosszul működik; jegyezze fel, miért).

**Egyszeri keményítés (tulajdonos, npmjs.com):** állítsa be a Trusted Publishert `omniroute` hoz csak szakaszos módban, így a kiszivárgott, hosszú élettartamú token nem `npm publish` közvetlenül bárhonnan, — CI csak színpadképes; csak a tulajdonos 2FA kiadásai.

**Törött műtárgy-játékkönyv (változatlan):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` mint alapértelmezett reflex (perc, megfordítható); `npm unpublish` csak a 72h/no-dependents ablakon belül, és soha nem az első lépésként. Docker: soha ne írjon át verziócímkét. — rollback `latest` az utolsó jó kivonathoz irányítja.

**Docker Hub `latest` (minden stabil SemVer közzétételhez szükséges):** a `docker-publish` munkafolyamatnak címkéznie kell** mindkét** `X.Y.Z` és ha `should-promote-latest.sh` egyetért, ez a legmagasabb stabil SemVer, `:latest` a** ugyanaz az emésztés** . A feladat elvégzése után: A Hub `latest` kivonat megegyezik az új SemVer kivonattal, és `last_updated` áthelyezve. Ne hagyja `:latest` egy régebbi builden, miközben a kiadási megjegyzések csak a git-en létező javításokról beszélnek. Gyorsindítások összeállítása használja `:latest`; GitOps folyamatosan rögzítenie kell `X.Y.Z`. Lásd [Docker kiadási csatornák](../guides/DOCKER_GUIDE.md#release-channels) és #10317.

**Docker Hub szervezeti adattár (`cheaperinference/omniroute`):** Docker Hub nem tud áthelyezni egy adattárat a névterek között, ezért `diegosouzapw/omniroute` megőrzi lehívási előzményeit és minden kiadást, a `docker-publish` `mirror-org-dockerhub` feladata pedig minden egyes kiadott verziót (és előléptetéskor `:latest` ) átmásolja a `ghcr.io/cheaper-inference/omniroute` ból a szervezeti lerakatba. Szüksége van a `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` titkaira; nélkülük a feladat zöld marad, a "Docker Hub org mirror kihagyva" figyelmeztetéssel, és a többi registry normálisan publikál. A kiadott verzió későbbi közzétételéhez futtassa** Műveletek → Docker kép tükrözése a Docker Hub org-hoz → Munkafolyamat futtatása** `version=X.Y.Z` vel (és `promote_latest` a legmagasabb stabil verziónál): a meglévő képeket másolja, nincs újraépítés. Ennek a tárháznak Docker hub áttekintése kézzel van beállítva: az azt szerkesztõ API elutasítja a szervezeti hozzáférési tokeneket. Illessze be a `deploy/dockerhub/README.md` tartalmát, ugyanazt a fájlt, amelyet a közzétételi munkafolyamat küld a `diegosouzapw/omniroute` nek.

Ugyanez a munkafolyamat minden kiadást a `ghcr.io/diegosouzapw/omniroute` örökölt GHCR csomagba másol 2027-06-30-ig, így a még mindig hozzá rögzített telepítések folyamatosan frissülnek; indexe "mozgatott `ghcr.io/cheaper-inference/omniroute`" leírást tartalmaz. Szüksége van a `GHCR_LEGACY_TOKEN` secret-re (a `diegosouzapw` klasszikus személyes hozzáférési tokenje a `write:packages`); enélkül a feladat kihagyja a "Régi GHCR tükör kihagyva" figyelmeztetéssel.

### Jelölt kép egy fagyasztott kiadáshoz

`docker-publish` átugorja a leküldéseket egy kiadási ágra, ha az már nem lesz az alapértelmezett ág. A címkézés előtt futtassa manuálisan**Docker jelölt kép** `ref` vel a fagyasztott kiadási ágra vagy a teljes véglegesítés SHA re állítva. A munkafolyamat összeállítja a képet, ellenőrzi a bejelentkezést és a jelszót, és alapértelmezés szerint 3 napos futtatású melléktermékként tartja meg a képet anélkül, hogy közzé tenné.

### DigitalOcean Marketplace kép

Amint a munkafolyamat eléri az alapértelmezett ágat, a [DigitalOcean Marketplace képfájl munkafolyamata](../../.github/workflows/digitalocean-marketplace.yml) sikeres lesz** Közzététel a Docker Hub-on** fuss egy stabil címkére. A `DO_MARKETPLACE_AUTO` lerakatváltozó alapértelmezés szerint csak kézi elküldést végez, ha nincs beállítva vagy `off`. Használja `build` a pillanatfelvételhez és HTTPS -füstteszthez, vagy `submit` a tesztelt pillanatkép elküldéséhez felülvizsgálatra. Az automatikus futtatás kihagyja a meglévő pillanatképekkel rendelkező verziókat.

Kézzel küldje el a kiadási verzióval az újraépítéshez. Az alapértelmezett `submit=false` épít és füstöl; `submit=true` is benyújtja. Mindkét aktiválási szabályhoz egyező kivonatok szükségesek a kiadási címkéhez és `cheaperinference/omniroute:latest`. Tekintse meg a [képkészletet](../../deploy/digitalocean/README.md) a hitelesítő adatokért és a lista ellenőrzéséért.

## Gyorsított hotfix-folyamat (`hotfix` címke)

A `hotfix` címkével ellátott PR kihagyja a nagy CI-mátrixot (9 részre osztott E2E, lefedettségi küszöbkövetés,
quality-gate, quality-extended), és megtartja a gyors, nagy jelértékű ellenőrzéseket: build,
egységteszt-részek, integrációs tesztek, vitest, lint/típusellenőrzés, docs-sync, `check:pack-artifact`,
valamint a tarball indulási füsttesztje (`check:pack-boot`). Cél: zöld eredmény ≤15 perc alatt a ~33 perc helyett.

**Belépési szabályzat — mind a négy feltétel kötelező (a Chromium/VS Code/Node vészhelyzeti folyamatai alapján):**

1. **Súlyosság**: a produkciós rendszer nem működik — egy közzétett artefaktum induláskor összeomlik / egy
   biztonsági javításról van szó / a kiadás minden felhasználója érintett. A „fontos” nem jelenti azt, hogy „nem működik”.
2. **Jogosultság**: kizárólag a repository tulajdonosa alkalmazhatja a `hotfix` címkét. A címke MAGA
   a jóváhagyás — kampány-PR esetén soha nem alkalmazható saját hatáskörben.
3. **Bizonyíték**: a PR törzse hivatkozik az előző, teljesen zöld nagy futtatásra (arra a tesztcsomagra, amelyet
   a kihagyott feladatok újra ellenőriznének), valamint a javítás saját, előbb sikertelen, majd sikeres tesztjére.
4. **Hatókör**: kizárólag cherry-pick — a minimális javítás, refaktorálás és kapcsolódó mellékes módosítások nélkül.

A kihagyott lefedettségi/küszöbkövetési felületet a release ágon következő teljes futtatás
újra ellenőrzi (folyamatosan zöld release) — a folyamat csak a VÁRAKOZÁST hagyja ki, az ellenőrzést soha.
A csak teszteket érintő módosítások (minden fájl a `tests/` alatt, egy sem a `tests/e2e/` alatt)
automatikusan, címke nélkül is kihagyják az E2E-mátrixot.

## Részletes ellenőrzőlista

### Megjelenés előtt

- [ ] Az erre a kiadásra megcélzott összes PRs egyesül a `release/vX.Y.0`-vel
- [ ] Ennél a verziónál az összes nyitott Linear/issue elem be van zárva, vagy a következő mérföldkőhöz került
- [ ] CI zöld a `release/vX.Y.0` ágon
- [ ] Nincsenek `TODO(release)` jelölők a kódban: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` alapkép naprakész (jelenleg `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Verzió és változásnapló

- [ ] `/version-bump-cc <patch|minor|major>` futtatása (Claude kód készség)
  - Dudorok `package.json`, `electron/package.json`
  - Újragenerálja `CHANGELOG.md` az utolsó címke óta végrehajtott git-commitokból
  - Frissíti README.md jelvényeket
- [ ] Manuálisan tekintse át CHANGELOG.md, és szükség esetén tisztítsa meg a véglegesítési üzeneteket
- [ ] Győződjön meg arról, hogy a `CHANGELOG.md` legújabb semver része megegyezik `package.json` verzióval
- [ ] `## [Unreleased]` legyen az első változásnapló-szakasz a következő munkákhoz
- [ ] `docs/openapi.yaml` → frissítése `info.version` meg kell egyeznie `package.json` verzióval

### Kód minősége

- [ ] `npm run lint` — 0 hiba (a figyelmeztetések már léteznek)
- [ ] `npm run typecheck:core` — tiszta
- [ ] `npm run typecheck:noimplicit:core` — tiszta (szigorú)
- [ ] `npm run check:cycles:ratchet` — a fagyott `metrics.cycles` mennyezeten belül (a csupasz `check:cycles` minden ciklusban 1-es kilép, #15281)
- [ ] `npm run check:any-budget:t11` — a költségvetésen belül
- [ ] `npm run check:route-validation:t06` — tiszta
- [ ] `npm run check:node-runtime` — támogatott futásidejű padlószint met (`>=22.22.2 <23`, `>=24.0.0 <27`, `SUPPORTED_NODE_RANGE` enként `src/shared/utils/nodeRuntimeSupport.ts` ben ; `package.json` `engines` hoz igazítva )

### Tesztelés

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP szerver, autoCombo, gyorsítótár)
- [ ] `npm run test:coverage` — kapu 60/60/60/60 elégedett (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (ha változik, érintse meg DB / kezelőket)
- [ ] `npm run test:combo:matrix` — pass (kombinált stratégiai mátrix: determinisztikusan bizonyítja mind a 22 nyilvános útválasztási stratégia kiválasztási döntését; fut, ha megérinti a kombinált útválasztást, a stratégiafeloldást vagy a tartalék logikát)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (kapuzott valós felfelé irányuló füst; csak olvasható DB pillanatképet készít VPS `root@192.168.0.15` ről; valódi szolgáltatókat talál, krediteket fizet; soha nem fut CI-ben; tisztán kihagyja a kaput)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 HTTP forgatókönyv az élő `.15` szerver ellen sima Node ESM keresztül; `ssh root@192.168.0.15` szükséges; creates/deletes csak `__live_test__*` kombók; valódi szolgáltatókat talál; soha nem fut CI-ben)
- [ ] `npm run test:e2e` — pass (UI változások)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A változások)
- [ ] `npm run test:ecosystem` — pass

### Horgok (Husky hitelesített)

A Husky hookok `.husky/` -ban élnek, és automatikusan futnak a git műveleteken.

- **előzetes lekötés:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **előnyomás:** gyors determinisztikus kapuk — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktiválva 2026-06-13). Szándékosan kizárja `test:unit` (lassú; lefedi a CI `test-unit` feladat).
  - Futtassa manuálisan `npm run test:unit` mielőtt megnyomná a kioldóágakat.

Ha egy horog meghibásodik: javítsa ki a mögöttes problémát, ne hagyja ki `--no-verify`-val.

### Hagyományos kötelezettségek

Minden kiadáshoz kötött véglegesítésnek `type(scope): subject` formátumot kell követnie.

**Érvényes típusok:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Érvényes körök:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers` `executors`, `translator` `skills` `domain`

Törőmódosítások: a hatókör után adjon hozzá `BREAKING CHANGE:` láblécet vagy `!` (pl. `feat(api)!: drop /v0`).

### Dokumentáció

- [ ] `npm run check:docs-sync` megfelel (automatikus futás előzetes véglegesítéssel)
- [ ] `npm run check:docs-all` passzol. Tanácsadó `check:deprecated-versions` -je megjelöli a kifejezetten OmniRoute (3.6.x és korábbi) tulajdonított verziókat, és figyelmen kívül hagyja a dátumokat.
- [ ] `npm run check:env-doc-sync` kilép 0 — kód ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env szerződés sértetlen
- [ ] `npm run check:doc-links` kilép 0 — nincs törött belső leárazási hivatkozás a szerkezetátalakítás után
- [ ] `docs/architecture/ARCHITECTURE.md` értékelte a következőt: storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` felülvizsgálva az env var és a működési drift szempontjából
- [ ] Ha `.env.example` megváltozott: `docs/reference/ENVIRONMENT.md` frissítve
- [ ] Ha az új funkciónak van UI: `docs/guides/USER_GUIDE.md` megemlíti
- [ ] Ha az új funkcióban van API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` frissítve
- [ ] Ha az új funkció egy modul: létezik dedikált `docs/<MODULE>.md`
- [ ] Ha megtörik a változást: `docs/guides/TROUBLESHOOTING.md` rendelkezik migrációs megjegyzéssel

### i18n

- [ ] `npm run i18n:check` kilép a 0 — fordítási állapotból (`.i18n-state.json`) a forrásdokumentumokkal szinkronban (szigorú módban nincsenek elsodort források; a figyelmeztetési módra vonatkozó figyelmeztetés elfogadható az utolsó pillanatban végzett dokumentum-javítások esetén, de 0-nak kell lennie a címkézés előtt)
- [ ] `npm run i18n:check-ui-coverage` 0 — kilép minden UI területről a 80%-os lefedettségi szintnél vagy afölött
- [ ] `npm run i18n:sync-ui:dry` 0 hiányzó kulcsot jelent mind a 66 célterületen (a `en` forrás kivételével minden területi beállításon)
- [ ] Ha a forrás angol dokumentumok megváltoztak, futtassa `npm run i18n:run` ( `.env`-ben `OMNIROUTE_TRANSLATION_API_KEY` szükséges) a címkézés előtt
- [ ] A fordítási hozzájárulások elhalaszthatók a következő kiadásra, ha kisebbek ( CHANGELOG nyelvű szám)

### Adatbázis-migrációk

- [ ] Ha `src/lib/db/migrations/` új fájlokat tartalmaz:
  - [ ] Minden migráció idempotens (`CREATE TABLE IF NOT EXISTS` stb.)
  - [ ] A tranzakciókba burkolt migrációk
  - [ ] Helyesen számozott (nincs hézag a sorrendben)
- [ ] Teszt friss telepítésen: töröld `~/.omniroute/omniroute.db` és futtasd `npm run dev`
- [ ] Teszt a meglévő telepítésen: DB biztonsági mentése, áttelepítés futtatása, séma ellenőrzése
- [ ] WAL fájlok (`-wal`, `-shm`) megfelelően kezelhetők , ha a migráció átírja a táblákat

### Szolgáltatói katalógus (Zod-validated)

- [ ] `src/shared/constants/providers.ts` Zod séma a betöltéskor érvényes
  - [ ] Minden szolgáltató rendelkezik kötelező mezőkkel (`id`, `label`, `kind` stb.)
  - [ ] `freeNote` biztosított új ingyenes szolgáltatók számára
  - [ ] OAuth -szolgáltatók `oauthConfig` regisztráltak a `src/lib/oauth/constants/oauth.ts`
- [ ] Új szolgáltató hozzáadása esetén: a megfelelő végrehajtó `open-sse/executors/`
- [ ] Ha nem OpenAI formátum: fordító `open-sse/translator/`-ban
- [ ] A `open-sse/config/providerRegistry.ts` ban regisztrált modellek
- [ ] `tests/unit/` egységtesztjei kiterjednek a szolgáltatók osztályozására és útválasztására

### Asztali (Electron)

Ha `electron/` megváltozott:

- [ ] `npm run electron:smoke:packaged` passzol
- [ ] `:win`, `:mac`, `:linux` legalább egyikére tesztelt buildek
- [ ] A kód aláíró tanúsítványok nem jártak le (aláírás esetén)
- [ ] `electron/package.json` verzió megegyezik a gyökér `package.json`
- [ ] Az automatikus frissítési csatornamutató frissítve, ha `stable`-ra engedi el

### Építési elrendezés

A repository három különálló kimeneti könyvtárat használ — soha ne keverje össze őket:

| Címtár    | Cél                                                                  | Lánctalpas?        |
| --------- | -------------------------------------------------------------------- | ------------------ |
| `src/`    | Alkalmazás forrása (TypeScript / TSX)                                | Igen               |
| `.build/` | Köztes — `next build` kimenet létrehozása (`distDir`)                | Nem (gitignorálva) |
| `dist/`   | Szállítható npm — köteg, amelyet `assembleStandalone` állított össze | Nem (gitignorálva) |

> **Kezelői megjegyzés:** a távoli VPS képkönyvtár `/usr/lib/node_modules/omniroute/app/` marad. Csak a** in-repo** build kimenet áthelyezve (`app/` → `dist/`). A készségek telepítése rsync `dist/` tartalmat a távoli `app/` dir — nem igényel VPS elérési utat.

**Egyépületes áramlás:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

NOT futtassa `npm run build` majd egy külön `npm run build:cli` — telepítéséhez használja `npm run build:release` amely egy paranccsal tiszta + sentinel újraépítést végez.

### Műtermékek érvényesítése

- [ ] `npm run build:release` sikerül és `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` tiszta — nincs `app.__qa_backup`, `scripts/scratch`, `package-lock.json` vagy más helyi maradék
- [ ] `dist/server.js` a build után létezik
- [ ] Opcionális helyi csomagolt futásidejű füst: `npm run dev:candidate -- validate` után a `npm run dev:candidate -- build` elindítja a csomagolt tarballt egy izolált `DATA_DIR`, és ellenőrzi `/api/health` + `/v1/models` (lásd [a Golden Path közreműködését](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

### Címkézés és kiadás

- [ ] Futtassa `/generate-release-cc` (Claude kód készség):
  - Létrehozza a `vX.Y.Z` címkét
  - Megnyomja a címkét és az ágat
  - Megnyitja GitHub kiadást változásnapló törzsével
  - Rögzíti Electron telepítőket (ha beépítették)
- [ ] Vagy manuálisan:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Telepítés

A készségek telepítése a könnyű rsync flow használatával — no `npm pack`, no `npm i -g`:

- [ ] Használja a célnak megfelelő telepítési készségeket:
  - `/deploy-vps-local-cc` — helyi VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — mindkettő
- [ ] Üzembe helyezés előtt erősítse meg `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] A buildnek ott kell futnia, ahol `node_modules` valódi (fő pénztár vagy `npm ci`'d munkafa — NOT szimbolizált munkafa)
- [ ] Füstvizsgálat telepített példánya:
  - Nyissa meg a `/dashboard/health` →
  - Futtasson egy `/v1/chat/completions` kérést egy ismert szolgáltatóval szemben
  - Ellenőrizze, hogy `/api/monitoring/health` visszaadja-e `CLOSED` megszakítókat
  - MCP transports válaszának megerősítése (`/mcp` HTTP, `/mcp-sse` SSE)

### Megjelenés után

- [ ] `/capture-release-evidences-cc` futtatása (Claude kód készség)
  - WebP screenshots/recordings új funkciókat rögzít
  - Kiadási megjegyzésekhez/blogbejegyzéshez csatolva
- [ ] GitHub Discussions / Discord frissítése kiadási bejelentéssel
- [ ] Nyissa meg a mérföldkövet a következő verzióhoz
- [ ] Ha kritikus: rögzítse a beszélgetést vagy bejegyzést `news.json` nyelven az alkalmazáson belüli szalaghirdetéshez

### Radar nyilvános indító kapu

A Radar bejelentését szándékosan követték el `active: false`. Az aktiválás egy külön változás, miután minden alábbi tétel igazolt:

- [ ] Az összes egymásra helyezett Radar PRs össze van vonva, és a kioldócsúcs CI zöld színű
- [ ] Telepítse és ellenőrizze, hogy a radarképernyők alapértelmezés szerint láthatók-e, és a hírcsatorna szinkronizálása tétlen marad a feliratkozásig
- [ ] Füstölje el `GET /planos`, `/termos`, `/privacidade` és `/reembolso` elnevezést a Radar gazdagépen
- [ ] Lemezkezelő identity/contact/address és tulajdonos által jóváhagyott jogi felülvizsgálat a magánszolgáltatásban
- [ ] A Stripe Checkout gyakorlat és az aláírt webhook csak teszt módban használható
- [ ] Gyakoroljon egy titkosított tranzakciós e-mail kézbesítést a jóváhagyott sender/domain val
- [ ] Bizonyítsa be a biztonsági mentés visszaállítását és egy felügyelt, költségvetéssel korlátozott kutatási futtatást
- [ ] Az adományozási bizonyítékok elfogadása előtt hagyja jóvá a BRL/PIX felülvizsgálati szabályzatát
- [ ] A nyilvános Checkout engedélyezése csak az előző kapuk után, majd az új `news.json` ID aktiválása
- [ ] Ellenőrizze, hogy a Kezdőlap szalaghirdetés lokalizált másolatot használ-e, és egy új ID újra megjelenik egy régebbi ID elvetése után

## Beágyazott szolgáltatások füsttesztje (v3.8.4+)

A beágyazott szolgáltatásokat érintő módosításokat tartalmazó kiadások közzététele előtt ellenőrizze a következőket:

### Indítás friss adatbázissal (észleli a migrációs ütközéseket — a v3.8.4 gyorsjavítása után hozzáadva)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — várjon 10 másodpercet az indulásra
- [ ] A `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` eredménye `"9router"` (NEM 404, NEM 500). Megerősíti, hogy a `071_services.sql` migráció alkalmazva lett, és a sor létrejött.
- [ ] A `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` 3 sort ad vissza.
- [ ] A `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` 2 sort ad vissza (ellenőrzi, hogy a `070_webhooks_kind_metadata.sql` alkalmazva lett).
- [ ] A `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` sikeresen lefut — védelmet nyújt a jövőbeli ütközésekkel szemben.

### 9Router

- [ ] A `POST /api/services/9router/install` 2 percen belül 200-as választ ad vissza, benne az `installedVersion` mezővel
- [ ] A `POST /api/services/9router/start` 30 másodpercen belül 200-as választ és `state: "running"` állapotot ad vissza
- [ ] A `GET /api/services/9router/status` `health: "healthy"` állapotot jelez
- [ ] A `POST /v1/chat/completions` kérés `"model": "9router/auto/..."` értékkel 200-as választ ad vissza (teljes körű útválasztás a 9Routeren keresztül)
- [ ] A `GET /dashboard/providers/services/9router/embed/dashboard` megjeleníti a 9Router natív felhasználói felületét a proxyn belül (nem közvetlen `127.0.0.1:port` iframe-ben)
- [ ] A `POST /api/services/9router/rotate-key` `{ keyRotated: true }` választ ad vissza, és a szolgáltatás problémamentesen újraindul
- [ ] A `POST /api/services/9router/stop` 200-as választ és `state: "stopped"` állapotot ad vissza
- [ ] A `GET /api/services/9router/logs?tail=50` SSE-adatfolyamot ad vissza, amely egy friss sorokat tartalmazó `snapshot` eseményt tartalmaz
- [ ] A `npm` nélküli PATH környezetben végzett telepítés 500-as választ ad vissza egy felhasználóbarát (veremkiírást nem tartalmazó) hibaüzenettel

### CLIProxyAPI

- [ ] A `POST /api/services/cliproxy/install` 2 percen belül 200-as választ ad vissza
- [ ] A `POST /api/services/cliproxy/start` 30 másodpercen belül 200-as választ és `state: "running"` állapotot ad vissza
- [ ] A `GET /api/services/cliproxy/status` `health: "healthy"` állapotot jelez
- [ ] A `POST /api/services/cliproxy/stop` 200-as választ és `state: "stopped"` állapotot ad vissza
- [ ] A `GET /api/services/cliproxy/logs?tail=50` SSE-adatfolyamot ad vissza

### Biztonsági regresszió

- [ ] A `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` `403 LOCAL_ONLY` választ ad vissza
- [ ] A `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` `403 LOCAL_ONLY` választ ad vissza
- [ ] Az `/api/services/*` hibaválaszai nem tartalmaznak `err.stack` értéket vagy abszolút fájlelérési utakat

## v3.8.0+ ellenőrzések

Bármely v3.8.x kiadás közzététele előtt ellenőrizze ezeket a további elemeket:

- [ ] Az `omniroute --tray` elindul macOS rendszeren (a systray2 telepítve van a `~/.omniroute/runtime/` könyvtárba)
- [ ] Az `omniroute --tray` elindul Linux rendszeren (DISPLAY szükséges; kulturált hibaüzenet jelenik meg, ha nincs beállítva)
- [ ] Az `omniroute --tray` elindul Windows rendszeren (PowerShell NotifyIcon, további binárisok nélkül)
- [ ] Az `omniroute config tray enable` létrehozza az automatikus indítási bejegyzést; a letiltás eltávolítja azt
- [ ] Az `npm install -g omniroute@<this-version>` végzetes kilépés nélkül futtatja a telepítés utáni lépést
- [ ] A frissítési folyamat megőrzi az opcionális függőségeket: az `omniroute update --apply` és az automatikus frissítő
      az `npm install -g … --include=optional` parancsot futtatja, így az `optionalDependencies` (better-sqlite3,
      keytar, tls-client és az llmlingua SLM-verem: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) megmarad a frissítés után. Az ultra `modelPath` SLM-szinthez szükség van továbbá a
      tinybert modellre, amely az első használatkor automatikusan letöltődik a `${DATA_DIR}/models/llmlingua` könyvtárba. A telepítés utáni lépés
      (`scripts/build/colocateOptionals.mjs`) ezután az SLM opcionális függőségi láncát a
      `dist/node_modules` könyvtárba helyezi, hogy a feldolgozó EGYETLEN `@huggingface/transformers` ^4.2.0
      példányt oldjon fel — az önálló nyomkövetési csomag csak a transformers csomagot tartalmazza, a dinamikusan importált
      opcionális függőségeket nem, ezért enélkül a feldolgozó a gyökér transformers példányával töltené be a llmlingua-2 csomagot,
      az SLM-szint pedig észrevétlenül tartalék működésre váltana.
- [ ] Az `omniroute status` `.env` nélkül is működik (CLI-token útvonala, csak loopback)
- [ ] A `curl http://localhost:20128/api/shutdown` 401-es választ ad vissza (mindig védett útvonal)
- [ ] A `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` 401-es választ ad vissza (loopback-védelem)
- [ ] Az SQLite-futtatókörnyezet az első futtatáskor `bundled` értékre oldódik fel (a mellékelt bináris érvényes az adott platformon)
- [ ] Az SQLite-futtatókörnyezet `runtime` értékre vált vissza, amikor a `node_modules/better-sqlite3` törölve van
- [ ] Az intelligens MCP-szűrő tömöríti a valódi `playwright-mcp browser_snapshot` kimenetet (≥50%-os csökkentés)
- [ ] Mind a 10 `skills/omniroute*/SKILL.md` fájl nyilvánosan elérhető nyers GitHub URL-en keresztül
- [ ] Az első beállításkor a bevezető varázsló megjeleníti a „Hogyan működik” szintbemutató lépést
- [ ] A kezdőoldali irányítópult szintlefedettségi vezérlője megjeleníti a konfigurált/aktív darabszámokat

---

## 3.9.0 LTS vágás (3.8.58-ban gyakorolva)

A v3.8.59 után a következő verzió a 3.9.0, és a csúcsa két hosszú életű ágból áll: `stable/v3` (a v3 LTS vonal, npm `latest`) és `develop` (v4, 4.0.0-ra, npm `nightly`). A branch/channel modell, az előremenő port és a címkék [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) formátumban vannak; a terv a [ROADMAP](../../ROADMAP.md) ban van (3. fázis). A vágás egyszer fut; A 3.8.58 végétől a végéig elpróbálja egy villán, a 3.8.59 pedig a [GO/NO-GO ellenőrzőlistával](./LTS_GO_NO_GO.md) zárja le.

### Száraz futás (csak olvasható, bármikor biztonságos)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` nem hajt végre semmit: beolvassa a git-et és `gh`, és kiírja a teljes szekvenciát — előfeltételek (forrás feloldja, a forrástár teljes előzményekkel rendelkezik — sekély klón nem tudja lenyomni `stable/v3`, a fogadó oldal elutasítja a csomagot az első beoltott szülőnél, így a teljes klónból kivágva a teljes — vagy a `git fetch --unshallow origin` verzió létezik először `package.json` probléma nyitott, nincs `Release branch not green` `release-freeze` egy meglévő kiadási ágon — egy nem létező ág jelent `?` ismeretlen, soha nem zöld — omni-queue a PRs kiadáshoz érkezik (G11: `config/merge-queue/config.json` érvényes, `bases` kezeli a kiadási ágat, `mode` `live`, címkéje létezik), a `release/*` -pusz és törlés továbbra is blokkolja a `stable/v3`, és a törlést `develop` még nem létezik), a két elágazási lépés, amelyek alvó munkafolyamat-indítók és `if:` feltételek igazra váltanak (és amelyek egy lerakatváltozó által zárva maradnak, vagy a kanonikus lerakathoz vannak rögzítve), a várt dist-tag (`latest` → 3.9.0, `next` és `nightly` üres) és a rollback. Kilépés a következőből: `0` = `RESULT: READY`, `1` = a blokkolási előfeltétel nem sikerült (`✗`), `2` = használati hiba. `--advisory <id,...>` leminősíti a csekket figyelmeztetéssé (`!`) anélkül, hogy elrejtené.

Futtassa az igazi vágást a szárazon, amíg a 3.9.0 kioldó fagyasztás még nyitva van — az ágak a címke után jönnek létre, mielőtt a 12c fázis feloldja a fagyasztást.

### 3.8.58 próba (csak villánál)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

A fejlesztési bump commit git plumbing segítségével épül fel (nem érinti a működő fát), és ugyanazt az öt fájlt bumpolja ciklusnyitott véglegesítésként: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` és `docs/openapi.yaml`. A `[4.0.0]` CHANGELOG szakasz és i18n tükrei `develop` utólag, az első PR előtt nyílnak meg. A szkript — nem változik.

### PR előnézeti műtermék (egyszer építeni, ugyanazokat a bájtokat hirdetni)

`.github/workflows/preview-artifact.yml` egy termelési tarballt épít egy PR fejből, és érvényesíti azt a pontos összeállítást (#8084 szelet (a)). Csak azonos adattár PRs ; semmit sem publikálnak.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

A futás végrehajtja `npm ci`, `npm run build:release`, `npm run check:pack-artifact`, becsomagolja a tarballt, lefuttatja `npm run check:pack-boot` (hamis titkok, efemer adatkönyvtár), újracsomagolja és meghiúsul, hacsak nem azonos a kivonat, majd rögzíti `artifact-identity.json` (head SHA, base SHA, lockfile build, no policy, de platform ABI, — `scripts/release/artifact-identity.mjs`), és külön munkakörben tanúsítja a tarballt. Az előnézet népszerűsítése a tarball telepítését jelenti: soha ne építsd újra forrásból.

### A vágás (3.9.0, GO után)

1. GO rögzítve a [LTS_GO_NO_GO.md fájlban](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` nyomtat `RESULT: READY`.
3. Kézzel hozza létre az ágakat `origin` szárazon futtatott — parancsokkal, a szkript nem hajlandó leküldeni a `origin`. Egy áttekintett fejlesztési commit újrafelhasználásához először futtassa le a `--execute` próbát a 3.9.0-s csúcson a villájával szemben; kiírja mind SHAs, és ugyanazokat a véglegesítéseket lehet tolni:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Védje meg `stable/v3` és `develop` (a szabálykészletek + összevonási sorát), mielőtt az első PR megérkezne.
5. Az alvó munkafolyamatok az ágak létezésétől függően kapcsolnak be: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) és `nightly-v4-build.yml` (építi `develop`). Élőbe lépés előtt állítsa be a `secrets.FORWARD_PORT_TOKEN` adattár titkát (így CI PRs előremenő porton fut); az éjszakai közzététel mindaddig kikapcsolva marad, amíg a tulajdonos a `vars.NIGHTLY_PUBLISH` adattárváltozót `true` értékre nem állítja, és az npm Trusted Publishing elfogadja `nightly-v4-build.yml`. A csatorna felbontása `scripts/release/dist-tag.mjs`, ugyanazt a feloldót használja `npm-publish.yml`.
6. Ellenőrizze a csatornákat: `npm view omniroute dist-tags --json` `latest` = 3.9.0-t mutatja, és nem `next` / `nightly` a v4 közzétételéig.
7. Visszaállítás, ha szükséges: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` és `npm dist-tag add omniroute@3.8.59 latest`.

---

## Visszaállítás

Ha a kiadás kritikus hibát tartalmaz:

1. `gh release edit vX.Y.Z --prerelease` (megjelöli, hogy nem ez a legfrissebb)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (csak akkor, ha a felhasználók még nem kezdték el használni)
3. Vagy: gyorsjavítás a `release/vX.Y.0` ágon → javító kiadás: `vX.Y.(Z+1)`
4. Azonnal tájékoztass mindenkit a GitHub Discussions és a Discord felületén

## Szigorú szabályok

- Soha ne véglegesíts közvetlenül a `main` ágon
- Soha ne használd a `git push --force` parancsot a `main` vagy a `release/*` ágakon
- Soha ne hagyd ki a Husky hookokat (`--no-verify`)
- Soha ne véglegesíts titkos adatokat, hitelesítő adatokat vagy `.env` fájlokat
- A lefedettségnek ≥60/60/60/60 szinten kell maradnia (utasítások/sorok/függvények/elágazások)
- Mindig adj hozzá vagy frissíts teszteket, amikor a `src/`, `open-sse/`, `electron/` vagy `bin/` könyvtárban lévő éles kódot módosítod

## Automatizált szinkronizálási ellenőrzés

PR megnyitása előtt futtasd helyben a dokumentáció szinkronizálási ellenőrzését:

```bash
npm run check:docs-sync
```

A CI ezt az ellenőrzést a `.github/workflows/ci.yml` fájlban is futtatja (lintelési feladat).
