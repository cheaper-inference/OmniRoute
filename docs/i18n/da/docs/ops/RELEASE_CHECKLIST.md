# Release Checklist (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Strømlinet udgivelsesflow, der udnytter Claude Code-færdigheder til automatisering.
>
> **Hold queue/branch grøn mellem udgivelser:** se [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` familie + `npm run check:release-green` + `/babysit` + hver nat). Kører denne periodisk — og især** før** denne tjekliste — gør udgivelsen PR til at starte grøn.

## Kort fortalt

```bash
# 1. Opdatér versionen + generér CHANGELOG (færdighed)
/version-bump-cc patch    # eller minor/major

# 2. Kør kvalitetskontrollen lokalt
npm run check              # linting + tests
npm run test:coverage      # fuld dækningskontrol (60/60/60/60)

# 3. Byg og udfør en smoke-test
npm run build
npm run test:e2e           # valgfrit, men anbefalet

# 4. Generér udgivelsen (færdighed)
/generate-release-cc

# 5. Udrul (færdighed)
/deploy-vps-both-cc        # eller akamai-cc / local-cc

# 6. Indsaml udgivelsesdokumentation (færdighed)
/capture-release-evidences-cc
```

## npm Trusted Publishing (standard siden v3.8.51) — iscenesat på anmodning, direkte som fallback

`npm-publish.yml` udgiver igennem** npm Trusted Publishing (OIDC)** som standard: `stage-npm` jobbet (github-hostet) udveksler GitHub's id-token med en kortvarig npm-legitimation for den kørsel — ingen langvarig npm-token i repository-hemmelighederne, ingen 2FA-prompt, herkomst vedhæftet. Det er sanktionerne for bypass npm, nu hvor tokens, der springer 2FA over, bliver pensioneret; det genopretter det fuldautomatiske flow, som projektet havde op til v3.8.48, mens WS1.3-garantien bevares (et lækket token kan ikke udgive alene — der er ingen token).

**Engangsopsætning (ejer):** npmjs.com → pakke `omniroute` → Indstillinger → _Trusted Publisher_ → GitHub: ejer `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml` (miljø: ingen). Indtil det eksisterer, mislykkes det automatiske trin med `ENEEDAUTH`: genudsendelse med `publish_mode=staged` (nedenfor) eller `direct`.

**Påkrævet før hvert tag:** send `npm-publish.yml` med `dry_run=true` på den endelige commit. Den bygger, pakker, starter og installerer tarballen, som udgivelsen gør, uden at udgive; kørselsoversigten registrerer SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Grøn** betyder, at `publish` og hvert `validate-npm-install` ben lykkedes, og udgivelsesjob blev sprunget over.
- **Rød** betyder ingen tag: fix udgivelsesgrenen og øv det nye hoved.
- Øv igen, når en sendt fil ændret sig siden prøven, eller når den er mere end 24 timer gammel: `npm install` løser afhængighedsintervaller på den dag, den kører.
- Tagget går på en commit af `main`. Kør `git fetch origin main`. Hvis `git diff --name-only <rehearsed commit> origin/main` viser en fil, der sendes, skal du også øve `main` (`--ref main`).

### Etapevis udgivelse (efter anmodning — `publish_mode=staged`)

npm-publish workflowet udgiver ikke længere direkte: det starter den pakkede tarball (`check:pack-boot`) og kører derefter `npm stage publish` — de nøjagtige bytes er parkeret i registreringsdatabasen,** ikke kan installeres** indtil ejeren godkender det. Den menneskelige 2FA-port flyttede for at AFTER beviset, ikke før det.

**Ejerflow efter workflowet bliver grønt:**

1. `npm stage list omniroute` — find fase-id'et (også udskrevet i workflow-oversigten).
2. Bekræft de trinvise bytes (anbefales): `npm stage download <id>`, installer derefter den downloadede tarball i et midlertidigt præfiks og start den (`npm run check:pack-boot` automatiserer den samme pakke → installer → boot-verdict i CI).
3. `npm stage approve <id>` — 2FA-prompten IS udgive. `npm stage reject <id>` kasserer.
4. Post-publish-net: post-publish-verifikatoren (WS1.4 af v3.8.49-planen) installerer den offentliggjorte version fra det offentlige register i en ren beholder og starter den.

**Nødfald:** `workflow_dispatch` med `publish_mode=direct` gendanner den gamle umiddelbare `npm publish` (bruges kun, hvis selve iscenesættelsen ikke opfører sig; registrer hvorfor).

**Engangshærdning (ejer, npmjs.com):** konfigurer Trusted Publisher til `omniroute` i scene-kun-tilstand, så et lækket langtidsholdbart token ikke kan `npm publish` direkte hvor som helst — CI kun kan scene; kun ejerens 2FA-udgivelser.

**Broken-artefact playbook (uændret):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` som standardrefleks (minutter, reversibel); `npm unpublish` kun inde i 72h/no-dependents vinduet og aldrig som det første træk. Docker: omskriv aldrig et versionstag — rollback peger `latest` igen til den sidste gode digest.

**Docker Hub `latest` (påkrævet ved hver stabil SemVer-udgivelse):** `docker-publish`-arbejdsgangen skal mærkes** begge** `X.Y.Z` og, når `should-promote-latest.sh` stemmer overens, er dette den højeste stabile SemVer, `:latest` med** samme fordøjelse** . Efter jobbet: Hub `latest` digest er lig med den nye SemVer digest og `last_updated` flyttet. Efterlad ikke `:latest` på en ældre build, mens release notes taler om rettelser, der kun findes på git. Komponér hurtigstarter brug `:latest`; GitOps skal blive ved med at fastgøre `X.Y.Z`. Se [Docker udgivelseskanaler](../guides/DOCKER_GUIDE.md#release-channels) og #10317.

**Docker Hub organisations repository (`cheaperinference/omniroute`):** Docker Hub kan ikke flytte et lager mellem navneområder, så `diegosouzapw/omniroute` beholder sin pull-historik og hver udgivelse, og `mirror-org-dockerhub`-jobbet for `docker-publish` kopierer hver frigivet version (og `:latest` når den promoveres) fra `ghcr.io/cheaper-inference/omniroute` til organisationens lager. Den har brug for `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN`-hemmelighederne; uden dem forbliver jobbet grønt med en "Docker Hub org-spejl sprunget over" advarsel, og de andre registre udgiver normalt. Kør for at udgive en udgivet version der senere** Handlinger → Spejl Docker billedet til Docker Hub org → Kør workflow** med `version=X.Y.Z` (og `promote_latest` for den højeste stabile version): den kopierer de eksisterende billeder, ingen genopbygning. Dette lagers Docker Hub-oversigt er indstillet i hånden: de API, der redigerer det, afviser organisationsadgangstokens. Indsæt indholdet af `deploy/dockerhub/README.md`, den samme fil som publicerings-workflowet sender til `diegosouzapw/omniroute`.

Den samme arbejdsgang kopierer også hver udgivelse til den gamle GHCR pakke `ghcr.io/diegosouzapw/omniroute` indtil 2027-06-30, så installationer, der stadig er fastgjort til den, bliver ved med at opdatere; dens indeks bærer en "moved to `ghcr.io/cheaper-inference/omniroute`" beskrivelse. Den har brug for `GHCR_LEGACY_TOKEN` hemmeligheden (en klassisk personlig adgangstoken for `diegosouzapw` med `write:packages`); uden det springer jobbet over med en advarsel "Legacy GHCR mirror spred".

### Kandidatbillede til en fastfrosset udgivelse

`docker-publish` springer push til en udgivelsesgren, når den holder op med at være standardgrenen. Kør manuelt før tagging**Docker kandidatbillede** med `ref` indstillet til den frosne udgivelsesgren eller den fulde commit SHA. Workflowet bygger billedet, røgtester login og adgangsnøgler og beholder som standard billedet som en 3-dages kørselsartefakt uden at udgive det.

### DigitalOcean Marketplace billede

Når workflowet når standardgrenen, kan [DigitalOcean Marketplace billedworkflowet](../../.github/workflows/digitalocean-marketplace.yml) følge en vellykket** Udgiv til Docker Hub** køre efter et stabilt tag. Depotvariablen `DO_MARKETPLACE_AUTO` er som standard kun manuel afsendelse, når den ikke er indstillet eller `off`. Brug `build` til snapshot og HTTPS røgtest eller `submit` for også at sende det testede snapshot til gennemgang. Kører automatisk overspringsversioner med et eksisterende snapshot.

Send manuelt med udgivelsesversionen for at genopbygge. Standard `submit=false` builds og røgtest; `submit=true` indsender også. Begge udløsere kræver matchende sammendrag for frigivelsesmærket og `cheaperinference/omniroute:latest`. Se [billedsættet](../../deploy/digitalocean/README.md) for legitimationsoplysninger og bekræftelse af notering.

## Hurtig hotfix-bane (label `hotfix`)

En PR med labelen `hotfix` springer den tunge CI-matrix over (E2E med 9 shards, dæknings-ratchet,
quality-gate, quality-extended) og beholder de hurtige kontrolpunkter med høj signalværdi: build,
unit-shards, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
og tarball-boot-smoke-testen (`check:pack-boot`). Mål: grøn på ≤15 min. i stedet for ~33 min.

**Adgangspolitik — alle fire krav skal være opfyldt (modelleret efter nødbaner i Chromium/VS Code/Node):**

1. **Alvorlighed**: Produktion er brudt — en publiceret artefakt crasher ved opstart / en
   sikkerhedsrettelse / alle brugere af udgivelsen er berørt. "Vigtigt" er ikke det samme som "brudt".
2. **Bemyndigelse**: Kun repository-ejeren anvender labelen `hotfix`. Labelen ER
   godkendelsen — aldrig selvbetjening på en kampagne-PR.
3. **Dokumentation**: PR-beskrivelsen linker til den foregående helt grønne, tunge kørsel (den suite,
   som de oversprungne jobs ellers ville genvalidere) samt rettelsens egen test, der først fejler og derefter består.
4. **Omfang**: Kun cherry-pick — den mindst mulige rettelse, ingen refaktoreringer, ingen medfølgende ændringer.

Den oversprungne dæknings-/ratchet-flade genvalideres af den næste fulde kørsel på
release-branchen (kontinuerligt grøn release) — banen springer VENTETID over, aldrig validering.
Diffs, der kun indeholder tests (alle filer under `tests/`, ingen under `tests/e2e/`), springer automatisk
E2E-matrixen over uden nogen label.

## Detaljeret tjekliste

### Pre-release

- [ ] Alle PRs der er målrettet til denne udgivelse, fusioneres til `release/vX.Y.0`
- [ ] Alle åbne Linear/issue elementer for denne version lukkes eller skubbes til næste milepæl
- [ ] CI grøn på `release/vX.Y.0` gren
- [ ] Ingen `TODO(release)`-markører i kode: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` basisbillede opdateret (i øjeblikket `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Version & Changelog

- [ ] Kør `/version-bump-cc <patch|minor|major>` (Claude Code færdighed)
  - Bump `package.json`, `electron/package.json`
  - Regenererer `CHANGELOG.md` fra git commits siden sidste tag
  - Opdaterer README.md badges
- [ ] Gennemgå CHANGELOG.md manuelt, og ryd op i commit-beskeder, hvis det er nødvendigt
- [ ] Sørg for, at den seneste semver-sektion i `CHANGELOG.md` er lig med `package.json` versionen
- [ ] Behold `## [Unreleased]` som den første changelog-sektion for kommende arbejde
- [ ] Opdater `docs/openapi.yaml` → `info.version` skal svare til `package.json` versionen

### Kodekvalitet

- [ ] `npm run lint` — 0 fejl (advarsler er allerede eksisterende)
- [ ] `npm run typecheck:core` — ren
- [ ] `npm run typecheck:noimplicit:core` — ren (streng)
- [ ] `npm run check:cycles:ratchet` — inden for det frosne `metrics.cycles` loft (bare `check:cycles` afslutter 1 på enhver cyklus, #15281)
- [ ] `npm run check:any-budget:t11` — inden for budgettet
- [ ] `npm run check:route-validation:t06` — ren
- [ ] `npm run check:node-runtime` — understøttet runtime floor met (`>=22.22.2 <23`, `>=24.0.0 <27`, pr. `SUPPORTED_NODE_RANGE` i `src/shared/utils/nodeRuntimeSupport.ts`; justeret med `package.json` `engines`)

### Afprøvning

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 tilfreds (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (hvis ændringer berør DB / handlere)
- [ ] `npm run test:combo:matrix` — pass (kombinationsstrategimatrix: beviser alle 22 offentlige routingstrategiers valgbeslutninger deterministisk; køres ved berøring af combo routing, strategiopløsning eller fallback-logik)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (gated real upstream-røg; henter et skrivebeskyttet DB øjebliksbillede fra VPS `root@192.168.0.15`; rammer rigtige udbydere, koster kreditter; kører aldrig i CI; springer rent uden porten)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 HTTP scenarier mod live `.15` serveren via almindelig node ESM; kræver `ssh root@192.168.0.15`; creates/deletes kun `__live_test__*` kombinationer; rammer rigtige udbydere; kører aldrig i CI)
- [ ] `npm run test:e2e` — pass (UI ændringer)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A ændringer)
- [ ] `npm run test:ecosystem` — pass

### Kroge (Husky-valideret)

Husky hooks bor i `.husky/` og kører automatisk på git-operationer.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** hurtige deterministiske porte — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktiveret 2026-06-13). Udelukker med vilje `test:unit` (langsom; dækket af CI `test-unit` jobbet).
  - Kør `npm run test:unit` manuelt, før du skubber udløsergrene.

Hvis en hook fejler: Løs det underliggende problem, undlad at omgå med `--no-verify`.

### Konventionelle forpligtelser

Alle udgivelsesbundne commits skal følge `type(scope): subject` formatet.

**Gyldige typer:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Gyldige omfang:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Bryd ændringer: Tilføj `BREAKING CHANGE:` footer eller `!` efter omfanget (f.eks. `feat(api)!: drop /v0`).

### Dokumentation

- [ ] `npm run check:docs-sync`-pas (automatisk kørsel ved pre-commit)
- [ ] `npm run check:docs-all` passerer. Dens rådgivende `check:deprecated-versions` markerer versioner, der udtrykkeligt tilskrives OmniRoute (3.6.x og tidligere) og ignorerer datoer.
- [ ] `npm run check:env-doc-sync` exits 0 — kode ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env kontrakt er intakt
- [ ] `npm run check:doc-links` exits 0 — ingen brudte interne markdown-referencer efter omstrukturering
- [ ] `docs/architecture/ARCHITECTURE.md` anmeldt for storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` gennemgået for env var og operationel drift
- [ ] Hvis `.env.example` ændres: `docs/reference/ENVIRONMENT.md` opdateret
- [ ] Hvis en ny funktion har en UI: `docs/guides/USER_GUIDE.md` nævner den
- [ ] Hvis ny funktion har API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` opdateret
- [ ] Hvis ny funktion er et modul: dedikeret `docs/<MODULE>.md` findes
- [ ] Hvis bryde ændring: `docs/guides/TROUBLESHOOTING.md` har migration note

### i18n

- [ ] `npm run i18n:check` afslutter 0 —-oversættelsestilstand (`.i18n-state.json`) synkroniseret med kildedokumenter (ingen afdriftede kilder i streng tilstand; advarselstilstand er acceptabel for dok-touch-ups i sidste øjeblik, men bør være 0 før tagging)
- [ ] `npm run i18n:check-ui-coverage` afslutter 0 — hver UI lokalitet ved eller over 80 % dækningsgulvet
- [ ] `npm run i18n:sync-ui:dry` rapporterer 0 manglende nøgler på tværs af alle 66 mållokaliteter (hver lokalitet undtagen `en` kilden)
- [ ] Hvis engelske kildedokumenter er ændret, skal du køre `npm run i18n:run` (kræver `OMNIROUTE_TRANSLATION_API_KEY` i `.env`) før tagging
- [ ] Oversættelsesbidrag kan udskydes til næste udgivelse, hvis de er mindre (spor i CHANGELOG)

### Database migrationer

- [ ] Hvis `src/lib/db/migrations/` har nye filer:
  - [ ] Hver migration er idempotent (`CREATE TABLE IF NOT EXISTS` osv.)
  - [ ] Migrationer pakket ind i transaktioner
  - [ ] Nummereret korrekt (ingen mellemrum i rækkefølge)
- [ ] Test på ny installation: slet `~/.omniroute/omniroute.db` og kør `npm run dev`
- [ ] Test på eksisterende installation: backup DB, kør migrering, bekræft skema
- [ ] WAL filer (`-wal`, `-shm`) håndteres korrekt, hvis migration omskriver tabeller

### Udbyderkatalog (Zod-valideret)

- [ ] `src/shared/constants/providers.ts` Zod skema gyldigt på indlæsningstidspunktet
  - [ ] Alle udbydere har obligatoriske felter (`id`, `label`, `kind` osv.)
  - [ ] `freeNote` sørgede for nye gratis udbydere
  - [ ] OAuth-udbydere har `oauthConfig` registreret i `src/lib/oauth/constants/oauth.ts`
- [ ] Hvis ny udbyder tilføjet: tilsvarende executor i `open-sse/executors/`
- [ ] Hvis ikke-OpenAI-format: oversætter i `open-sse/translator/`
- [ ] Modeller registreret i `open-sse/config/providerRegistry.ts`
- [ ] Enhedstest i `tests/unit/` cover udbyder klassificering og routing

### Desktop (Electron)

Hvis `electron/` ændres:

- [ ] `npm run electron:smoke:packaged` passerer
- [ ] Bygninger testet for mindst én af `:win`, `:mac`, `:linux`
- [ ] Kodesigneringscertifikater er ikke udløbet (hvis signering)
- [ ] `electron/package.json` versionen matcher root `package.json`
- [ ] Automatisk opdatering af kanalmarkøren opdateres, hvis den frigives til `stable`

### Byg layout

Depotet bruger tre distinkte output-mapper — blander dem aldrig:

| Vejviser  | Formål                                                | Sporet?          |
| --------- | ----------------------------------------------------- | ---------------- |
| `src/`    | Applikationskilde (TypeScript / TSX)                  | Ja               |
| `.build/` | Byg mellemprodukter — `next build` output (`distDir`) | Nej (gitignored) |
| `dist/`   | Sendbar npm bundle — samlet af `assembleStandalone`   | Nej (gitignored) |

> **Operatør note:** den eksterne VPS billedmappe forbliver `/usr/lib/node_modules/omniroute/app/`. Kun den** in-repo** build-output flyttet (`app/` → `dist/`). Deploy skills rsync `dist/` indhold i den eksterne `app/` dir — ingen VPS-stiændringer påkrævet.

**Single-build flow:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Kør NOT `npm run build` efterfulgt af en separat `npm run build:cli` for at implementere — brug `npm run build:release`, som udfører en ren genopbygning + sentinel i én kommando.

### Artefaktvalidering

- [ ] `npm run build:release` lykkes og `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` eller andre lokale rester
- [ ] `dist/server.js` eksisterer efter build
- [ ] Valgfri lokal packed-runtime smoke: `npm run dev:candidate -- validate` efter `npm run dev:candidate -- build` starter den pakkede tarball på en isoleret `DATA_DIR` og tjekker `/api/health` + `/v1/models` (se [Bidrag Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Tagging og frigivelse

- [ ] Før sammenlægning af udgivelsen PR: hvert ben af**Docker installationsvalidering** lykkedes på hovedet. Lukning af en PR annullerer de kørsler, den stadig har i kø eller i gang
- [ ] Før tagget: `npm-publish.yml`-øvelsen (`dry_run=true`) er grøn for forpligtelsen til at tagge ( [detaljer](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] På udgivelseshovedet for PR sluttede `Lint`, `Build` og `Unit Tests` jobs som `success`. `Gate / CI` passerer også, da de blev sprunget over
- [ ] Efter fletningen skal du køre `git fetch origin main` og sammenligne filerne: `git diff --name-only <release PR head> origin/main`. Ingen output betyder, at `main` har de samme filer som PR. Før tagget skal du vente på hvert job i `main`-kørslen, fordi nogle kører kun der, såsom `Ecosystem E2E` og `Electron Package Smoke`. Undtagelserne er `Unit Tests`, som allerede er givet videre til PR, og de jobs, der har brug for dem: `Coverage`, `SonarQube`, `Gate / CI` og `CI Dashboard`. Læs dem, når løbet er slut. Et rødt job stopper mærket, indtil nogen læser det. Ethvert output betyder at vente på hele løbeturen. Uanset hvad, forbliver npm-øvelsen og Docker installationerne ovenfor påkrævet
- [ ] Kør `/generate-release-cc` (Claude Code færdighed):
  - Opretter tag `vX.Y.Z`
  - Skubber tag og gren
  - Åbner GitHub Release med ændringslog-body
  - Vedhæfter Electron installatører (hvis bygget)

Frigivelsesstatistikkerne kommer fra taggets `CHANGELOG.md`, så tjek dets totaler før tagging. Et organ, der er udarbejdet før den sidste afstemning, kan have andre punkter. Gengiv begge filer sammen** efter tagging** , og stop, hvis gengivelsen mislykkes. Den fulde hovedbog kan overskride GitHub 125.000-tegns kropsgrænse, så den går i den vedhæftede fil, og kroppen beholder det kurerede udkast med den taggede statistik.

- [ ] Eller manuelt:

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

Det tredje argument er det kurerede Markdown-udkast: opgraderingsnoter, highlights og krediteringer. Uden den har kroppen kun den taggede statistik og en pegepind til den vedhæftede fil.

Brug en ny output-mappe. Udkastet skal indeholde én `Release by the numbers` sektion med begge bidragyderrækker. Hvis dens tilstødende `Entries by type` label er til stede, skal den efterfølges af dens tabel. Gengiveren erstatter de genererede tabeller med den taggede version og beholder de omkringliggende højdepunkter; den læser aldrig arbejdstræets ændringslog eller genberegner bidragydertotaler. Undersøg den gengivne krop og aktiv, før du udgiver eller opdaterer en GitHub udgivelse. Udgiv ikke det tidligere udkast.

### Indsætte

Implementer færdigheder brug det lette rsync flow — no `npm pack`, no `npm i -g`:

- [ ] Brug implementeringsevner, der matcher målet:
  - `/deploy-vps-local-cc` — lokal VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — begge
- [ ] Inden du installerer, skal du bekræfte `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Build skal køre, hvor `node_modules` er ægte (hovedudtjekning eller `npm ci`'d worktree — NOT et symlinked worktree)
- [ ] Røgtest implementeret instans:
  - Åbn `/dashboard/health` → check version string matches release
  - Kør en `/v1/chat/completions`-anmodning mod en kendt udbyder
  - Bekræft, `/api/monitoring/health` returnerer `CLOSED`-afbrydere
  - Bekræft, MCP-transporterne svarer (`/mcp` HTTP, `/mcp-sse` SSE)

### Efter udgivelsen

- [ ] Før du åbner PR, der bringer `main` tilbage til den næste udgivelsesgren, skal du køre katalogreglen, som PR står over for. Kør den på PR egen gren (på udgivelsesgrenen udskriver den `SKIP`), med `BASE_SHA` sat til spidsen af udgivelsesgrenen: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, så igen med `--catalog=cli`. Åbn PR klar til gennemgang, ikke som et udkast
- [ ] Kør `/capture-release-evidences-cc` (Claude Code færdighed)
  - Indfanger WebP screenshots/recordings af nye funktioner
  - Vedhæfter til release notes / blogindlæg
- [ ] Opdater GitHub diskussioner / Discord med udgivelsesmeddelelse
- [ ] Åben milepæl for næste version
- [ ] Hvis det er kritisk: fastgør diskussion eller post i `news.json` til banner i appen

### Radar offentlig affyringsport

Radar-meddelelsen er bevidst begået med `active: false`. Aktivering er en separat ændring, efter hvert punkt nedenfor er dokumenteret:

- [ ] Alle stablede Radar PRs er slået sammen, og release-tip CI er grøn
- [ ] Implementer og bekræft, at radarskærme er synlige som standard, og feed-synkronisering forbliver inaktiv, indtil du tilmelder dig
- [ ] Ryg `GET /planos`, `/termos`, `/privacidade` og `/reembolso` på den navngivne radarvært
- [ ] Pladeoperatør identity/contact/address og ejergodkendt juridisk gennemgang i den private tjeneste
- [ ] Træn Stripe Checkout og den signerede webhook kun i testtilstand
- [ ] Træn en krypteret transaktions-e-mail-levering med den godkendte sender/domain
- [ ] Bevis sikkerhedskopieringsgendannelse og én overvåget, budgetbegrænset undersøgelseskørsel
- [ ] Godkend BRL/PIX-gennemgangspolitikken, før du accepterer donationsbeviser
- [ ] Aktiver kun offentlig udtjekning efter de foregående porte, og aktiver derefter den nye `news.json` ID
- [ ] Bekræft, at hjemmebanneret bruger lokaliseret kopi, og at en ny ID dukker op igen, efter at en ældre ID er afvist

## Smoke-test af indlejrede tjenester (v3.8.4+)

Før en udgivelse, der indeholder ændringer til indlejrede tjenester, frigives, skal følgende verificeres:

### Opstart med ny database (opdager migrationskollisioner — tilføjet efter hotfixet til v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — vent 10 sek. på opstart
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` returnerer `"9router"` (IKKE 404, IKKE 500). Bekræfter, at migrationen `071_services.sql` er anvendt, og at rækken er oprettet.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` returnerer 3 rækker.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` returnerer 2 rækker (validerer, at `070_webhooks_kind_metadata.sql` er anvendt).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` består — beskytter mod fremtidige kollisioner.

### 9Router

- [ ] `POST /api/services/9router/install` returnerer 200 med `installedVersion` på under 2 min.
- [ ] `POST /api/services/9router/start` returnerer 200 og `state: "running"` på under 30 sek.
- [ ] `GET /api/services/9router/status` rapporterer `health: "healthy"`
- [ ] `POST /v1/chat/completions` med `"model": "9router/auto/..."` returnerer 200 (ende-til-ende-routing gennem 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` gengiver 9Routers oprindelige brugergrænseflade i proxyen (ingen direkte `127.0.0.1:port`-iframe)
- [ ] `POST /api/services/9router/rotate-key` returnerer `{ keyRotated: true }`, og tjenesten genstarter uden problemer
- [ ] `POST /api/services/9router/stop` returnerer 200 og `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` returnerer en SSE-strøm med en `snapshot`-hændelse, der indeholder de seneste linjer
- [ ] Installation i et miljø uden `npm` i PATH returnerer 500 med en brugervenlig fejlmeddelelse (uden stacktrace)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` returnerer 200 på under 2 min.
- [ ] `POST /api/services/cliproxy/start` returnerer 200 og `state: "running"` på under 30 sek.
- [ ] `GET /api/services/cliproxy/status` rapporterer `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` returnerer 200 og `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` returnerer en SSE-strøm

### Sikkerhedsregression

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` returnerer `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` returnerer `403 LOCAL_ONLY`
- [ ] Fejlsvar fra `/api/services/*` indeholder ikke `err.stack` eller absolutte filstier

## v3.8.0 +-tjek

Før du sender en version af v3.8.x, skal du kontrollere disse yderligere elementer:

- [ ] `omniroute --tray` støvler på macOS (systray2 installeret i `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` støvler på Linux (kræver DISPLAY; yndefuld fejl, hvis ikke indstillet)
- [ ] `omniroute --tray` støvler på Windows (PowerShell NotifyIcon, ingen ekstra binære filer)
- [ ] `omniroute config tray enable` opretter autostart-indgang; deaktiver fjerner det
- [ ] `npm install -g omniroute@<this-version>` kører postinstall uden fatal exit
- [ ] Opdateringsstien beholder valgfri deps: `omniroute update --apply` og auto-updater kører `npm install -g … --include=optional` så `optionalDependencies` (better-sqlite3, keytar og llmlingua SLM stakken: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) overlever en opdatering. Ultra `modelPath` SLM niveauet har også brug for tinybert-modellen, som automatisk downloades til `${DATA_DIR}/models/llmlingua` ved første brug. Postinstall (`scripts/build/colocateOptionals.mjs`) co-lokaliserer derefter SLM valgfri lukning i `dist/node_modules`, så arbejderen løser en SINGLE `@huggingface/transformers` ^4.3.2 instans — den selvstændige sporing bundter kun transformere, ikke de dynamisk importerede ekstraudstyr, så uden dette ville arbejderen indlæse llmlingua-2 mod rodens fail tier og ville-åbne SLM.
- [ ] `omniroute status` fungerer uden `.env` (CLI token-sti, kun loopback)
- [ ] `curl http://localhost:20128/api/shutdown` returnerer 401 (altid beskyttet rute)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` returnerer 401 (loopback guard)
- [ ] SQLite runtime løses til `bundled` ved første kørsel (bundtet binær gyldig for platform)
- [ ] SQLite runtime falder tilbage til `runtime` når `node_modules/better-sqlite3` slettes
- [ ] Smart MCP filter komprimerer ægte `playwright-mcp browser_snapshot` output (≥ 50 % reduktion)
- [ ] Alle 10 `skills/omniroute*/SKILL.md`-filer kan hentes offentligt via rå GitHub URL
- [ ] Onboarding-guiden viser "How It Works"-trinnet på en ny opsætning
- [ ] Home Dashboard Tier dækning widget viser configured/active tæller

---

## 3.9.0 LTS cut (øvet i 3.8.58)

Efter v3.8.59 er den næste version 3.9.0, og dens spids bliver to langlivede grene: `stable/v3` (v3 LTS linjen, npm `latest`) og `develop` (v4, stødt til 4.0.0, npm `nightly`). branch/channel modellen, forward-porten og etiketterne er i [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; planen er i [ROADMAP](../../ROADMAP.md) (fase 3). Snittet løber en gang; 3.8.58 øver det ende mod ende på en gaffel, og 3.8.59 lukker med [GO/NO-GO tjeklisten](./LTS_GO_NO_GO.md).

### Tørløb (skrivebeskyttet, sikkert til enhver tid)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` executes nothing: it reads git and `gh` and prints the whole sequence — preconditions (source resolves, the source repository has full history — a shallow clone cannot push `stable/v3`, the receiving side rejects the pack at the first grafted parent, so cut from a full clone or `git fetch --unshallow origin` first — previous tag exists, `package.json` is the target version, a `release-freeze` issue is open, no open `Release branch not green` issue on an existing release branch — a branch that does not exist reports `?` unknown, never green — omni-queue lands the release PRs (G11: `config/merge-queue/config.json` valid, its `bases` manage the release branch, `mode` `live`, its label exists), the `release/*` ruleset still blocks deletion and force-push, and `stable/v3` and `develop` do not exist yet), the two branch steps, which dormant-workflow triggers and `if:` conditions turn true (and which stay gated by a repository variable or pinned to the canonical repository), the expected dist-tags (`latest` → 3.9.0, `next` and `nightly` empty) and the rollback. Exit `0` = `RESULT: READY`, `1` = a blocking precondition failed (`✗`), `2` = usage error. `--advisory <id,...>` downgrades a check to a warning (`!`) without hiding it.

Kør det rigtige snits tørløb, mens 3.9.0-frigivelsesfrysningen stadig er åben — grenene oprettes efter mærket og før fase 12c løfter frysepunktet.

### 3.8.58 øve (kun gaffel)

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

Development bump commit er bygget med git plumbing (intet arbejdstræ berøres) og bumper de samme fem filer som en cycle-open commit: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` og `docs/openapi.yaml`. `[4.0.0]` CHANGELOG sektionen og dens i18n-spejle åbnes på `develop` bagefter, før dens første PR. Scriptet ændrer aldrig npm dist-tags — øver dem på en scratch-pakke.

### PR preview artefakt (byg én gang, promover de samme bytes)

`.github/workflows/preview-artifact.yml` bygger én produktions-tarball fra et PR-hoved og validerer den nøjagtige build (#8084 slice (a)). Kun samme lager PRs ; intet er offentliggjort.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Kørslen udfører `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, pakker tarballen, kører `npm run check:pack-boot` (falske hemmeligheder, flygtige data dir), pakker om og mislykkes, medmindre digest er identisk, og registrerer derefter `artifact-identity.json` (head SHA, base SHA, lockfile hash, platform, buildi ABI, — `scripts/release/artifact-identity.mjs`) attesterer tarballen i et separat job. At promovere en forhåndsvisning betyder at installere denne tarball: genopbygg aldrig fra kilden.

### Snittet (3.9.0, efter GO)

1. GO optaget i [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` udskriver `RESULT: READY`.
3. Opret grenene på `origin` i hånden med kommandoerne dry-run prints — scriptet nægter at skubbe til `origin`. For at genbruge en gennemgået udviklingsindsats skal du først køre `--execute` øvelsen på 3.9.0-spidsen mod din gaffel; den udskriver både SHAs, og de samme commits kan skubbes:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Beskyt `stable/v3` og `develop` (regelsæt + merge queue) før den første PR lander.
5. De sovende arbejdsgange tænder efter filialeksistens: `forward-port.yml` (push til `stable/v3`), `validate-stable-pr.yml` (PRs til `stable/v3`) og `nightly-v4-build.yml` (bygger `develop`). Inden start, skal du indstille `secrets.FORWARD_PORT_TOKEN` lagerhemmeligheden (så CI kører på forward-port PRs); natlig udgivelse forbliver slukket, indtil ejeren indstiller lagervariablen `vars.NIGHTLY_PUBLISH` til `true`, og npm Trusted Publishing accepterer `nightly-v4-build.yml`. Kanalopløsningen er `scripts/release/dist-tag.mjs`, den samme resolver `npm-publish.yml` bruger.
6. Bekræft kanalerne: `npm view omniroute dist-tags --json` viser `latest` = 3.9.0 og ingen `next` / `nightly` indtil v4 udgives.
7. Tilbageføring, hvis nødvendigt: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` og `npm dist-tag add omniroute@3.8.59 latest`.

---

## Tilbagerulning

Hvis udgivelsen har et kritisk problem:

1. `gh release edit vX.Y.Z --prerelease` (markerer den som ikke den seneste)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (kun hvis den endnu ikke er taget i brug af brugere)
3. Eller: hotfix på `release/vX.Y.0` → patchudgivelse `vX.Y.(Z+1)`
4. Kommunikér straks i GitHub Discussions og Discord

## Ufravigelige regler

- Commit aldrig direkte til `main`
- Brug aldrig `git push --force` til `main`- eller `release/*`-branches
- Spring aldrig Husky-hooks over (`--no-verify`)
- Commit aldrig hemmeligheder, loginoplysninger eller `.env`-filer
- Kodedækningen skal forblive ≥60/60/60/60 (sætninger/linjer/funktioner/branches)
- Inkludér eller opdater altid tests, når produktionskode i `src/`, `open-sse/`, `electron/` eller `bin/` ændres

## Automatisk synkroniseringskontrol

Kør dokumentationens synkroniseringskontrol lokalt, før du åbner en PR:

```bash
npm run check:docs-sync
```

CI kører også denne kontrol i `.github/workflows/ci.yml` (lint-job).
