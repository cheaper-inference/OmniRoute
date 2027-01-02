# Release Checklist (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Zjednodušený tok uvolňování, který využívá dovednosti Claude Code pro automatizaci.
>
> **Mezi vydáními udržujte queue/branch zelenou:** viz [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` rodina + `npm run check:release-green` + `/babysit` + nightly). Spuštění tohoto pravidelně — a zvláště** před** tento kontrolní seznam — způsobí, že spuštění PR bude zelené.

## Stručně

```bash
# 1. Zvyšte verzi + vygenerujte CHANGELOG (dovednost)
/version-bump-cc patch    # nebo minor/major

# 2. Spusťte místní kontrolu kvality
npm run check              # lint + testy
npm run test:coverage      # úplná kontrola pokrytí (60/60/60/60)

# 3. Sestavte a proveďte základní test
npm run build
npm run test:e2e           # volitelné, ale doporučené

# 4. Vygenerujte vydání (dovednost)
/generate-release-cc

# 5. Nasaďte (dovednost)
/deploy-vps-both-cc        # nebo akamai-cc / local-cc

# 6. Zachyťte důkazy o vydání (dovednost)
/capture-release-evidences-cc
```

## npm Trusted Publishing (výchozí od verze 3.8.51) — zinscenováno na vyžádání, přímo jako záložní

`npm-publish.yml` publikuje prostřednictvím** npm Trusted Publishing (OIDC)** ve výchozím nastavení: úloha `stage-npm` (hostovaná githubem) vymění id-token GitHub za krátkodobou pověření npm pro toto spuštění — žádný token npm s dlouhou životností v tajných klíčích úložiště, bez výzvy 2FA, provenience připojena. To je obejití sankcí npm nyní, kdy jsou vyřazeny tokeny, které přeskakují 2FA; obnovuje plně automatický tok, který měl projekt až do verze 3.8.48, při zachování záruky WS1.3 (uniklý token nemůže publikovat sám — neexistuje žádný token).

**Jednorázové nastavení (vlastník):** npmjs.com → balíček `omniroute` → Nastavení → _Trusted Publisher_ → GitHub: vlastník `diegosouzapw`, repo `OmniRoute`, pracovní postup `npm-publish.yml` (prostředí: žádné). Dokud to nebude existovat, automatický krok selže s `ENEEDAUTH`: re-dispatch s `publish_mode=staged` (níže) nebo `direct`.

**Povinné před každou značkou:** odešlete `npm-publish.yml` s `dry_run=true` při závěrečném odevzdání. Sestaví, zabalí, zavede a nainstaluje tarball stejným způsobem jako publikování, bez publikování; souhrn běhu zaznamenává SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Zelený** znamená `publish` a každý úsek `validate-npm-install` byl úspěšný a úlohy publikování byly přeskočeny.
- **Červený** znamená žádný štítek: opravte uvolňovací větev a nacvičte novou hlavu.
- Zopakujte znovu, když se dodaný soubor od zkoušky změnil nebo když je starší než 24 hodin: `npm install` řeší rozsahy závislostí v den, kdy běží.
- Značka přejde na potvrzení `main`. Spusťte `git fetch origin main`. Pokud `git diff --name-only <rehearsed commit> origin/main` uvádí soubor, který se dodává, nacvičte také `main` (`--ref main`).

### Postupné publikování (na vyžádání — `publish_mode=staged`)

Pracovní postup npm-publish již nepublikuje přímo: zavede zabalený tarball (`check:pack-boot`) a poté spustí `npm stage publish` — přičemž přesné bajty jsou zaparkovány v registru,** nelze nainstalovat** dokud majitel neschválí. Lidská brána 2FA se přesunula k důkazu AFTER, ne před ním.

**Tok vlastníků poté, co se pracovní postup změní na zelenou:**

1. `npm stage list omniroute` — najděte ID fáze (také vytištěné v souhrnu pracovního postupu).
2. Ověřte připravené bajty (doporučeno): `npm stage download <id>`, poté nainstalujte stažený tarball do dočasné předpony a spusťte jej (`npm run check:pack-boot` automatizuje stejný balíček → install → bootovací verdikt v CI).
3. `npm stage approve <id>` — výzva 2FA IS zveřejnění. `npm stage reject <id>` zahodí.
4. Síť po zveřejnění: ověřovač po zveřejnění (WS1.4 plánu v3.8.49) nainstaluje publikovanou verzi z veřejného registru do čistého kontejneru a zavede ji.

**Nouzové řešení:** `workflow_dispatch` s `publish_mode=direct` obnoví původní okamžité `npm publish` (použijte pouze v případě, že se samotné staging chová nesprávně; zaznamenejte proč).

**One-time hardening (owner, npmjs.com):** configure the Trusted Publisher for `omniroute` in stage-only mode so a leaked long-lived token cannot `npm publish` directly from anywhere — CI can only stage; only the owner's 2FA releases.

**Příručka rozbitého artefaktu (beze změny):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` jako výchozí reflex (minuty, reverzibilní); `npm unpublish` pouze uvnitř okna 72h/no-dependents a nikdy jako první tah. Docker: nikdy nepřepisujte značku verze — rollback je přesměrování `latest` na poslední dobrý výtah.

**Docker Hub `latest` (vyžadováno při každém stabilním publikování SemVer ):** pracovní postup `docker-publish` musí označit** obě** `X.Y.Z` a když `should-promote-latest.sh` souhlasí, jedná se o nejvyšší stabilní SemVer, `:latest` s** stejný digest** . Po úloze: Hub `latest` digest se rovná novému SemVer digest a `last_updated` se přesunul. Nenechávejte `:latest` na starším sestavení, dokud poznámky k vydání hovoří o opravách, které existují pouze na Gitu. Rychlé spouštění použijte `:latest`; GitOps by měl nadále připínat `X.Y.Z`. Viz [kanály vydání Docker](../guides/DOCKER_GUIDE.md#release-channels) a #10317.

**Úložiště organizace Docker Hub (`cheaperinference/omniroute`):** Docker Hub nemůže přesouvat úložiště mezi jmennými prostory, takže `diegosouzapw/omniroute` uchovává svou historii stahování a každé vydání a úloha `mirror-org-dockerhub` `docker-publish` zkopíruje každou vydanou verzi (a `:latest` při povýšení) ze `ghcr.io/cheaper-inference/omniroute` do úložiště organizace. Potřebuje tajemství `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; bez nich zůstane úloha zelená s varováním „Docker Hub org mirror skipped“ a ostatní registry se normálně publikují. Chcete-li tam později publikovat vydanou verzi, spusťte** Akce → Zrcadlení obrazu Docker do Docker Hub org → Spusťte pracovní postup** s `version=X.Y.Z` (a `promote_latest` pro nejvyšší stabilní verzi): zkopíruje stávající obrazy, bez přestavby. Přehled Docker centra tohoto úložiště je nastaven ručně: API, které jej upravuje, odmítá přístupové tokeny organizace. Vložte obsah `deploy/dockerhub/README.md`, stejného souboru, který pracovní postup publikování odešle do `diegosouzapw/omniroute`.

Stejný pracovní postup také zkopíruje každé vydání do staršího balíčku GHCR `ghcr.io/diegosouzapw/omniroute` až do 30. 6. 2027, takže instalace, které jsou k němu stále připojené, se neustále aktualizují; jeho index nese popis "přesunuto do `ghcr.io/cheaper-inference/omniroute`". Potřebuje tajemství `GHCR_LEGACY_TOKEN` (klasický osobní přístupový token `diegosouzapw` s `write:packages`); bez něj tato úloha přeskakuje s varováním „Přeskočení zrcadla staršího GHCR “.

### Obrázek kandidáta na zmrazené vydání

`docker-publish` přeskočí push do release větve, jakmile přestane být výchozí větví. Před značkováním spusťte ručně** obrázek kandidáta Docker** s `ref` nastaveným na větev zmrazeného vydání nebo úplné potvrzení SHA. Pracovní postup vytvoří obraz, otestuje přihlášení a přístupové klíče kouřem a ve výchozím nastavení zachová obraz jako artefakt po dobu 3 dnů, aniž by jej publikoval.

### Obrázek DigitalOcean Marketplace

Jakmile pracovní postup dosáhne výchozí větve, [pracovní postup obrázků DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) může následovat úspěšně** Publikovat na Docker Hub** spustit pro stabilní značku. Proměnná úložiště `DO_MARKETPLACE_AUTO` se ve výchozím nastavení odešle ručně, pouze pokud není nastavena nebo `off`. Použijte `build` pro snímek a HTTPS kouřový test nebo `submit` také pro odeslání testovaného snímku ke kontrole. Automaticky spouští přeskakování verzí s existujícím snímkem.

Ručně odešlete s uvolněnou verzí k opětovnému sestavení. Výchozí sestavení `submit=false` a kouřové testy; `submit=true` také předkládá. Oba spouštěče vyžadují odpovídající výtahy pro značku uvolnění a `cheaperinference/omniroute:latest`. Pověření a ověření zápisu najdete v [obrazové sadě](../../deploy/digitalocean/README.md).

## Zrychlený režim pro opravy (štítek `hotfix`)

PR označený štítkem `hotfix` přeskočí náročnou matici CI (E2E s 9 shardy, kontrolu navyšování pokrytí,
quality-gate, quality-extended) a ponechá rychlé kontroly s vysokou vypovídací hodnotou: sestavení,
shardy jednotkových testů, integrační testy, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
a základní test spuštění z tarballu (`check:pack-boot`). Cíl: zelený výsledek do ≤15 min namísto ~33 min.

**Podmínky použití — všechny čtyři jsou povinné (podle nouzových režimů Chromium/VS Code/Node):**

1. **Závažnost**: produkce je nefunkční — publikovaný artefakt při spuštění selhává /
   bezpečnostní oprava / problém se týká každého uživatele daného vydání. „Důležité“ neznamená „nefunkční“.
2. **Oprávnění**: štítek `hotfix` přidává pouze vlastník repozitáře. Štítek JE
   schválením — nikdy jej nepřidávejte sami u PR v rámci kampaně.
3. **Důkazy**: tělo PR odkazuje na předchozí plně zelený náročný běh (sadu, kterou
   by přeskočené úlohy znovu ověřily) a také na vlastní test opravy, který nejprve selže a poté projde.
4. **Rozsah**: pouze cherry-pick — minimální oprava, žádné refaktorizace ani přidružené změny.

Přeskočené kontroly pokrytí/navyšování jsou znovu ověřeny následujícím úplným během ve
větvi vydání (průběžně zelené vydání) — tento režim přeskočí ČEKÁNÍ, nikdy ne validaci.
Změny pouze v testech (všechny soubory pod `tests/`, žádné pod `tests/e2e/`) přeskočí matici E2E
automaticky, bez jakéhokoli štítku.

## Podrobný kontrolní seznam

### Předběžné vydání

- [ ] Všechny PRs zaměřené na toto vydání jsou sloučeny do `release/vX.Y.0`
- [ ] Všechny otevřené položky Linear/issue pro tuto verzi jsou uzavřeny nebo posunuty k dalšímu milníku
- [ ] CI zelená na větvi `release/vX.Y.0`
- [ ] V kódu nejsou žádné značky `TODO(release)` : `grep -r "TODO(release)" src/ open-sse/`
- [ ] Základní obrázek Docker `runtime-os` aktuální (aktuálně `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Verze a seznam změn

- [ ] Spustit `/version-bump-cc <patch|minor|major>` (Claude Code dovednost)
  - Nárazy `package.json`, `electron/package.json`
  - Regeneruje `CHANGELOG.md` z git commitů od poslední značky
  - Aktualizace odznaků README.md
- [ ] Ručně zkontrolujte CHANGELOG.md a v případě potřeby vyčistěte zprávy odevzdání
- [ ] Ujistěte se, že nejnovější sekce semver v `CHANGELOG.md` se rovná verzi `package.json`
- [ ] Ponechte si `## [Unreleased]` jako první sekci changelog pro nadcházející práci
- [ ] Aktualizace `docs/openapi.yaml` → `info.version` se musí rovnat verzi `package.json`

### Kvalita kódu

- [ ] `npm run lint` — 0 chyb (upozornění již existují)
- [ ] `npm run typecheck:core` — čistý
- [ ] `npm run typecheck:noimplicit:core` — čistý (přísný)
- [ ] `npm run check:cycles:ratchet` — v rámci zmrazeného stropu `metrics.cycles` (holé `check:cycles` opustí 1 v jakémkoli cyklu, #15281)
- [ ] `npm run check:any-budget:t11` — v rámci rozpočtu
- [ ] `npm run check:route-validation:t06` — čistý
- [ ] `npm run check:node-runtime` — podporované runtime minimum (`>=22.22.2 <23`, `>=24.0.0 <27`, za `SUPPORTED_NODE_RANGE` v `src/shared/utils/nodeRuntimeSupport.ts`; zarovnáno s `package.json` `engines`)

### Testování

- [ ] `npm run test:unit` — průchod
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — brána 60/60/60/60 splněna (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (pokud se změní, dotkněte se DB / handlerů)
- [ ] `npm run test:combo:matrix` — pass (matice kombinované strategie: deterministicky prokazuje rozhodnutí o výběru všech 22 veřejných směrovacích strategií; spustí se, když se dotknete kombinovaného směrování, řešení strategie nebo záložní logiky)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (gated real-upstream smoke; získává snímek DB pouze pro čtení ze VPS `root@192.168.0.15`; zasahuje skutečné poskytovatele, stojí kredity; nikdy neběží v CI; přeskakuje čistě bez brány)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 scénářů HTTP proti živému serveru `.15` prostřednictvím prostého uzlu ESM; vyžaduje `ssh root@192.168.0.15`; creates/deletes pouze komba `__live_test__*` ; zasáhne skutečné poskytovatele; nikdy neběží v CI)
- [ ] `npm run test:e2e` — pass (UI změny)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A změny)
- [ ] `npm run test:ecosystem` — průchod

### Háčky (ověřeno Husky)

Husky hooky žijí v `.husky/` a spouštějí se automaticky při operacích git.

- **předem se zavázat:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **předtlačení:** rychlé deterministické brány — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktivováno 2026-06-13). Záměrně vylučuje `test:unit` (pomalé; pokryto úlohou CI `test-unit` ).
  - Před zatlačením uvolňovacích větví spusťte `npm run test:unit` ručně.

Pokud hák selže: opravte základní problém, neobejděte pomocí `--no-verify`.

### Konvenční závazky

Všechny odevzdání vázané na vydání musí být ve formátu `type(scope): subject`.

**Platné typy:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Platné rozsahy:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`

Přerušení změn: přidejte zápatí `BREAKING CHANGE:` nebo `!` za rozsah (např. `feat(api)!: drop /v0`).

### Dokumentace

- [ ] průkazy `npm run check:docs-sync` (automatické spuštění před potvrzením)
- [ ] `npm run check:docs-all` projde. Jeho poradní `check:deprecated-versions` označuje verze výslovně přiřazené k OmniRoute (3.6.xa starší) a ignoruje data.
- [ ] `npm run check:env-doc-sync` ukončí 0 kód — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env smlouva je nedotčena
- [ ] `npm run check:doc-links` končí 0 — po restrukturalizaci žádné nefunkční interní markdown reference
- [ ] `docs/architecture/ARCHITECTURE.md` recenzován na storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` recenzován pro env var a provozní drift
- [ ] Pokud se `.env.example` změnilo: `docs/reference/ENVIRONMENT.md` aktualizováno
- [ ] Pokud má nová funkce UI: `docs/guides/USER_GUIDE.md` ji zmiňuje
- [ ] Pokud má nová funkce API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` aktualizováno
- [ ] Pokud je novou funkcí modul: existuje vyhrazená `docs/<MODULE>.md`
- [ ] Pokud dojde ke změně: `docs/guides/TROUBLESHOOTING.md` má poznámku o migraci

### i18n

- [ ] `npm run i18n:check` ukončí 0 stav překladu — (`.i18n-state.json`) v synchronizaci se zdrojovými dokumenty (žádné posunuté zdroje v přísném režimu; upozornění v režimu varování je přijatelné pro úpravy dokumentů na poslední chvíli, ale před označením by mělo být 0)
- [ ] `npm run i18n:check-ui-coverage` opustí 0 — každé UI locale na nebo nad hranicí 80% pokrytí
- [ ] `npm run i18n:sync-ui:dry` hlásí 0 chybějících klíčů ve všech 66 cílových lokalitách (každé národní prostředí kromě zdroje `en` )
- [ ] Pokud se zdrojové anglické dokumenty změnily, spusťte před tagováním `npm run i18n:run` (vyžaduje `OMNIROUTE_TRANSLATION_API_KEY` v `.env`).
- [ ] Překladové příspěvky mohou být odloženy do dalšího vydání, pokud jsou menší (track in CHANGELOG)

### Migrace databáze

- [ ] Pokud má `src/lib/db/migrations/` nové soubory:
  - [ ] Každá migrace je idempotentní (`CREATE TABLE IF NOT EXISTS` atd.)
  - [ ] Migrace zabalené do transakcí
  - [ ] Správně očíslováno (žádné mezery v pořadí)
- [ ] Otestujte novou instalaci: odstraňte `~/.omniroute/omniroute.db` a spusťte `npm run dev`
- [ ] Otestujte stávající instalaci: zálohujte DB, spusťte migraci, ověřte schéma
- [ ] WAL soubory (`-wal`, `-shm`) zpracované správně, pokud migrace přepisuje tabulky

### Katalog poskytovatelů (ověřeno Zod)

- [ ] `src/shared/constants/providers.ts` Zod schéma platné při načítání
  - [ ] Všichni poskytovatelé mají povinná pole (`id`, `label`, `kind` atd.)
  - [ ] `freeNote` poskytované pro nové bezplatné poskytovatele
  - [ ] poskytovatelé OAuth mají `oauthConfig` registrovanou v `src/lib/oauth/constants/oauth.ts`
- [ ] Pokud byl přidán nový poskytovatel: odpovídající exekutor v `open-sse/executors/`
- [ ] Pokud není formát OpenAI: překladač v `open-sse/translator/`
- [ ] Modely registrované v `open-sse/config/providerRegistry.ts`
- [ ] Unit testy v `tests/unit/` pokrývají klasifikaci a směrování poskytovatelů

### Desktop (Electron)

Pokud se `electron/` změnil:

- [ ] `npm run electron:smoke:packaged` projde
- [ ] Sestavení testována alespoň na jednu z `:win`, `:mac`, `:linux`
- [ ] Platnost certifikátů podepisování kódu nevypršela (pokud podepisujete)
- [ ] Verze `electron/package.json` odpovídá root `package.json`
- [ ] Ukazatel kanálu automatické aktualizace se aktualizuje při uvolnění do `stable`

### Rozvržení sestavení

Úložiště používá tři odlišné výstupní adresáře — nikdy je nesměšují:

| Adresář   | Účel                                                      | Sledováno?      |
| --------- | --------------------------------------------------------- | --------------- |
| `src/`    | Zdroj aplikace (TypeScript / TSX)                         | Ano             |
| `.build/` | Sestavení meziproduktů — `next build` výstup (`distDir`)  | Ne (ignorováno) |
| `dist/`   | Odesílatelný balíček npm — sestavený `assembleStandalone` | Ne (ignorováno) |

> **Poznámka provozovatele:** vzdálený adresář obrazu VPS zůstává `/usr/lib/node_modules/omniroute/app/`. Pouze** in-repo** výstup sestavení se přesunul (`app/` → `dist/`). Dovednosti nasazení rsync `dist/` obsah do vzdáleného `app/` dir — žádné změny VPS cesty.

**Postup jedné sestavení:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Proveďte NOT spuštění `npm run build` následované samostatným `npm run build:cli` pro nasazení — použijte `npm run build:release`, které provede čisté přebudování + sentinelu jedním příkazem.

### Ověření artefaktu

- [ ] `npm run build:release` uspěje a `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` nebo jiné místní zbytky
- [ ] `dist/server.js` existuje po sestavení
- [ ] Volitelný místní zabalený běhový kouř: `npm run dev:candidate -- validate` poté, co `npm run dev:candidate -- build` nabootuje zabalený tarball na izolovaném `DATA_DIR` a zkontroluje `/api/health` + `/v1/models` (viz [Příspěvek Zlatá cesta](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Označování a uvolnění

- [ ] Před sloučením vydání PR: každá větev** ověření instalace Docker** uspěl na hlavě. Zavření PR zruší běhy, které má stále ve frontě nebo právě probíhá
- [ ] Před tagem: zkouška `npm-publish.yml` (`dry_run=true`) je zelená pro odevzdání tagu ( [podrobnosti](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Na hlavě vydání PR skončily úlohy `Lint`, `Build` a `Unit Tests` jako `success`. `Gate / CI` také projde, když byly přeskočeny
- [ ] Po sloučení spusťte `git fetch origin main` a porovnejte soubory: `git diff --name-only <release PR head> origin/main`. Žádný výstup znamená, že `main` má stejné soubory jako PR. Před tagem počkejte na každou úlohu spuštění `main`, protože některé běží pouze tam, jako například `Ecosystem E2E` a `Electron Package Smoke`. Výjimkou jsou `Unit Tests`, které již předaly PR, a úlohy, které je potřebují: `Coverage`, `SonarQube`, `Gate / CI` a `CI Dashboard`. Přečtěte si je, až běh skončí. Červená úloha zastaví značku, dokud si ji někdo nepřečte. Jakýkoli výstup znamená čekání na celý běh. Ať tak či onak, zkouška npm a instalace Docker výše zůstávají vyžadovány
- [ ] Spustit `/generate-release-cc` (Claude Code dovednost):
  - Vytvoří značku `vX.Y.Z`
  - Tlačí značku a větev
  - Otevře GitHub Release s tělem changelogu
  - Připojuje instalační programy Electron (pokud jsou vytvořeny)

Statistiky vydání pocházejí z tagu `CHANGELOG.md`, takže před tagováním zkontrolujte jeho součty. Orgán navržený před posledním odsouhlasením může mít jiné hodnoty. Renderujte oba soubory dohromady** po označení** a zastaví se, pokud se vykreslování nezdaří. Celá účetní kniha může překročit limit 125 000 znaků GitHub, takže jde do přílohy a tělo uchovává upravený koncept s označenými statistikami.

- [ ] Nebo ručně:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

Třetím argumentem je upravený návrh Markdown: poznámky k upgradu, zvýraznění a poděkování. Bez něj má tělo pouze označené statistiky a ukazatel na přílohu.

Použijte nový výstupní adresář. Koncept musí obsahovat jednu sekci `Release by the numbers` s oběma řádky přispěvatelů. Pokud je přítomen jeho sousední štítek `Entries by type`, musí za ním následovat jeho tabulka. Renderer nahradí vygenerované tabulky tagovanou verzí a zachová okolní zvýraznění; nikdy nečte protokol změn pracovního stromu ani nepřepočítává celkové součty přispěvatelů. Před publikováním nebo aktualizací vydání GitHub zkontrolujte vykreslené tělo a podklad. Nepublikujte dřívější koncept.

### Nasadit

Nasaďte dovednosti pomocí lehkého toku rsync — no `npm pack`, no `npm i -g`:

- [ ] Použijte dovednost nasazení, která odpovídá cíli:
  - `/deploy-vps-local-cc` — místní VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — oba
- [ ] Před nasazením potvrďte `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Sestavení musí běžet tam, kde je `node_modules` skutečné (hlavní pokladna nebo `npm ci`'d worktree — NOT symbolický pracovní strom)
- [ ] Instance nasazení testu kouře:
  - Otevřít `/dashboard/health` → kontrola verze řetězce odpovídá vydání
  - Spusťte požadavek `/v1/chat/completions` proti známému poskytovateli
  - Ověřte, `/api/monitoring/health` vrací jističe `CLOSED`
  - Potvrďte odezvu transportů MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Po vydání

- [ ] Před otevřením PR, které vrací `main` zpět do větve dalšího vydání, spusťte katalogové pravidlo, kterému bude PR čelit. Spusťte jej na vlastní větvi PR(na větvi release vypíše `SKIP`), se `BASE_SHA` nastaveným na konec větve vydání: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, poté znovu pomocí `--catalog=cli`. Otevřete PR připravenou k recenzi, nikoli jako koncept
- [ ] Spustit `/capture-release-evidences-cc` (Claude Code dovednost)
  - Zachycuje WebP screenshots/recordings nových funkcí
  - Přikládá poznámky k vydání / blogový příspěvek
- [ ] Aktualizujte GitHub Diskuze / Discord s oznámením o vydání
- [ ] Otevřít milník pro další verzi
- [ ] Pokud je to kritické: připněte diskusi nebo příspěvek v `news.json` pro banner v aplikaci

### Radarová veřejná spouštěcí brána

Radarové oznámení je úmyslně spácháno pomocí `active: false`. Aktivace je samostatnou změnou po prokázání každé položky níže:

- [ ] Všechny naskládané radarové PRs jsou sloučeny a uvolňovací hrot CI je zelený
- [ ] Nasaďte a potvrďte, že obrazovky radaru jsou ve výchozím nastavení viditelné a synchronizace zdroje zůstane nečinná, dokud se nepřihlásíte
- [ ] Kouřte `GET /planos`, `/termos`, `/privacidade` a `/reembolso` na pojmenovaném hostiteli radaru
- [ ] Provozovatel záznamu identity/contact/address a vlastníkem schválené právní přezkoumání v soukromé službě
- [ ] Cvičení Stripe Checkout a podepsaný webhook pouze v testovacím režimu
- [ ] Proveďte jedno šifrované doručení transakčního e-mailu se schváleným sender/domain
- [ ] Prokažte obnovení zálohy a jeden kontrolovaný výzkum s omezeným rozpočtem
- [ ] Před přijetím důkazů o daru schvalte zásady kontroly BRL/PIX
- [ ] Povolte veřejnou pokladnu pouze za předchozími branami a poté aktivujte novou `news.json` ID
- [ ] Ověřte, že domovský banner používá lokalizovanou kopii a po zrušení staršího ID se znovu objeví nové ID

## Rychlý test vestavěných služeb (v3.8.4+)

Před vydáním jakékoli verze, která obsahuje změny vestavěných služeb, ověřte:

### Spuštění s novou DB (odhalí kolize migrací — přidáno po opravě v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — počkejte 10 s na spuštění
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` vrátí `"9router"` (NE 404, NE 500). Potvrzuje, že byla použita migrace `071_services.sql` a vložen počáteční řádek.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` vrátí 3 řádky.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` vrátí 2 řádky (ověřuje použití `070_webhooks_kind_metadata.sql`).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` projde — chrání před budoucími kolizemi.

### 9Router

- [ ] `POST /api/services/9router/install` vrátí do 2 min stav 200 s `installedVersion`
- [ ] `POST /api/services/9router/start` vrátí do 30 s stav 200 a `state: "running"`
- [ ] `GET /api/services/9router/status` hlásí `health: "healthy"`
- [ ] `POST /v1/chat/completions` s `"model": "9router/auto/..."` vrátí 200 (směrování přes 9Router od začátku do konce)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` vykreslí nativní uživatelské rozhraní 9Router uvnitř proxy (žádný přímý iframe s `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` vrátí `{ keyRotated: true }` a služba se bez problémů restartuje
- [ ] `POST /api/services/9router/stop` vrátí 200 a `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` vrátí stream SSE s událostí `snapshot` obsahující nedávné řádky
- [ ] Instalace v prostředí bez `npm` v PATH vrátí 500 s přívětivou chybovou zprávou (bez trasování zásobníku)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` vrátí do 2 min stav 200
- [ ] `POST /api/services/cliproxy/start` vrátí do 30 s stav 200 a `state: "running"`
- [ ] `GET /api/services/cliproxy/status` hlásí `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` vrátí 200 a `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` vrátí stream SSE

### Bezpečnostní regrese

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` vrátí `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` vrátí `403 LOCAL_ONLY`
- [ ] Chybové odpovědi z `/api/services/*` neobsahují `err.stack` ani absolutní cesty k souborům

## v3.8.0 + kontroly

Před odesláním jakékoli verze v3.8.x ověřte tyto dodatečné položky:

- [ ] `omniroute --tray` bootuje na macOS (systray2 nainstalovaný do `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` se spouští na Linux (vyžaduje DISPLAY; elegantní chyba, pokud není nastaveno)
- [ ] `omniroute --tray` boty na Windows (PowerShell NotifyIcon, žádné další binární soubory)
- [ ] `omniroute config tray enable` vytvoří položku automatického spuštění; zakázat jej odstraní
- [ ] `npm install -g omniroute@<this-version>` spustí postinstall bez fatálního ukončení
- [ ] Cesta aktualizace zachovává volitelná deps: `omniroute update --apply` a auto-updater spouštějí `npm install -g … --include=optional` takže `optionalDependencies` (better-sqlite3, keytar a zásobník llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) přežijí aktualizaci. Úroveň ultra `modelPath` SLM také potřebuje model tinybert, který se při prvním použití automaticky stáhne do `${DATA_DIR}/models/llmlingua`. Postinstall (`scripts/build/colocateOptionals.mjs`) pak společně lokalizuje volitelné uzavření SLM do `dist/node_modules`, takže pracovník vyřeší instanci SINGLE `@huggingface/transformers` ^4.3.2 — samostatné trasování sdružuje pouze transformátory, nikoli dynamicky importované volitelné doplňky, takže bez toho by pracovník načetl llmlingua-2 proti transformátorům kořene a tiše by se otevřel SLM.
- [ ] `omniroute status` funguje bez `.env` (cesta tokenu CLI, pouze zpětná smyčka)
- [ ] `curl http://localhost:20128/api/shutdown` vrací 401 (vždy chráněná trasa)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` vrací 401 (ochrana zpětné smyčky)
- [ ] běhové prostředí SQLite se při prvním spuštění převede na `bundled` (binární soubor platný pro platformu)
- [ ] Runtime SQLite se po odstranění `node_modules/better-sqlite3` vrátí zpět na `runtime`
- [ ] Inteligentní filtr MCP komprimuje skutečný výstup `playwright-mcp browser_snapshot` (≥ 50% snížení)
- [ ] Všech 10 souborů `skills/omniroute*/SKILL.md` je veřejně přístupných prostřednictvím raw GitHub URL
- [ ] Průvodce přihlášením ukazuje krok prohlídky úrovně „Jak to funguje“ na novém nastavení
- [ ] Widget pokrytí úrovně domovského panelu zobrazuje počty configured/active

---

## 3.9.0 LTS střih (zkoušeno v 3.8.58)

Po verzi 3.8.59 je další verze 3.9.0 a její špičkou se stávají dvě větve s dlouhou životností: `stable/v3` (čára v3 LTS, npm `latest`) a `develop` (v4, naražená na 4.0.0, npm `nightly`). Model branch/channel, dopředný port a štítky jsou v [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; plán je v [ROADMAP](../../ROADMAP.md) (fáze 3). Řez probíhá jednou; 3.8.58 to nacvičuje od konce k konci na vidličku a 3.8.59 to uzavírá [kontrolním seznamem GO/NO-GO](./LTS_GO_NO_GO.md).

### Spuštění nasucho (pouze pro čtení, bezpečné kdykoli)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` executes nothing: it reads git and `gh` and prints the whole sequence — preconditions (source resolves, the source repository has full history — a shallow clone cannot push `stable/v3`, the receiving side rejects the pack at the first grafted parent, so cut from a full clone or `git fetch --unshallow origin` first — previous tag exists, `package.json` is the target version, a `release-freeze` issue is open, no open `Release branch not green` issue on an existing release branch — a branch that does not exist reports `?` unknown, never green — omni-queue lands the release PRs (G11: `config/merge-queue/config.json` valid, its `bases` manage the release branch, `mode` `live`, its label exists), the `release/*` ruleset still blocks deletion and force-push, and `stable/v3` and `develop` do not exist yet), the two branch steps, which dormant-workflow triggers and `if:` conditions turn true (and which stay gated by a repository variable or pinned to the canonical repository), the expected dist-tags (`latest` → 3.9.0, `next` and `nightly` empty) and the rollback. Exit `0` = `RESULT: READY`, `1` = a blocking precondition failed (`✗`), `2` = usage error. `--advisory <id,...>` downgrades a check to a warning (`!`) without hiding it.

Spusťte suchý běh skutečného řezu, dokud je zmrazení vydání 3.9.0 stále otevřené — větve se vytvoří po tagu a než fáze 12c zmrazení zruší.

### 3.8.58 zkouška (pouze vidlice)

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

Vyvíjecí bump odevzdání je vytvořeno pomocí git plumbing (nedotkne se žádného pracovního stromu) a zkopíruje stejných pět souborů jako cyklicky otevřené odevzdání: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` a `docs/openapi.yaml`. Sekce `[4.0.0]` CHANGELOG a její zrcátka i18n se následně otevřou na `develop`, před jejím prvním PR. Skript se nikdy nemění npm dist-tags — nacvičují ty na odkládacím balíčku.

### Artefakt náhledu PR (sestavit jednou, povýšit stejné bajty)

`.github/workflows/preview-artifact.yml` sestaví jeden produkční tarball z hlavy PR a ověří toto přesné sestavení (#8084 řez (a)). Pouze stejné úložiště PRs ; nic není zveřejněno.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Spuštění provede `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, zabalí tarball, spustí `npm run check:pack-boot` (falešná tajemství, pomíjivý datový adresář), znovu zabalí a selže, pokud není výtah identický, poté zaznamená `artifact-identity.json` (head SHA, základní SHA, lockfile hash, platforma, oblouk, uzel ABI, build `scripts/release/artifact-identity.mjs`) politika — ) v samostatné práci. Propagace náhledu znamená instalaci tohoto tarballu: nikdy nepřestavujte ze zdroje.

### Střih (3.9.0, po GO)

1. GO zaznamenané v [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` tiskne `RESULT: READY`.
3. Vytvořte větve na `origin` ručně pomocí příkazů dry-run vypíše — skript odmítá vložit do `origin`. Chcete-li znovu použít recenzovaný vývojový commit, spusťte nejprve zkoušku `--execute` na tipu 3.9.0 na vaší vidlici; vypíše obě SHAs a lze odeslat stejné potvrzení:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Chraňte `stable/v3` a `develop` (rulessets + merge queue) před tím, než přistane první PR.
5. Neaktivní pracovní toky se zapínají existencí větve: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) a `nightly-v4-build.yml` (builds `develop`). Před spuštěním nastavte tajemství úložiště `secrets.FORWARD_PORT_TOKEN` (takže CI běží na dopředném portu PRs); noční publikování zůstane vypnuté, dokud vlastník nenastaví proměnnou úložiště `vars.NIGHTLY_PUBLISH` na `true` a npm Trusted Publishing přijme `nightly-v4-build.yml`. Rozlišení kanálu je `scripts/release/dist-tag.mjs`, stejný resolver používá `npm-publish.yml`.
6. Ověřte kanály: `npm view omniroute dist-tags --json` zobrazuje `latest` = 3.9.0 a žádné `next` / `nightly`, dokud nebude zveřejněna v4.
7. Vrácení zpět, je-li třeba: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` a `npm dist-tag add omniroute@3.8.59 latest`.

---

## Vrácení změn

Pokud má vydání kritický problém:

1. `gh release edit vX.Y.Z --prerelease` (označí vydání jako neaktuální)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (pouze pokud jej už uživatelé nezačali používat)
3. Nebo: oprava hotfix ve větvi `release/vX.Y.0` → opravné vydání `vX.Y.(Z+1)`
4. Okamžitě informujte uživatele v GitHub Discussions a na Discordu

## Pevná pravidla

- Nikdy neprovádějte commity přímo do větve `main`
- Nikdy nepoužívejte `git push --force` pro větev `main` ani větve `release/*`
- Nikdy nepřeskakujte hooky Husky (`--no-verify`)
- Nikdy neukládejte do repozitáře tajné údaje, přihlašovací údaje ani soubory `.env`
- Pokrytí musí zůstat ≥60/60/60/60 (příkazy/řádky/funkce/větve)
- Při změně produkčního kódu v `src/`, `open-sse/`, `electron/` nebo `bin/` vždy zahrňte nebo aktualizujte testy

## Automatická kontrola synchronizace

Před otevřením PR spusťte místně kontrolu synchronizace dokumentace:

```bash
npm run check:docs-sync
```

CI tuto kontrolu spouští také v `.github/workflows/ci.yml` (úloha lint).
