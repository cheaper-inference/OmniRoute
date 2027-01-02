# Release Checklist (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Strømlinjeformet utgivelsesflyt som utnytter Claude Code-ferdighetene for automatisering.
>
> **Hold queue/branch grønn mellom utgivelsene:** se [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` familie + `npm run check:release-green` + `/babysit` + hver natt). Kjører denne med jevne mellomrom — og spesielt** før** denne sjekklisten — gjør at utgivelsen PR starter grønn.

## Kort fortalt

```bash
# 1. Oppdater versjonen + generer CHANGELOG (ferdighet)
/version-bump-cc patch    # eller minor/major

# 2. Kjør kvalitetskontrollen lokalt
npm run check              # linting + tester
npm run test:coverage      # full dekningskontroll (60/60/60/60)

# 3. Bygg og utfør en enkel funksjonstest
npm run build
npm run test:e2e           # valgfritt, men anbefalt

# 4. Generer utgivelsen (ferdighet)
/generate-release-cc

# 5. Distribuer (ferdighet)
/deploy-vps-both-cc        # eller akamai-cc / local-cc

# 6. Samle inn utgivelsesbevis (ferdighet)
/capture-release-evidences-cc
```

## npm Trusted Publishing (standard siden v3.8.51) — iscenesatt på forespørsel, direkte som reserve

`npm-publish.yml` publiserer gjennom** npm Trusted Publishing (OIDC)** som standard: `stage-npm` jobben (github-hosted) bytter ut GitHub id-token for en kortvarig npm-legitimasjon for den kjøringen — ingen langvarig npm-token i depothemmelighetene, ingen 2FA-prompt, herkomst vedlagt. Det er bypass npm-sanksjonene nå som tokens som hopper over 2FA blir trukket tilbake; den gjenoppretter den helautomatiske flyten prosjektet hadde opp til v3.8.48 mens den beholder WS1.3-garantien (et lekket token kan ikke publisere alene — det er ingen token).

**Engangsoppsett (eier):** npmjs.com → pakke `omniroute` → Innstillinger → _Trusted Publisher_ → GitHub: eier `diegosouzapw`, repo `OmniRoute`, arbeidsflyt `npm-publish.yml` (miljø: ingen). Inntil det eksisterer, mislykkes det automatiske trinnet med `ENEEDAUTH`: re-dispatch med `publish_mode=staged` (nedenfor) eller `direct`.

**Obligatorisk før hver tag:** send `npm-publish.yml` med `dry_run=true` på den endelige commit. Den bygger, pakker, starter og installerer tarballen slik publiseringen gjør, uten å publisere; kjøringssammendraget registrerer SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Grønn** betyr at `publish` og hvert `validate-npm-install` ben lyktes og publiseringsjobbene ble hoppet over.
- **Rød** betyr ingen tagg: fiks utgivelsesgrenen og øv på det nye hodet.
- Øv på nytt når en sendt fil endret seg siden prøven, eller når den er mer enn 24 timer gammel: `npm install` løser avhengighetsområder på dagen den kjører.
- Taggen går på en commit av `main`. Kjør `git fetch origin main`. Hvis `git diff --name-only <rehearsed commit> origin/main` viser en fil som sendes, øv også på `main` (`--ref main`).

### Iscenesatt publisering (på forespørsel — `publish_mode=staged`)

npm-publish-arbeidsflyten publiserer ikke lenger direkte: den starter opp den pakkede tarballen (`check:pack-boot`) og kjører deretter `npm stage publish` — de nøyaktige bytene som er parkert i registret,** ikke installerbar** inntil eieren godkjenner det. Den menneskelige 2FA-porten flyttet for å AFTER beviset, ikke før det.

**Eierflyt etter at arbeidsflyten blir grønn:**

1. `npm stage list omniroute` — finn trinn-ID-en (skrives også ut i arbeidsflytsammendraget).
2. Bekreft de trinnvise bytene (anbefalt): `npm stage download <id>`, installer deretter den nedlastede tarballen i et midlertidig prefiks og start den (`npm run check:pack-boot` automatiserer den samme pakken → install → boot-dommen i CI).
3. `npm stage approve <id>` — 2FA-prompten IS publisere. `npm stage reject <id>` forkaster.
4. Post-publish net: post-publish-verifikatoren (WS1.4 av v3.8.49-planen) installerer den publiserte versjonen fra det offentlige registeret i en ren beholder og starter den.

**Nødfall:** `workflow_dispatch` med `publish_mode=direct` gjenoppretter den eldre umiddelbare `npm publish` (brukes bare hvis iscenesettelsen av seg selv ikke oppfører seg; registrer hvorfor).

**Engangsherding (eier, npmjs.com):** konfigurer Trusted Publisher for `omniroute` i bare scene-modus slik at et lekket langvarig token ikke kan `npm publish` direkte fra hvor som helst — CI bare kan scene; bare eierens 2FA-utgivelser.

**Spillebok med ødelagte artefakter (uendret):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` som standardrefleks (minutter, reversibel); `npm unpublish` bare innenfor 72h/no-dependents vinduet og aldri som første trekk. Docker: aldri omskriv en versjonskode — tilbakerulling peker `latest` på nytt til siste gode sammendrag.

**Docker Hub `latest` (påkrevd på hver stabil SemVer publisering):** `docker-publish` arbeidsflyten må merke** både** `X.Y.Z` og, når `should-promote-latest.sh` stemmer overens, er dette den høyeste stabile SemVer, `:latest` med** samme fordøyelse** . Etter jobben: Hub `latest` digest tilsvarer den nye SemVer digest og `last_updated` flyttet. Ikke la `:latest` være på en eldre build mens utgivelsesnotater snakker om rettelser som bare finnes på git. Skriv hurtigstarter bruk `:latest`; GitOps bør fortsette å feste `X.Y.Z`. Se [Docker-utgivelseskanaler](../guides/DOCKER_GUIDE.md#release-channels) og #10317.

**Docker Hub-organisasjonsdepot (`cheaperinference/omniroute`):** Docker Hub kan ikke flytte et depot mellom navneområder, så `diegosouzapw/omniroute` beholder sin pull-historikk og hver utgivelse, og `mirror-org-dockerhub`-jobben til `docker-publish` kopierer hver utgitt versjon (og `:latest` når den markedsføres) fra `ghcr.io/cheaper-inference/omniroute` til organisasjonsdepotet. Den trenger `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN`-hemmelighetene; uten dem forblir jobben grønn med en "Docker Hub org-speil hoppet over" advarsel og de andre registrene publiserer normalt. For å publisere en utgitt versjon der senere, kjør** Handlinger → Speil Docker bilde til Docker Hub org → Kjør arbeidsflyt** med `version=X.Y.Z` (og `promote_latest` for den høyeste stabile versjonen): den kopierer de eksisterende bildene, ingen gjenoppbygging. Det depotets Docker Hub-oversikt er satt for hånd: API som redigerer det, avviser organisasjonstilgangstokener. Lim inn innholdet i `deploy/dockerhub/README.md`, den samme filen som publiseringsarbeidsflyten sender til `diegosouzapw/omniroute`.

Den samme arbeidsflyten kopierer også hver utgivelse til den eldre GHCR pakken `ghcr.io/diegosouzapw/omniroute` frem til 2027-06-30, så installasjoner som fortsatt er festet til den oppdateres stadig; dens indeks har en "flyttet til `ghcr.io/cheaper-inference/omniroute`" beskrivelse. Den trenger `GHCR_LEGACY_TOKEN` hemmeligheten (en klassisk personlig tilgangstoken til `diegosouzapw` med `write:packages`); uten at jobben hopper over med en "Legacy GHCR mirror hoppet"-advarsel.

### Kandidatbilde for en frossen utgivelse

`docker-publish` hopper over push til en utgivelsesgren når den slutter å være standardgrenen. Kjør manuelt før merking**Docker kandidatbilde** med `ref` satt til frossen release-grenen eller full commit SHA. Arbeidsflyten bygger bildet, røyktester pålogging og passord, og beholder som standard bildet som en 3-dagers kjøring uten å publisere det.

### DigitalOcean Marketplace-bilde

Når arbeidsflyten når standardgrenen, kan [arbeidsflyten for DigitalOcean Marketplace-bilde](../../.github/workflows/digitalocean-marketplace.yml) følge en vellykket** Publiser til Docker Hub** løp for en stabil tag. Repository-variabelen `DO_MARKETPLACE_AUTO` er standard til manuell sending bare når de er deaktivert eller `off`. Bruk `build` for øyeblikksbildet og HTTPS røyktest eller `submit` for også å sende det testede øyeblikksbildet for gjennomgang. Automatisk kjører hopp over versjoner med et eksisterende øyeblikksbilde.

Send manuelt med utgivelsesversjonen for å gjenoppbygge. Standard `submit=false`-bygg og røyktester; `submit=true` sender også inn. Begge utløsere krever samsvarende sammendrag for utgivelseskoden og `cheaperinference/omniroute:latest`. Se [bildesettet](../../deploy/digitalocean/README.md) for legitimasjon og oppføringsbekreftelse.

## Hurtigspor for kritiske feilrettinger (etikett `hotfix`)

En PR merket med `hotfix` hopper over den omfattende CI-matrisen (E2E med 9 deler, coverage ratchet,
quality-gate, quality-extended) og beholder de raske kontrollene med høy signalverdi: bygging,
enhetstestdeler, integrasjon, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
og oppstartstesten for tarball (`check:pack-boot`). Mål: grønt resultat på ≤15 min i stedet for ~33 min.

**Kriterier for bruk — alle fire må være oppfylt (modellert etter nødsporene til Chromium/VS Code/Node):**

1. **Alvorlighetsgrad**: produksjonen er ute av drift — en publisert artefakt krasjer ved oppstart / en
   sikkerhetsretting / alle brukere av utgivelsen er berørt. «Viktig» er ikke det samme som «ute av drift».
2. **Myndighet**: bare eieren av repositoriet bruker etiketten `hotfix`. Etiketten ER
   godkjenningen — den skal aldri brukes på eget initiativ i en kampanje-PR.
3. **Dokumentasjon**: PR-beskrivelsen lenker til den forrige fullstendig grønne, omfattende kjøringen (testpakken som
   de hoppede jobbene ellers ville validert på nytt), samt rettingens egen test som først feilet og deretter besto.
4. **Omfang**: kun cherry-pick — den minimale rettingen, ingen refaktoreringer, ingen medfølgende endringer.

Deknings-/ratchet-området som hoppes over, valideres på nytt av den neste fullstendige kjøringen på
utgivelsesgrenen (kontinuerlig grønn utgivelse) — sporet hopper over VENTING, aldri validering.
Endringer som kun gjelder tester (alle filer under `tests/`, ingen under `tests/e2e/`) hopper over E2E-
matrisen automatisk, uten noen etikett.

## Detaljert sjekkliste

### Forhåndsutgivelse

- [ ] Alle PRs målrettet mot denne utgivelsen blir slått sammen til `release/vX.Y.0`
- [ ] Alle åpne Linear/issue elementer for denne versjonen lukkes eller flyttes til neste milepæl
- [ ] CI grønn på `release/vX.Y.0`-grenen
- [ ] Ingen `TODO(release)`-markører i kode: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` basebilde oppdatert (for øyeblikket `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versjon og endringslogg

- [ ] Kjør `/version-bump-cc <patch|minor|major>` (Claude Code ferdighet)
  - Humper `package.json`, `electron/package.json`
  - Regenererer `CHANGELOG.md` fra git commits siden siste tag
  - Oppdaterer README.md-merker
- [ ] Se gjennom CHANGELOG.md manuelt og ryd opp i commit-meldinger om nødvendig
- [ ] Sørg for at den siste semver-delen i `CHANGELOG.md` er lik `package.json` versjonen
- [ ] Behold `## [Unreleased]` som den første endringsloggen for kommende arbeid
- [ ] Oppdatering `docs/openapi.yaml` → `info.version` må være lik `package.json`-versjonen

### Kodekvalitet

- [ ] `npm run lint` — 0 feil (advarsler eksisterer allerede)
- [ ] `npm run typecheck:core` — ren
- [ ] `npm run typecheck:noimplicit:core` — ren (streng)
- [ ] `npm run check:cycles:ratchet` — innenfor det frosne `metrics.cycles` taket (bar `check:cycles` går ut 1 på en hvilken som helst syklus, #15281)
- [ ] `npm run check:any-budget:t11` — innenfor budsjett
- [ ] `npm run check:route-validation:t06` — ren
- [ ] `npm run check:node-runtime` — støttet runtime floor met (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; justert med `package.json` `engines`)

### Testing

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 fornøyd (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (hvis endringer berør DB / behandlere)
- [ ] `npm run test:combo:matrix` — pass (kombinasjonsstrategimatrise: beviser alle 22 offentlige rutingstrategiers valgbeslutninger deterministisk; kjør når du berører kombinasjonsruting, strategioppløsning eller reservelogikk)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (gatede ekte oppstrøms røyk; henter et skrivebeskyttet DB øyeblikksbilde fra VPS `root@192.168.0.15`; treffer ekte leverandører, koster kreditter; kjører aldri i CI; hopper rent uten porten)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 HTTP scenarier mot live `.15` serveren via vanlig node ESM; krever `ssh root@192.168.0.15`; creates/deletes bare `__live_test__*` kombinasjoner; treffer ekte leverandører; kjører aldri i CI)
- [ ] `npm run test:e2e` — pass (UI endringer)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A endringer)
- [ ] `npm run test:ecosystem` — pass

### Kroker (Husky-validert)

Husky hooks bor i `.husky/` og kjører automatisk på git-operasjoner.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** raske deterministiske porter — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktivert 2026-06-13). Utelukker med vilje `test:unit` (sakte; dekket av CI `test-unit`-jobben).
  - Kjør `npm run test:unit` manuelt før du skyver frigjøringsgrener.

Hvis en krok mislykkes: fiks det underliggende problemet, ikke omgå med `--no-verify`.

### Konvensjonelle forpliktelser

Alle utgivelsesbundne forpliktelser må følge `type(scope): subject` formatet.

**Gyldige typer:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Gyldige omfang:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Bryte endringer: legg til `BREAKING CHANGE:` bunntekst eller `!` etter omfanget (f.eks. `feat(api)!: drop /v0`).

### Dokumentasjon

- [ ] `npm run check:docs-sync` passeringer (autokjørt av pre-commit)
- [ ] `npm run check:docs-all` passerer. Dens rådgivende `check:deprecated-versions` flagger versjoner som eksplisitt tilskrives OmniRoute (3.6.x og tidligere) og ignorerer datoer.
- [ ] `npm run check:env-doc-sync` exits 0 —-kode ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env-kontrakten er intakt
- [ ] `npm run check:doc-links` går ut 0 — ingen ødelagte interne markdown-referanser etter omstrukturering
- [ ] `docs/architecture/ARCHITECTURE.md` anmeldt for storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` gjennomgått for env var og operasjonell drift
- [ ] Hvis `.env.example` endret: `docs/reference/ENVIRONMENT.md` oppdatert
- [ ] Hvis ny funksjon har en UI: `docs/guides/USER_GUIDE.md` nevner den
- [ ] Hvis ny funksjon har API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` oppdatert
- [ ] Hvis ny funksjon er en modul: dedikert `docs/<MODULE>.md` eksisterer
- [ ] Hvis bryter endre: `docs/guides/TROUBLESHOOTING.md` har migreringsnotat

### i18n

- [ ] `npm run i18n:check` går ut av 0 —-oversettelsestilstand (`.i18n-state.json`) synkronisert med kildedokumenter (ingen drevne kilder i streng modus; advarselsmodus er akseptabelt for dokumentreparasjoner i siste liten, men bør være 0 før merking)
- [ ] `npm run i18n:check-ui-coverage` avslutter 0 — hver UI lokalitet ved eller over 80 % dekningsgulvet
- [ ] `npm run i18n:sync-ui:dry` rapporterer 0 manglende nøkler på tvers av alle 66 mållokaliteter (hver lokalitet unntatt `en` kilden)
- [ ] Hvis engelske kildedokumenter er endret, kjør `npm run i18n:run` (krever `OMNIROUTE_TRANSLATION_API_KEY` i `.env`) før merking
- [ ] Oversettelsesbidrag kan utsettes til neste utgivelse hvis mindre (spor i CHANGELOG)

### Database migreringer

- [ ] Hvis `src/lib/db/migrations/` har nye filer:
  - [ ] Hver migrasjon er idempotent (`CREATE TABLE IF NOT EXISTS`, etc.)
  - [ ] Migreringer pakket inn i transaksjoner
  - [ ] Nummerert riktig (ingen hull i rekkefølgen)
- [ ] Test på ny installasjon: slett `~/.omniroute/omniroute.db` og kjør `npm run dev`
- [ ] Test på eksisterende installasjon: backup DB, kjør migrering, verifiser skjema
- [ ] WAL filer (`-wal`, `-shm`) håndteres riktig hvis migrering skriver om tabeller

### Leverandørkatalog (Zod-validert)

- [ ] `src/shared/constants/providers.ts` Zod skjema gyldig ved innlastingstid
  - [ ] Alle leverandører har obligatoriske felt (`id`, `label`, `kind`, etc.)
  - [ ] `freeNote` sørget for nye gratisleverandører
  - [ ] OAuth-leverandører har `oauthConfig` registrert i `src/lib/oauth/constants/oauth.ts`
- [ ] Hvis ny leverandør lagt til: tilsvarende executor i `open-sse/executors/`
- [ ] Hvis ikke-OpenAI-format: oversetter i `open-sse/translator/`
- [ ] Modeller registrert i `open-sse/config/providerRegistry.ts`
- [ ] Enhetstester i `tests/unit/` dekselleverandørklassifisering og ruting

### Desktop (Electron)

Hvis `electron/` endret seg:

- [ ] `npm run electron:smoke:packaged` passerer
- [ ] Bygg testet for minst én av `:win`, `:mac`, `:linux`
- [ ] Kodesigneringssertifikater har ikke utløpt (hvis signering)
- [ ] `electron/package.json` versjonen samsvarer med root `package.json`
- [ ] Automatisk oppdatering av kanalpekeren oppdateres hvis den slippes til `stable`

### Bygg layout

Depotet bruker tre distinkte utdatakataloger — blander dem aldri sammen:

| Katalog   | Hensikt                                                | Sporet?          |
| --------- | ------------------------------------------------------ | ---------------- |
| `src/`    | Applikasjonskilde (TypeScript / TSX)                   | Ja               |
| `.build/` | Bygg mellomprodukter — `next build`-utgang (`distDir`) | Nei (gitignored) |
| `dist/`   | Sendbar npm-bunt — satt sammen av `assembleStandalone` | Nei (gitignored) |

> **Operatørens merknad:** den eksterne VPS-bildekatalogen forblir `/usr/lib/node_modules/omniroute/app/`. Bare den** i repo** bygge utgang flyttet (`app/` → `dist/`). Deploy skills rsync `dist/`-innhold i den eksterne `app/` dir — ingen VPS-baneendringer kreves.

**Enkeltbyggende flyt:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Kjør NOT `npm run build` etterfulgt av en separat `npm run build:cli` for distribusjon av — bruk `npm run build:release` som gjør en ren gjenoppbygging av + sentinel i én kommando.

### Artefaktvalidering

- [ ] `npm run build:release` lykkes og `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` eller andre lokale rester
- [ ] `dist/server.js` eksisterer etter bygging
- [ ] Valgfri lokal pakket kjøretidsrøyk: `npm run dev:candidate -- validate` etter at `npm run dev:candidate -- build` starter den pakkede tarballen på en isolert `DATA_DIR` og sjekker `/api/health` + `/v1/models` (se [Bidrag Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Tagging og utgivelse

- [ ] Før du slår sammen utgivelsen PR: hver etappe av**Docker installasjonsvalidering** lyktes på hodet. Å lukke en PR avbryter kjøringene den fortsatt har i kø eller pågår
- [ ] Før taggen: `npm-publish.yml`-prøven (`dry_run=true`) er grønn for å forplikte seg til å tagge ( [detaljer](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] På utgivelseshodet til PR ble `Lint`, `Build` og `Unit Tests` jobbene ferdige som `success`. `Gate / CI` passerer også når de ble hoppet over
- [ ] Etter sammenslåingen, kjør `git fetch origin main` og sammenlign filene: `git diff --name-only <release PR head> origin/main`. Ingen utdata betyr at `main` har de samme filene som PR. Før taggen, vent på hver jobb i `main`-kjøringen, fordi noen kjører bare der, for eksempel `Ecosystem E2E` og `Electron Package Smoke`. Unntakene er `Unit Tests`, som allerede er sendt videre til PR, og jobbene som trenger dem: `Coverage`, `SonarQube`, `Gate / CI` og `CI Dashboard`. Les dem når løpeturen er over. En rød jobb stopper taggen til noen leser den. Enhver utgang betyr å vente på hele løpeturen. Uansett, npm-øvingen og Docker-installasjonene ovenfor forblir nødvendig
- [ ] Kjør `/generate-release-cc` (Claude Code ferdighet):
  - Oppretter tag `vX.Y.Z`
  - Skyver tag og gren
  - Åpner GitHub Release med endringsloggtekst
  - Fester Electron-installatører (hvis bygget)

Utgivelsesstatistikken kommer fra taggens `CHANGELOG.md`, så sjekk totalsummen før merking. Et organ utarbeidet før siste avstemming kan ha andre tellinger. Gjengi begge filene sammen** etter tagging** , og stopp hvis gjengivelsen mislykkes. Hele hovedboken kan overskride GitHub 125 000-karakters kroppsgrense, så den legges inn i vedlegget og kroppen beholder det kurerte utkastet med den merkede statistikken.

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

Det tredje argumentet er det kuraterte Markdown-utkastet: oppgraderingsnotater, høydepunkter og kreditter. Uten den har kroppen bare den merkede statistikken og en peker til vedlegget.

Bruk en ny utdatakatalog. Utkastet må inneholde én `Release by the numbers` seksjon med begge bidragsyterradene. Hvis den tilstøtende `Entries by type` etiketten er til stede, må den følges av tabellen. Gjengiveren erstatter de genererte tabellene med den merkede versjonen og beholder de omkringliggende høydepunktene; den leser aldri endringsloggen for arbeidstre eller beregner bidragsytertotaler på nytt. Inspiser den gjengitte kroppen og ressursen før du publiserer eller oppdaterer en GitHub utgivelse. Ikke publiser det tidligere utkastet.

### Utplassere

Utplasser ferdigheter bruk den lette rsync-flyten — no `npm pack`, no `npm i -g`:

- [ ] Bruk distribusjonsferdigheter som samsvarer med målet:
  - `/deploy-vps-local-cc` — lokal VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — begge
- [ ] Før du distribuerer, bekreft `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Bygg må kjøre der `node_modules` er ekte (hovedutsjekking eller `npm ci`'d worktree — NOT et symlinked worktree)
- [ ] Forekomst av utplassert røyktest:
  - Åpne `/dashboard/health` → sjekk versjon string matches release
  - Kjør en `/v1/chat/completions`-forespørsel mot en kjent leverandør
  - Bekreft at `/api/monitoring/health` returnerer `CLOSED`-kretsbrytere
  - Bekreft MCP transporter svarer (`/mcp` HTTP, `/mcp-sse` SSE)

### Etter utgivelse

- [ ] Før du åpner PR som bringer `main` tilbake til neste utgivelsesgren, kjør katalogregelen som PR vil møte. Kjør den på PR-ens egen gren (på utgivelsesgrenen skriver den ut `SKIP`), med `BASE_SHA` satt til spissen av utgivelsesgrenen: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, så igjen med `--catalog=cli`. Åpne PR klar for gjennomgang, ikke som et utkast
- [ ] Kjør `/capture-release-evidences-cc` (Claude Code ferdighet)
  - Fanger WebP screenshots/recordings av nye funksjoner
  - Legger ved release notes / blogginnlegg
- [ ] Oppdater GitHub Discussions / Discord med utgivelseskunngjøring
- [ ] Åpen milepæl for neste versjon
- [ ] Hvis kritisk: fest diskusjon eller post i `news.json` for banner i appen

### Radar offentlig utskytningsport

Radar-kunngjøringen er med vilje begått med `active: false`. Aktivering er en separat endring etter at hvert element nedenfor er bevist:

- [ ] Alle stablede Radar PRs er slått sammen og utgivelsesspissen CI er grønn
- [ ] Distribuer og bekreft at radarskjermer er synlige som standard, og at feed-synkronisering forblir inaktiv til du registrerer deg
- [ ] Røyk `GET /planos`, `/termos`, `/privacidade` og `/reembolso` på den navngitte radarverten
- [ ] Plateoperatør identity/contact/address og eiergodkjent juridisk gjennomgang i den private tjenesten
- [ ] Tren Stripe Checkout og den signerte webhook kun i testmodus
- [ ] Tren en kryptert transaksjons-e-postlevering med den godkjente sender/domain
- [ ] Bevis sikkerhetskopieringsgjenoppretting og én overvåket, budsjettbegrenset forskningskjøring
- [ ] Godkjenn BRL/PIX-retningslinjene før du godtar donasjonsbevis
- [ ] Aktiver offentlig utsjekking bare etter de foregående portene, og aktiver deretter den nye `news.json` ID
- [ ] Bekreft at hjemmebanneret bruker lokalisert kopi og en ny ID vises igjen etter at en eldre ID er avvist

## Røyktest for innebygde tjenester (v3.8.4+)

Før en versjon som inneholder endringer i innebygde tjenester, utgis, må følgende verifiseres:

### Oppstart med ny database (oppdager migreringskollisjoner — lagt til etter hurtigreparasjonen i v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — vent 10 s på oppstart
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` returnerer `"9router"` (IKKE 404, IKKE 500). Bekrefter at migreringen `071_services.sql` er kjørt, og at raden er opprettet.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` returnerer 3 rader.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` returnerer 2 rader (bekrefter at `070_webhooks_kind_metadata.sql` er kjørt).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` består — beskytter mot fremtidige kollisjoner.

### 9Router

- [ ] `POST /api/services/9router/install` returnerer 200 med `installedVersion` innen 2 min
- [ ] `POST /api/services/9router/start` returnerer 200 og `state: "running"` innen 30 s
- [ ] `GET /api/services/9router/status` rapporterer `health: "healthy"`
- [ ] `POST /v1/chat/completions` med `"model": "9router/auto/..."` returnerer 200 (ende-til-ende-ruting gjennom 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` gjengir det innebygde 9Router-grensesnittet i proxyen (ingen direkte `127.0.0.1:port`-iframe)
- [ ] `POST /api/services/9router/rotate-key` returnerer `{ keyRotated: true }`, og tjenesten starter på nytt uten problemer
- [ ] `POST /api/services/9router/stop` returnerer 200 og `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` returnerer en SSE-strøm med en `snapshot`-hendelse som inneholder nylige linjer
- [ ] Installasjon i et miljø uten `npm` i PATH returnerer 500 med en brukervennlig feilmelding (uten stakksporing)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` returnerer 200 innen 2 min
- [ ] `POST /api/services/cliproxy/start` returnerer 200 og `state: "running"` innen 30 s
- [ ] `GET /api/services/cliproxy/status` rapporterer `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` returnerer 200 og `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` returnerer en SSE-strøm

### Sikkerhetsregresjon

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` returnerer `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` returnerer `403 LOCAL_ONLY`
- [ ] Feilsvar fra `/api/services/*` inneholder ikke `err.stack` eller absolutte filbaner

## v3.8.0 + sjekker

Før du sender en versjon av v3.8.x, må du bekrefte disse tilleggselementene:

- [ ] `omniroute --tray` støvler på macOS (systray2 installert i `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` støvler på Linux (krever DISPLAY; grasiøs feil hvis ikke angitt)
- [ ] `omniroute --tray` støvler på Windows (PowerShell NotifyIcon, ingen ekstra binærfiler)
- [ ] `omniroute config tray enable` oppretter autostart oppføring; deaktiver fjerner den
- [ ] `npm install -g omniroute@<this-version>` kjører postinstallasjon uten fatal exit
- [ ] Oppdateringsbanen beholder valgfrie deps: `omniroute update --apply` og auto-updater kjører `npm install -g … --include=optional` slik at `optionalDependencies` (better-sqlite3, keytar og llmlingua SLM stakken: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) overlever en oppdatering. Ultra `modelPath` SLM nivået trenger også tinybert-modellen, automatisk lastet ned til `${DATA_DIR}/models/llmlingua` ved første gangs bruk. Postinstall (`scripts/build/colocateOptionals.mjs`) samlokaliserer deretter den valgfrie SLM-lukkingen i `dist/node_modules` slik at arbeideren løser en SINGLE `@huggingface/transformers` ^4.3.2-forekomst — den frittstående sporingen bunter bare transformatorer, ikke de dynamisk importerte tilleggsutstyrene, så uten dette ville arbeideren lastet llmlingua-2 mot rotens fail-tier og ville-åpne SLM.
- [ ] `omniroute status` fungerer uten `.env` (CLI token-bane, bare loopback)
- [ ] `curl http://localhost:20128/api/shutdown` returnerer 401 (alltid beskyttet rute)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` returnerer 401 (loopback guard)
- [ ] SQLite kjøretid løses til `bundled` ved første kjøring (buntet binær gyldig for plattform)
- [ ] SQLite kjøretid faller tilbake til `runtime` når `node_modules/better-sqlite3` slettes
- [ ] Smart MCP filter komprimerer ekte `playwright-mcp browser_snapshot` utgang (≥ 50 % reduksjon)
- [ ] Alle 10 `skills/omniroute*/SKILL.md`-filer kan hentes offentlig via rå GitHub URL
- [ ] Onboarding-veiviseren viser trinnet «How It Works» på nyoppsett
- [ ] Home dashboard nivå dekning widget viser configured/active teller

---

## 3.9.0 LTS cut (øvd på 3.8.58)

Etter v3.8.59 er neste versjon 3.9.0, og tuppen blir to langlivede grener: `stable/v3` (v3 LTS linjen, npm `latest`) og `develop` (v4, bumped til 4.0.0, npm `nightly`). branch/channel modellen, forward-porten og etikettene er i [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; planen er i [ROADMAP](../../ROADMAP.md) (fase 3). Kuttet går en gang; 3.8.58 øver det ende til ende på en gaffel, og 3.8.59 avsluttes med [GO/NO-GO sjekklisten](./LTS_GO_NO_GO.md).

### Tørrkjøring (skrivebeskyttet, trygt når som helst)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` executes nothing: it reads git and `gh` and prints the whole sequence — preconditions (source resolves, the source repository has full history — a shallow clone cannot push `stable/v3`, the receiving side rejects the pack at the first grafted parent, so cut from a full clone or `git fetch --unshallow origin` first — previous tag exists, `package.json` is the target version, a `release-freeze` issue is open, no open `Release branch not green` issue on an existing release branch — a branch that does not exist reports `?` unknown, never green — omni-queue lands the release PRs (G11: `config/merge-queue/config.json` valid, its `bases` manage the release branch, `mode` `live`, its label exists), the `release/*` ruleset still blocks deletion and force-push, and `stable/v3` and `develop` do not exist yet), the two branch steps, which dormant-workflow triggers and `if:` conditions turn true (and which stay gated by a repository variable or pinned to the canonical repository), the expected dist-tags (`latest` → 3.9.0, `next` and `nightly` empty) and the rollback. Exit `0` = `RESULT: READY`, `1` = a blocking precondition failed (`✗`), `2` = usage error. `--advisory <id,...>` downgrades a check to a warning (`!`) without hiding it.

Kjør den virkelige kuttets tørrkjøring mens 3.9.0 utgivelsesfrysen fortsatt er åpen — grenene lages etter taggen og før fase 12c løfter frysen.

### 3.8.58 øving (kun gaffel)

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

Development bump commit er bygget med git plumbing (ingen arbeidstre berøres) og bumper de samme fem filene som en cycle-open commit: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` og `docs/openapi.yaml`. `[4.0.0]` CHANGELOG seksjonen og dens i18n-speil åpnes på `develop` etterpå, før dens første PR. Skriptet endrer aldri npm dist-tags — repeterer de på en scratch-pakke.

### PR forhåndsvisningsartefakt (bygg én gang, promoter de samme bytene)

`.github/workflows/preview-artifact.yml` bygger en produksjons-tarball fra et PR hode og validerer den nøyaktige konstruksjonen (#8084-slice (a)). Bare PRs i samme arkiv; ingenting er publisert.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Kjøringen gjør `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, pakker tarballen, kjører `npm run check:pack-boot` (falske hemmeligheter, flyktige data dir), pakker om og mislykkes med mindre sammendraget er identisk, og registrerer deretter `artifact-identity.json` (head SHA, base SHA, lockfile- ABI, platform, buildi arch, — `scripts/release/artifact-identity.mjs`) attesterer tarballen i en egen jobb. Å fremme en forhåndsvisning betyr å installere den tarballen: aldri gjenoppbygg fra kilden.

### Kuttet (3.9.0, etter GO)

1. GO registrert i [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` skriver `RESULT: READY`.
3. Lag grenene på `origin` for hånd med kommandoene dry-run prints — scriptet nekter å presse til `origin`. For å gjenbruke en gjennomgått utviklingsforpliktelse, kjør `--execute` prøven på 3.9.0-spissen mot gaffelen din først; den skriver ut både SHAs, og de samme commitene kan skyves:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Beskytt `stable/v3` og `develop` (regelsett + merge queue) før den første PR lander.
5. De sovende arbeidsflytene slås på etter greneksistens: `forward-port.yml` (push til `stable/v3`), `validate-stable-pr.yml` (PRs til `stable/v3`) og `nightly-v4-build.yml` (bygger `develop`). Før start, sett `secrets.FORWARD_PORT_TOKEN`-depothemmeligheten (slik at CI kjører på forward-port PRs); nattlig publisering forblir av til eieren setter depotvariabelen `vars.NIGHTLY_PUBLISH` til `true` og npm Trusted Publishing aksepterer `nightly-v4-build.yml`. Kanaloppløsningen er `scripts/release/dist-tag.mjs`, den samme resolveren `npm-publish.yml` bruker.
6. Bekreft kanalene: `npm view omniroute dist-tags --json` viser `latest` = 3.9.0 og ingen `next` / `nightly` før v4 publiseres.
7. Tilbakerull om nødvendig: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` og `npm dist-tag add omniroute@3.8.59 latest`.

---

## Tilbakerulling

Hvis utgivelsen har et kritisk problem:

1. `gh release edit vX.Y.Z --prerelease` (markerer den som ikke nyeste)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (bare hvis den ennå ikke er tatt i bruk av brukere)
3. Eller: hurtigretting på `release/vX.Y.0` → feilrettingsutgivelse `vX.Y.(Z+1)`
4. Kommuniser umiddelbart i GitHub Discussions og Discord

## Ufravikelige regler

- Aldri commit direkte til `main`
- Aldri bruk `git push --force` til `main`- eller `release/*`-grener
- Aldri hopp over Husky-hooks (`--no-verify`)
- Aldri commit hemmeligheter, påloggingsopplysninger eller `.env`-filer
- Kodedekningen må holde seg på ≥60/60/60/60 (setninger/linjer/funksjoner/grener)
- Inkluder eller oppdater alltid tester når du endrer produksjonskode i `src/`, `open-sse/`, `electron/` eller `bin/`

## Automatisk synkroniseringskontroll

Kjør synkroniseringskontrollen for dokumentasjon lokalt før du åpner en PR:

```bash
npm run check:docs-sync
```

CI kjører også denne kontrollen i `.github/workflows/ci.yml` (lint-jobben).
