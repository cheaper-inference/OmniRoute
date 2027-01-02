# Release Checklist (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Strömlinjeformat releaseflöde som utnyttjar Claude Code-kunskaperna för automatisering.
>
> **Håll queue/branch grön mellan releaser:** se [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` familjen + `npm run check:release-green` + `/babysit` + varje natt). Kör denna periodvis — och speciellt** före** denna checklista — gör att releasen PR börjar grönt.

## Kortfattat

```bash
# 1. Höj versionen + generera CHANGELOG (färdighet)
/version-bump-cc patch    # eller minor/major

# 2. Kör kvalitetskontrollen lokalt
npm run check              # lintning + tester
npm run test:coverage      # fullständig täckningskontroll (60/60/60/60)

# 3. Bygg och röktesta
npm run build
npm run test:e2e           # valfritt men rekommenderas

# 4. Generera releasen (färdighet)
/generate-release-cc

# 5. Driftsätt (färdighet)
/deploy-vps-both-cc        # eller akamai-cc / local-cc

# 6. Samla in releasebevis (färdighet)
/capture-release-evidences-cc
```

## npm Trusted Publishing (standard sedan v3.8.51) — iscensatt på begäran, direkt som reserv

`npm-publish.yml` publicerar genom** npm Trusted Publishing (OIDC)** som standard: `stage-npm` jobbet (github-värd) byter ut GitHub id-token mot en kortlivad npm-referens för den körningen — ingen långlivad npm-token i förvarets hemligheter, ingen 2FA-prompt, härkomst bifogad. Det är sanktionerna för förbigång av npm nu när tokens som hoppar över 2FA tas bort; det återställer det helautomatiska flödet som projektet hade upp till v3.8.48 samtidigt som WS1.3-garantin bibehålls (en läckt token kan inte publicera ensam — det finns ingen token).

**Engångsinstallation (ägare):** npmjs.com →-paket `omniroute` → Inställningar → _Trusted Publisher_ → GitHub: ägare `diegosouzapw`, repo `OmniRoute`, arbetsflöde `npm-publish.yml` (miljö: ingen). Tills det finns, misslyckas det automatiska steget med `ENEEDAUTH`: återsändning med `publish_mode=staged` (nedan) eller `direct`.

**Krävs före varje tagg:** skicka `npm-publish.yml` med `dry_run=true` på den sista commit. Den bygger, packar, startar och installerar tarballen på det sätt som publiceringen gör, utan att publicera; körningssammanfattningen registrerar SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Grön** betyder att `publish` och varje `validate-npm-install`-ben lyckades och att publiceringsjobben hoppades över.
- **Röd** betyder ingen tagg: fixa släppgrenen och repetera det nya huvudet.
- Repetera igen när en skickad fil ändrades sedan repetitionen, eller när den är mer än 24 timmar gammal: `npm install` löser beroendeintervall den dag den körs.
- Taggen går på en commit av `main`. Kör `git fetch origin main`. Om `git diff --name-only <rehearsed commit> origin/main` listar en fil som skickas, repetera `main` också (`--ref main`).

### Scened publicering (på begäran — `publish_mode=staged`)

npm-publish-arbetsflödet publicerar inte längre direkt: det startar den packade tarballen (`check:pack-boot`) och kör sedan `npm stage publish` — exakt de byte som är parkerade i registret,** inte installeras** tills ägaren godkänner. Den mänskliga 2FA-porten flyttade för att AFTER beviset, inte före det.

**Ägarflöde efter att arbetsflödet blir grönt:**

1. `npm stage list omniroute` — hitta steg-id (skrivs även ut i arbetsflödessammanfattningen).
2. Verifiera de stegvisa byten (rekommenderas): `npm stage download <id>`, installera sedan den nedladdade tarballen i ett temporärt prefix och starta upp det (`npm run check:pack-boot` automatiserar samma pack → install → boot domen in CI).
3. `npm stage approve <id>` — 2FA-prompten IS publicera. `npm stage reject <id>` slänger.
4. Post-publish-net: verifieraren efter publicering (WS1.4 i v3.8.49-planen) installerar den publicerade versionen från det offentliga registret i en ren behållare och startar den.

**Nödfall:** `workflow_dispatch` med `publish_mode=direct` återställer den äldre omedelbara `npm publish` (använd endast om iscensättningen inte beter sig; registrera varför).

**Engångshärdning (ägare, npmjs.com):** konfigurera Trusted Publisher för `omniroute` i endast scenläge så att en läckt långlivad token inte kan `npm publish` direkt från någonstans som — CI bara kan scen; endast ägarens 2FA-släpp.

**Spelbok med trasiga artefakter (oförändrad):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` som standardreflex (minuter, reversibel); `npm unpublish` endast i 72h/no-dependents fönstret och aldrig som första drag. Docker: skriv aldrig om en versionstagg — rollback pekar om `latest` till den sista bra sammanfattningen.

**Docker Hub `latest` (krävs för varje stabil SemVer publicering):** `docker-publish`-arbetsflödet måste tagga** både** `X.Y.Z` och, när `should-promote-latest.sh` överensstämmer är detta den högsta stabila SemVer, `:latest` med** samma sammandrag** . Efter jobbet: Hub `latest` digest är lika med den nya SemVer digest och `last_updated` flyttad. Lämna inte `:latest` på en äldre version medan release notes talar om fixar som bara finns på git. Skriv snabbstarter använd `:latest`; GitOps ska fortsätta att fästa `X.Y.Z`. Se [Docker release-kanaler](../guides/DOCKER_GUIDE.md#release-channels) och #10317.

**Docker Hub organisationsförråd (`cheaperinference/omniroute`):** Docker Hub kan inte flytta ett arkiv mellan namnområden, så `diegosouzapw/omniroute` behåller sin pull-historik och varje release, och `mirror-org-dockerhub`-jobbet för `docker-publish` kopierar varje släppt version (och `:latest` när den marknadsförs) från `ghcr.io/cheaper-inference/omniroute` till organisationens arkiv. Den behöver `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN`-hemligheterna; utan dem förblir jobbet grönt med varningen "Docker Hub org mirror skipped" och de andra registren publicerar normalt. För att publicera en släppt version där senare, kör** Åtgärder → Spegla Docker-bilden till Docker Hub org → Kör arbetsflöde** med `version=X.Y.Z` (och `promote_latest` för den högsta stabila versionen): den kopierar befintliga bilder, ingen ombyggnad. Förvarets Docker Hub-översikt ställs in för hand: API som redigerar det avvisar organisationens åtkomsttokens. Klistra in innehållet i `deploy/dockerhub/README.md`, samma fil som publiceringsarbetsflödet skickar till `diegosouzapw/omniroute`.

Samma arbetsflöde kopierar också varje utgåva till det äldre GHCR paketet `ghcr.io/diegosouzapw/omniroute` fram till 2027-06-30, så installationer som fortfarande är fästa på det uppdateras kontinuerligt; dess index har en beskrivning av "flyttad till `ghcr.io/cheaper-inference/omniroute`". Den behöver `GHCR_LEGACY_TOKEN` hemligheten (en klassisk personlig åtkomsttoken för `diegosouzapw` med `write:packages`); utan det hoppar jobbet över med en "Legacy GHCR mirror skipped"-varning.

### Kandidatbild för en fryst version

`docker-publish` hoppar över push till en släppgren när den slutar vara standardgrenen. Kör manuellt innan taggning**Docker kandidatbild** med `ref` inställd på den frusna releasegrenen eller full commit SHA. Arbetsflödet bygger bilden, röktestar inloggning och lösenord och behåller som standard bilden som en 3-dagars körningsartefakt utan att publicera den.

### DigitalOcean Marketplace-bild

När arbetsflödet når standardgrenen kan [DigitalOcean Marketplace-bildarbetsflödet](../../.github/workflows/digitalocean-marketplace.yml) följa ett framgångsrikt** Publicera till Docker Hub** kör för en stabil tagg. Förvarsvariabeln `DO_MARKETPLACE_AUTO` är standardinställd på manuell sändning endast när den inte är inställd eller `off`. Använd `build` för ögonblicksbilden och HTTPS röktestet eller `submit` för att även skicka den testade ögonblicksbilden för granskning. Kör automatiskt hoppa över versioner med en befintlig ögonblicksbild.

Skicka manuellt med releaseversionen för att bygga om. Standard `submit=false`-byggen och röktester; `submit=true` lämnar också in. Båda triggarna kräver matchande sammandrag för release-taggen och `cheaperinference/omniroute:latest`. Se [bildpaketet](../../deploy/digitalocean/README.md) för autentiseringsuppgifter och listverifiering.

## Snabbspår för hotfixar (etiketten `hotfix`)

En PR märkt med `hotfix` hoppar över den tunga CI-matrisen (E2E med 9 sharder, täckningströskel,
quality-gate, quality-extended) och behåller de snabba kontrollerna med hög signalnivå: bygge,
enhetstestsharder, integration, vitest, lint/typkontroll, docs-sync, `check:pack-artifact`
och uppstartsröktestet för tarball-paketet (`check:pack-boot`). Mål: grönt inom ≤15 min i stället för ~33 min.

**Inträdespolicy — samtliga fyra krav måste vara uppfyllda (utformad efter Chromium/VS Code/Nodes nödfiler):**

1. **Allvarlighetsgrad**: produktionen är trasig — en publicerad artefakt kraschar vid uppstart /
   en säkerhetskorrigering / alla användare av versionen påverkas. ”Viktigt” är inte ”trasigt”.
2. **Behörighet**: endast lagringsplatsens ägare får tillämpa etiketten `hotfix`. Etiketten ÄR
   godkännandet — tillämpa den aldrig själv på en kampanj-PR.
3. **Bevis**: PR-beskrivningen länkar till den föregående helt gröna tunga körningen (testsviten som
   de överhoppade jobben annars skulle validera på nytt) samt korrigeringens eget test som först misslyckas och sedan lyckas.
4. **Omfattning**: endast cherry-pick — den minsta möjliga korrigeringen, inga refaktoriseringar, inga medföljande ändringar.

Den överhoppade täcknings-/tröskelytan valideras på nytt av nästa fullständiga körning på
release-grenen (kontinuerligt grön release) — spåret hoppar över VÄNTAN, aldrig validering.
Diffar som endast innehåller tester (alla filer under `tests/`, inga under `tests/e2e/`) hoppar automatiskt över E2E-
matrisen utan någon etikett.

## Detaljerad checklista

### Pre-release

- [ ] Alla PRs som är inriktade på den här versionen slås samman till `release/vX.Y.0`
- [ ] Alla öppna Linear/issue objekt för denna version stängs eller flyttas till nästa milstolpe
- [ ] CI grön på `release/vX.Y.0` gren
- [ ] Inga `TODO(release)` markörer i koden: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` basbild uppdaterad (för närvarande `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Version & Ändringslogg

- [ ] Kör `/version-bump-cc <patch|minor|major>` (Claude Code färdighet)
  - Bump `package.json`, `electron/package.json`
  - Återskapar `CHANGELOG.md` från git-commits sedan senaste taggen
  - Uppdaterar README.md-märken
- [ ] Granska CHANGELOG.md manuellt och rensa upp commit-meddelanden om det behövs
- [ ] Se till att den senaste semver-sektionen i `CHANGELOG.md` är lika med `package.json`-versionen
- [ ] Behåll `## [Unreleased]` som den första ändringsloggsektionen för kommande arbete
- [ ] Uppdatera `docs/openapi.yaml` → `info.version` måste vara lika med `package.json`-versionen

### Kodkvalitet

- [ ] `npm run lint` — 0 fel (varningar finns redan)
- [ ] `npm run typecheck:core` — ren
- [ ] `npm run typecheck:noimplicit:core` — ren (strikt)
- [ ] `npm run check:cycles:ratchet` — inom det frusna `metrics.cycles` taket (bar `check:cycles` går ut 1 på valfri cykel, #15281)
- [ ] `npm run check:any-budget:t11` — inom budget
- [ ] `npm run check:route-validation:t06` — ren
- [ ] `npm run check:node-runtime` — stödd runtime floor met (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; justerad med `package.json` `engines`)

### Testning

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 nöjd (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (om ändringar trycker på DB / hanterare)
- [ ] `npm run test:combo:matrix` — pass (kombostrategimatris: bevisar alla 22 offentliga routingstrategiers valbeslut deterministiskt; körs när du trycker på combo routing, strategiupplösning eller reservlogik)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (gated real upstream-rök; hämtar en skrivskyddad DB ögonblicksbild från VPS `root@192.168.0.15`; träffar riktiga leverantörer, kostar krediter; körs aldrig i CI; hoppar rent utan grinden)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 HTTP scenarier mot live `.15` servern via vanlig Node ESM; kräver `ssh root@192.168.0.15`; creates/deletes endast `__live_test__*` kombinationer; träffar riktiga leverantörer; körs aldrig i CI)
- [ ] `npm run test:e2e` — pass (UI ändringar)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A ändringar)
- [ ] `npm run test:ecosystem` — pass

### Krokar (Husky-validerade)

Husky hooks bor i `.husky/` och körs automatiskt på git-operationer.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** snabba deterministiska grindar — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktiverad 2026-06-13). Utesluter avsiktligt `test:unit` (långsam; täcks av CI `test-unit`-jobbet).
  - Kör `npm run test:unit` manuellt innan du trycker på frigöringsgrenar.

Om en krok misslyckas: fixa det underliggande problemet, gå inte förbi med `--no-verify`.

### Konventionella åtaganden

Alla release-bundna commits måste följa `type(scope): subject` format.

**Giltiga typer:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Giltiga omfång:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Bryta ändringar: lägg till `BREAKING CHANGE:` sidfot eller `!` efter omfånget (t.ex. `feat(api)!: drop /v0`).

### Dokumentation

- [ ] `npm run check:docs-sync`-pass (autokörning av pre-commit)
- [ ] `npm run check:docs-all` passerar. Dess rådgivande `check:deprecated-versions` flaggar versioner som uttryckligen tillskrivs OmniRoute (3.6.x och tidigare) och ignorerar datum.
- [ ] `npm run check:env-doc-sync` exit 0 — kod ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env kontrakt är intakt
- [ ] `npm run check:doc-links` går ut 0 — inga trasiga interna markdown-referenser efter omstrukturering
- [ ] `docs/architecture/ARCHITECTURE.md` recenserad för storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` granskas för env var och driftdrift
- [ ] Om `.env.example` ändrades: `docs/reference/ENVIRONMENT.md` uppdaterad
- [ ] Om ny funktion har en UI: `docs/guides/USER_GUIDE.md` nämner den
- [ ] Om ny funktion har API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` uppdaterad
- [ ] Om ny funktion är en modul: dedikerad `docs/<MODULE>.md` finns
- [ ] Om bryta ändring: `docs/guides/TROUBLESHOOTING.md` har migration note

### i18n

- [ ] `npm run i18n:check` avslutar 0 —-översättningstillstånd (`.i18n-state.json`) synkroniserat med källdokument (inga avvikande källor i strikt läge; varningslägesrådgivning är acceptabelt för uppdateringar i sista minuten, men bör vara 0 innan taggning)
- [ ] `npm run i18n:check-ui-coverage` lämnar 0 — varje UI lokal vid eller över 80 % täckningsgolv
- [ ] `npm run i18n:sync-ui:dry` rapporterar 0 saknade nycklar över alla 66 mållokaler (varje språk utom `en` källan)
- [ ] Om engelska källdokument har ändrats, kör `npm run i18n:run` (kräver `OMNIROUTE_TRANSLATION_API_KEY` i `.env`) innan taggning
- [ ] Översättningsbidrag kan skjutas upp till nästa utgåva om mindre (spår i CHANGELOG)

### Databasmigreringar

- [ ] Om `src/lib/db/migrations/` har nya filer:
  - [ ] Varje migrering är idempotent (`CREATE TABLE IF NOT EXISTS`, etc.)
  - [ ] Migrationer insvept i transaktioner
  - [ ] Rätt numrerad (inga luckor i sekvensen)
- [ ] Testa på nyinstallation: ta bort `~/.omniroute/omniroute.db` och kör `npm run dev`
- [ ] Testa på befintlig installation: säkerhetskopiera DB, kör migrering, verifiera schema
- [ ] WAL filer (`-wal`, `-shm`) hanteras korrekt om migreringen skriver om tabeller

### Leverantörskatalog (Zod-validerad)

- [ ] `src/shared/constants/providers.ts` Zod schema giltigt vid laddningstid
  - [ ] Alla leverantörer har obligatoriska fält (`id`, `label`, `kind`, etc.)
  - [ ] `freeNote` tillhandahålls för nya gratisleverantörer
  - [ ] OAuth leverantörer har `oauthConfig` registrerade i `src/lib/oauth/constants/oauth.ts`
- [ ] Om ny leverantör lagts till: motsvarande executor i `open-sse/executors/`
- [ ] Om formatet inte är OpenAI: översättare i `open-sse/translator/`
- [ ] Modeller registrerade i `open-sse/config/providerRegistry.ts`
- [ ] Enhetstester i klassificering och routing av `tests/unit/`-skyddsleverantörer

### Desktop (Electron)

Om `electron/` ändrades:

- [ ] `npm run electron:smoke:packaged` passerar
- [ ] Bygger testade för minst en av `:win`, `:mac`, `:linux`
- [ ] Kodsigneringscertifikat har inte gått ut (om signering)
- [ ] `electron/package.json` versionen matchar root `package.json`
- [ ] Automatisk uppdatering av kanalpekaren uppdateras om den släpps till `stable`

### Bygg layout

Förvaret använder tre distinkta utdatakataloger — blanda aldrig ihop dem:

| Katalog   | Ändamål                                                   | Spåras?          |
| --------- | --------------------------------------------------------- | ---------------- |
| `src/`    | Applikationskälla (TypeScript / TSX)                      | Ja               |
| `.build/` | Bygg mellanprodukter — `next build` output (`distDir`)    | Nej (gitignored) |
| `dist/`   | Leveransbart npm-paket — monterat av `assembleStandalone` | Nej (gitignored) |

> **Operatörens anmärkning:** den fjärranslutna VPS-bildkatalogen förblir `/usr/lib/node_modules/omniroute/app/`. Endast den** i repo** byggutgång flyttad (`app/` → `dist/`). Deploy skills rsync `dist/` innehåll till fjärrkontrollen `app/` dir — inga VPS-vägändringar krävs.

**Enkelbyggt flöde:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Kör NOT `npm run build` följt av en separat `npm run build:cli` för att distribuera — använd `npm run build:release` som gör en ren ombyggnad av + sentinel i ett kommando.

### Artefaktvalidering

- [ ] `npm run build:release` lyckas och `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` eller andra lokala rester
- [ ] `dist/server.js` finns efter build
- [ ] Valfri lokal paketerad runtime smoke: `npm run dev:candidate -- validate` efter att `npm run dev:candidate -- build` startar den packade tarballen på en isolerad `DATA_DIR` och kontrollerar `/api/health` + `/v1/models` (se [Bidrag Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Taggning & Release

- [ ] Innan du slår samman releasen PR: varje ben av**Docker installationsvalidering** lyckades på huvudet. Om du stänger en PR avbryts de körningar som den fortfarande har i kö eller pågår
- [ ] Före taggen: `npm-publish.yml`-repetitionen (`dry_run=true`) är grön för commit to tag ( [detaljer](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] På release PR huvud avslutades `Lint`, `Build` och `Unit Tests` jobben som `success`. `Gate / CI` passerar också när de hoppades över
- [ ] Efter sammanslagningen, kör `git fetch origin main` och jämför filerna: `git diff --name-only <release PR head> origin/main`. Ingen utdata betyder att `main` har samma filer som PR. Innan taggen, vänta på varje jobb i `main`-körningen, eftersom vissa körs bara där, som `Ecosystem E2E` och `Electron Package Smoke`. Undantagen är `Unit Tests`, som redan skickat vidare PR, och jobben som behöver dem: `Coverage`, `SonarQube`, `Gate / CI` och `CI Dashboard`. Läs dem när körningen är slut. Ett rött jobb stoppar taggen tills någon läser den. Varje utgång innebär att vänta på hela körningen. Hur som helst, npm-repetitionen och Docker installationerna ovan förblir nödvändiga
- [ ] Kör `/generate-release-cc` (Claude Code färdighet):
  - Skapar tagg `vX.Y.Z`
  - Trycker tag och gren
  - Öppnar GitHub Release med ändringsloggkropp
  - Bifogar Electron installatörer (om byggda)

Utgivningsstatistiken kommer från taggens `CHANGELOG.md`, så kontrollera dess totala värde innan taggning. Ett organ som utarbetats före den senaste avstämningen kan ha andra punkter. Återge båda filerna tillsammans** efter taggning** , och stoppa om renderingen misslyckas. Den fullständiga huvudboken kan överskrida GitHub 125 000-teckens textgräns, så den hamnar i bilagan och kroppen behåller det kurerade utkastet med den taggade statistiken.

- [ ] Eller manuellt:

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

Det tredje argumentet är det kurerade Markdown-utkastet: uppgraderingsanteckningar, höjdpunkter och krediter. Utan den har kroppen bara den taggade statistiken och en pekare till bilagan.

Använd en ny utdatakatalog. Utkastet måste innehålla en `Release by the numbers` sektion med båda bidragsgivarraderna. Om dess intilliggande `Entries by type` etikett finns måste den följas av dess tabell. Renderaren ersätter de genererade tabellerna med den taggade versionen och behåller de omgivande höjdpunkterna; den läser aldrig ändringsloggen för arbetsträdet eller räknar om bidragsgivarens totaler. Inspektera den renderade kroppen och tillgången innan du publicerar eller uppdaterar en GitHub version. Publicera inte det tidigare utkastet.

### Distribuera

Distribuera färdigheter använd det lätta rsync-flödet — no `npm pack`, no `npm i -g`:

- [ ] Använd implementeringsförmåga som matchar målet:
  - `/deploy-vps-local-cc` — lokal VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — båda
- [ ] Innan du distribuerar, bekräfta `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Build måste köras där `node_modules` är verklig (huvudutcheckning eller `npm ci`'d worktree — NOT ett symlinked worktree)
- [ ] Utplacerad instans av röktest:
  - Öppna `/dashboard/health` → kontrollera version sträng matchar release
  - Kör en `/v1/chat/completions`-förfrågan mot en känd leverantör
  - Verifiera att `/api/monitoring/health` returnerar `CLOSED`-kretsbrytare
  - Bekräfta att MCP transports svarar (`/mcp` HTTP, `/mcp-sse` SSE)

### Post-release

- [ ] Innan du öppnar PR som för `main` tillbaka till nästa utgivningsgren, kör katalogregeln som PR kommer att möta. Kör den på PR:ns egen gren (på releasegrenen skriver den ut `SKIP`), med `BASE_SHA` inställd på spetsen av releasegrenen: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, sedan igen med `--catalog=cli`. Öppna PR redo för granskning, inte som ett utkast
- [ ] Kör `/capture-release-evidences-cc` (Claude Code färdighet)
  - Fångar WebP screenshots/recordings av nya funktioner
  - Bifogar till release notes/blogginlägg
- [ ] Uppdatera GitHub Discussions / Discord med releasemeddelande
- [ ] Öppna milstolpe för nästa version
- [ ] Om det är kritiskt: fäst diskussion eller inlägg i `news.json` för banner i appen

### Radar offentlig uppskjutning grind

Radarmeddelandet är avsiktligt begått med `active: false`. Aktivering är en separat ändring efter att varje objekt nedan har bevisats:

- [ ] Alla staplade Radar PRs slås samman och release-tipset CI är grön
- [ ] Implementera och bekräfta att radarskärmar är synliga som standard och flödessynkroniseringen förblir inaktiv tills du väljer att delta
- [ ] Rök `GET /planos`, `/termos`, `/privacidade` och `/reembolso` på den namngivna radarvärden
- [ ] Skivoperatör identity/contact/address och ägargodkänd juridisk granskning i privat tjänst
- [ ] Träning Stripe Checkout och den signerade webhook endast i testläge
- [ ] Utöva en krypterad transaktions-e-postleverans med den godkända sender/domain
- [ ] Bevisa säkerhetskopieringsåterställning och en övervakad, budgetbegränsad undersökningskörning
- [ ] Godkänn BRL/PIX granskningspolicy innan du accepterar donationsbevis
- [ ] Aktivera offentlig utcheckning först efter de föregående grindarna, aktivera sedan den nya `news.json` ID
- [ ] Kontrollera att hembannern använder lokaliserad kopia och att en ny ID dyker upp igen efter att en äldre ID har avvisats

## Röktest för inbäddade tjänster (v3.8.4+)

Innan en version som innehåller ändringar i inbäddade tjänster släpps, verifiera följande:

### Start med ny databas (upptäcker migreringskollisioner — tillagt efter snabbkorrigeringen för v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — vänta 10 s på uppstart
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` returnerar `"9router"` (INTE 404, INTE 500). Bekräftar att migreringen `071_services.sql` har tillämpats och att raden har skapats.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` returnerar 3 rader.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` returnerar 2 rader (verifierar att `070_webhooks_kind_metadata.sql` har tillämpats).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` godkänns — skyddar mot framtida kollisioner.

### 9Router

- [ ] `POST /api/services/9router/install` returnerar 200 med `installedVersion` inom 2 min
- [ ] `POST /api/services/9router/start` returnerar 200 och `state: "running"` inom 30 s
- [ ] `GET /api/services/9router/status` rapporterar `health: "healthy"`
- [ ] `POST /v1/chat/completions` med `"model": "9router/auto/..."` returnerar 200 (heltäckande dirigering via 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` renderar 9Routers inbyggda gränssnitt inuti proxyn (ingen iframe direkt mot `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` returnerar `{ keyRotated: true }` och tjänsten startas om utan problem
- [ ] `POST /api/services/9router/stop` returnerar 200 och `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` returnerar en SSE-ström med en `snapshot`-händelse som innehåller de senaste raderna
- [ ] Installation i en miljö utan `npm` i PATH returnerar 500 med ett användarvänligt felmeddelande (utan stackspårning)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` returnerar 200 inom 2 min
- [ ] `POST /api/services/cliproxy/start` returnerar 200 och `state: "running"` inom 30 s
- [ ] `GET /api/services/cliproxy/status` rapporterar `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` returnerar 200 och `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` returnerar en SSE-ström

### Säkerhetsregression

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` returnerar `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` returnerar `403 LOCAL_ONLY`
- [ ] Felsvar från `/api/services/*` innehåller inte `err.stack` eller absoluta filsökvägar

## v3.8.0 +-kontroller

Innan du skickar någon version av v3.8.x, verifiera dessa ytterligare objekt:

- [ ] `omniroute --tray` boots på macOS (systray2 installerad i `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` stövlar på Linux (kräver DISPLAY; graciöst fel om inte inställt)
- [ ] `omniroute --tray` boots på Windows (PowerShell NotifyIcon, inga extra binärer)
- [ ] `omniroute config tray enable` skapar autostartpost; inaktivera tar bort det
- [ ] `npm install -g omniroute@<this-version>` körs efter installationen utan dödlig utgång
- [ ] Uppdateringssökvägen behåller valfria deps: `omniroute update --apply` och auto-updater kör `npm install -g … --include=optional` så `optionalDependencies` (better-sqlite3, keytar och llmlingua SLM stacken: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) överlever en uppdatering. Ultra `modelPath` SLM nivån behöver också tinybert-modellen, automatisk nedladdad till `${DATA_DIR}/models/llmlingua` vid första användningen. Postinstall (`scripts/build/colocateOptionals.mjs`) samlokaliserar sedan den valfria SLM-stängningen i `dist/node_modules` så att arbetaren löser en SINGLE `@huggingface/transformers` ^4.3.2-instans — den fristående spårningen buntar bara transformatorer, inte de dynamiskt importerade tillvalen, så utan detta skulle arbetaren ladda llmlingua-2 mot rotens fail-tier och skulle-öppna SLM.
- [ ] `omniroute status` fungerar utan `.env` (CLI tokensökväg, endast loopback)
- [ ] `curl http://localhost:20128/api/shutdown` returnerar 401 (alltid skyddad rutt)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` returnerar 401 (loopback guard)
- [ ] SQLite runtime löser sig till `bundled` vid första körning (buntad binär giltig för plattform)
- [ ] SQLite runtime faller tillbaka till `runtime` när `node_modules/better-sqlite3` raderas
- [ ] Smart MCP filter komprimerar verklig `playwright-mcp browser_snapshot`-utgång (≥ 50 % minskning)
- [ ] Alla 10 `skills/omniroute*/SKILL.md`-filer kan hämtas offentligt via rå GitHub URL
- [ ] Introduktionsguiden visar "How It Works" turnésteget på en ny installation
- [ ] Widget för täckning av nivåer för hempanel visar configured/active-antal

---

## 3.9.0 LTS cut (övade på 3.8.58)

Efter v3.8.59 är nästa version 3.9.0, och dess spets blir två långlivade grenar: `stable/v3` (v3 LTS linjen, npm `latest`) och `develop` (v4, stött till 4.0.0, npm `nightly`). branch/channel modellen, framåtporten och etiketterna är i [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; planen är i [ROADMAP](../../ROADMAP.md) (fas 3). Snittet går en gång; 3.8.58 repeterar det från början till slut på en gaffel, och 3.8.59 avslutas med [GO/NO-GO checklistan](./LTS_GO_NO_GO.md).

### Torrkörning (skrivskyddad, säker när som helst)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` executes nothing: it reads git and `gh` and prints the whole sequence — preconditions (source resolves, the source repository has full history — a shallow clone cannot push `stable/v3`, the receiving side rejects the pack at the first grafted parent, so cut from a full clone or `git fetch --unshallow origin` first — previous tag exists, `package.json` is the target version, a `release-freeze` issue is open, no open `Release branch not green` issue on an existing release branch — a branch that does not exist reports `?` unknown, never green — omni-queue lands the release PRs (G11: `config/merge-queue/config.json` valid, its `bases` manage the release branch, `mode` `live`, its label exists), the `release/*` ruleset still blocks deletion and force-push, and `stable/v3` and `develop` do not exist yet), the two branch steps, which dormant-workflow triggers and `if:` conditions turn true (and which stay gated by a repository variable or pinned to the canonical repository), the expected dist-tags (`latest` → 3.9.0, `next` and `nightly` empty) and the rollback. Exit `0` = `RESULT: READY`, `1` = a blocking precondition failed (`✗`), `2` = usage error. `--advisory <id,...>` downgrades a check to a warning (`!`) without hiding it.

Kör det riktiga snittets torrkörning medan 3.9.0-frigöringsfrysningen fortfarande är öppen — grenarna skapas efter taggen och innan Fas 12c lyfter frysningen.

### 3.8.58 repetition (endast gaffel)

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

Development bump commit är byggt med git plumbing (inget fungerande träd berörs) och stöter på samma fem filer som en cycle-open commit: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` och `docs/openapi.yaml`. `[4.0.0]` CHANGELOG sektionen och dess i18n-speglar öppnas på `develop` efteråt, innan dess första PR. Skriptet ändrar aldrig npm dist-taggar — repeterar dem på ett scratch-paket.

### PR förhandsgranskningsartefakt (bygg en gång, främja samma byte)

`.github/workflows/preview-artifact.yml` bygger en produktionstarball från ett PR huvud och validerar den exakta konstruktionen (#8084 skiva (a)). Endast PRs i samma arkiv; ingenting publiceras.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Körningen gör `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, packar tarballen, kör `npm run check:pack-boot` (falska hemligheter, flyktiga data dir), packar om och misslyckas om inte sammanfattningen är identisk, registrerar sedan `artifact-identity.json` (head SHA, base SHA, lockfile-hash, platform, buildi ABI, — `scripts/release/artifact-identity.mjs`) intygar tarballen i ett separat jobb. Att främja en förhandsvisning innebär att du installerar den där tarballen: bygg aldrig om från källan.

### Snittet (3.9.0, efter GO)

1. GO inspelad i [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` skriver ut `RESULT: READY`.
3. Skapa grenarna på `origin` för hand med kommandona dry-run prints — skriptet vägrar att trycka till `origin`. För att återanvända en granskad utvecklingssatsning, kör `--execute` repetitionen på 3.9.0-spetsen mot din gaffel först; den skriver ut både SHAs, och samma commits kan tryckas:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Skydda `stable/v3` och `develop` (regeluppsättningar + merge queue) innan den första PR landar.
5. De vilande arbetsflödena slås på efter grenexistens: `forward-port.yml` (push till `stable/v3`), `validate-stable-pr.yml` (PRs till `stable/v3`) och `nightly-v4-build.yml` (bygger `develop`). Innan du sätter igång, ställ in `secrets.FORWARD_PORT_TOKEN` förvarets hemlighet (så att CI körs på forward-port PRs); nattlig publicering förblir avstängd tills ägaren ställer in förvarsvariabeln `vars.NIGHTLY_PUBLISH` till `true` och npm Trusted Publishing accepterar `nightly-v4-build.yml`. Kanalupplösningen är `scripts/release/dist-tag.mjs`, samma resolver `npm-publish.yml` använder.
6. Verifiera kanalerna: `npm view omniroute dist-tags --json` visar `latest` = 3.9.0 och ingen `next` / `nightly` förrän v4 publiceras.
7. Återställ vid behov: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` och `npm dist-tag add omniroute@3.8.59 latest`.

---

## Återställning

Om releasen har ett kritiskt problem:

1. `gh release edit vX.Y.Z --prerelease` (markerar den som inte den senaste)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (endast om användare ännu inte har börjat använda den)
3. Eller: skapa en snabbkorrigering på `release/vX.Y.0` → patchrelease `vX.Y.(Z+1)`
4. Kommunicera omedelbart i GitHub Discussions och Discord

## Hårda regler

- Gör aldrig commits direkt till `main`
- Använd aldrig `git push --force` till `main`- eller `release/*`-grenar
- Hoppa aldrig över Husky-hooks (`--no-verify`)
- Lägg aldrig in hemligheter, autentiseringsuppgifter eller `.env`-filer i commits
- Täckningsgraden måste förbli ≥60/60/60/60 (satser/rader/funktioner/grenar)
- Inkludera eller uppdatera alltid tester när du ändrar produktionskod i `src/`, `open-sse/`, `electron/` eller `bin/`

## Automatisk synkroniseringskontroll

Kör synkroniseringskontrollen för dokumentationen lokalt innan du öppnar en PR:

```bash
npm run check:docs-sync
```

CI kör också den här kontrollen i `.github/workflows/ci.yml` (lint-jobbet).
