# Release Checklist (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Pojednostavljeni tok izdanja koji koristi Claude Code vještine za automatizaciju.
>
> **Neka queue/branch ostane zelena između izdanja:** vidi [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` porodica + `npm run check:release-green` + `/babysit` + noću). Pokretanje ovog periodično — i posebno** prije** ova kontrolna lista — čini izdanje PR zeleno.

## Ukratko

```bash
# 1. Povećajte verziju + generišite CHANGELOG (vještina)
/version-bump-cc patch    # ili minor/major

# 2. Lokalno pokrenite provjeru kvaliteta
npm run check              # lintanje + testovi
npm run test:coverage      # potpuna provjera pokrivenosti (60/60/60/60)

# 3. Izgradite i obavite osnovnu provjeru
npm run build
npm run test:e2e           # opcionalno, ali preporučeno

# 4. Generišite izdanje (vještina)
/generate-release-cc

# 5. Izvršite implementaciju (vještina)
/deploy-vps-both-cc        # ili akamai-cc / local-cc

# 6. Prikupite dokaze o izdanju (vještina)
/capture-release-evidences-cc
```

## npm Trusted Publishing (zadano od v3.8.51) — postavljeno na zahtjev, direktno kao rezervni

`npm-publish.yml` objavljuje putem** npm Trusted Publishing (OIDC)** podrazumevano: `stage-npm` posao (hostovan na github-u) razmenjuje GitHub-ov id-token za kratkotrajne npm akreditive za to pokretanje — nema dugotrajnog npm tokena u tajnama spremišta, nema 2FA prompt, priloženo poreklo. To je zaobilaženje npm sankcija sada kada se tokeni koji preskaču 2FA povlače; vraća potpuno automatski tok koji je projekat imao do v3.8.48 uz zadržavanje WS1.3 garancije (procureli token ne može objaviti sam — nema tokena).

**Jednokratno podešavanje (vlasnik):** npmjs.com → paket `omniroute` → Postavke → _Trusted Publisher_ → GitHub: vlasnik `diegosouzapw`, repo `OmniRoute`, radni tok `npm-publish.yml` (okruženje: nema). Dok to ne postoji, automatski korak ne uspijeva sa `ENEEDAUTH`: ponovno slanje sa `publish_mode=staged` (ispod) ili `direct`.

**Obavezno prije svake oznake:** pošalji `npm-publish.yml` sa `dry_run=true` na konačnom urezivanju. Izrađuje, pakuje, pokreće i instalira tarball na način na koji to radi objavljivanje, bez objavljivanja; sažetak pokretanja bilježi SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Zeleno** znači `publish` i svaka `validate-npm-install` noga je uspjela i izdavački poslovi su preskočeni.
- **Crveni** znači bez oznake: popravite granu za oslobađanje i uvježbajte novu glavu.
- Probajte ponovo kada se isporučena datoteka promijenila od probe ili kada je stara više od 24 sata: `npm install` rješava raspon ovisnosti na dan kada se pokrene.
- Oznaka ide na urezivanje `main`. Pokreni `git fetch origin main`. Ako `git diff --name-only <rehearsed commit> origin/main` navodi datoteku koja se šalje, uvježbajte i `main` (`--ref main`).

### Etapno izdavanje (na zahtjev — `publish_mode=staged`)

Radni tok npm-publish više se ne objavljuje direktno: pokreće upakovani tarball (`check:pack-boot`), a zatim pokreće `npm stage publish` — tačni bajtovi su parkirani u registru,** nije moguće instalirati** dok vlasnik ne odobri. Ljudska 2FA kapija se preselila na AFTER dokaz, a ne prije njega.

**Tok vlasnika nakon što tok posla postane zelen:**

1. `npm stage list omniroute` — pronađite ID faze (takođe odštampan u sažetku toka posla).
2. Provjerite etablirane bajtove (preporučeno): `npm stage download <id>`, zatim instalirajte preuzeti tarball u privremeni prefiks i pokrenite ga (`npm run check:pack-boot` automatizira isti paket → install → presuda pokretanja u CI).
3. `npm stage approve <id>` — 2FA prompt IS za objavljivanje. `npm stage reject <id>` odbacuje.
4. Mreža nakon objavljivanja: verifikator nakon objavljivanja (WS1.4 plana v3.8.49) instalira objavljenu verziju iz javnog registra u čist kontejner i pokreće je.

**Hitna pomoć:** `workflow_dispatch` sa `publish_mode=direct` vraća naslijeđeni trenutni `npm publish` (koristite samo ako se sama inscenacija ne ponaša loše; zapišite zašto).

**Jednokratno kaljenje (vlasnik, npmjs.com):** konfigurirajte Pouzdanog izdavača za `omniroute` u načinu rada samo na pozornici tako da procureli dugovječni token ne može `npm publish` direktno s bilo kojeg mjesta gdje — CI može samo postaviti; samo vlasnička 2FA izdanja.

**Knjiga slomljenih artefakata (nepromijenjena):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` kao podrazumevani refleks (minuti, reverzibilni); `npm unpublish` samo unutar 72h/no-dependents prozora i nikada kao prvi potez. Docker: nikad ne prepisivati oznaku verzije — rollback je ponovno usmjeravanje `latest` na posljednji dobar sažetak.

**Docker Hub `latest` (potrebno pri svakom stabilnom SemVer objavljivanju):** `docker-publish` radni tok mora označiti** oboje** `X.Y.Z` i, kada se `should-promote-latest.sh` slaže ovo je najviša stabilna SemVer, `:latest` sa** isti digest** . Nakon posla: Hub `latest` digest jednak je novom SemVer digest i `last_updated` premješten. Ne ostavljajte `:latest` na starijoj verziji dok bilješke o izdanju govore o popravkama koje postoje samo na git-u. Sastavljanje brzih početaka koristite `:latest`; GitOps bi trebao nastaviti zakačiti `X.Y.Z`. Pogledajte [kanale izdanja Docker](../guides/DOCKER_GUIDE.md#release-channels) i #10317.

**Organizacijsko spremište Docker Hub (`cheaperinference/omniroute`):** Docker Hub ne može premještati spremište između prostora imena, tako da `diegosouzapw/omniroute` čuva svoju povijest povlačenja i svako izdanje, a `mirror-org-dockerhub` posao `docker-publish` kopira svaku objavljenu verziju (i `:latest` kada se promovira) iz `ghcr.io/cheaper-inference/omniroute` u spremište organizacije. Potrebne su `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` tajne; bez njih posao ostaje zelen sa upozorenjem "Docker Hub org ogledalo preskočeno" i drugi registri se objavljuju normalno. Da biste kasnije tamo objavili objavljenu verziju, pokrenite** Radnje → Preslikavanje Docker slike u Docker Hub org → Pokreni radni tok** sa `version=X.Y.Z` (i `promote_latest` za najvišu stabilnu verziju): kopira postojeće slike, bez rekonstrukcije. Pregled Docker Hub-a tog spremišta se postavlja ručno: API koji ga uređuje odbija tokene za pristup organizaciji. Zalijepite sadržaj `deploy/dockerhub/README.md`, iste datoteke koju tok posla za objavljivanje šalje `diegosouzapw/omniroute`.

Isti tok rada također kopira svako izdanje u naslijeđeni GHCR paket `ghcr.io/diegosouzapw/omniroute` do 30.06.2027, tako da se instalacije koje su još uvijek zakačene za njega nastavljaju ažurirati; njegov indeks nosi opis "premješteno u `ghcr.io/cheaper-inference/omniroute`". Potrebna mu je tajna `GHCR_LEGACY_TOKEN` (klasični lični token za pristup `diegosouzapw` sa `write:packages`); bez toga taj posao preskače sa upozorenjem "Legacy GHCR mirror preskočen".

### Slika kandidata za zamrznuto izdanje

`docker-publish` preskače pushove na granu za oslobađanje kada prestane biti zadana grana. Prije označavanja, pokrenite ručno**Docker slika kandidata** sa `ref` postavljenim na zamrznutu granu izdanja ili potpuno urezivanje SHA. Tok posla izgrađuje sliku, dimne testove za prijavu i pristupne ključeve, i prema zadanim postavkama čuva sliku kao 3-dnevni artefakt bez objavljivanja.

### DigitalOcean Marketplace image

Jednom kada tok posla dostigne zadanu granu, [radni tok slike DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) može uspješno slijediti** Objavite na Docker Hub** trčanje za stabilnu oznaku. Varijabla spremišta `DO_MARKETPLACE_AUTO` podrazumevano je na ručno otpremanje samo kada nije postavljena ili `off`. Koristite `build` za snimak i HTTPS smoke test ili `submit` da također pošaljete testirani snimak na pregled. Automatsko pokretanje preskoči verzije s postojećim snimkom.

Ručno otpremite s verzijom izdanja za ponovnu izgradnju. Podrazumevana `submit=false` gradi i dimne testove; `submit=true` takođe podnosi. Oba okidača zahtijevaju podudaranje sažetaka za oznaku izdanja i `cheaperinference/omniroute:latest`. Pogledajte [komplet slika](../../deploy/digitalocean/README.md) za vjerodajnice i verifikaciju liste.

## Ubrzana traka za hitne ispravke (oznaka `hotfix`)

PR označen s `hotfix` preskače opsežnu CI matricu (E2E s 9 dijelova, prag pokrivenosti,
quality-gate, quality-extended) i zadržava brze provjere s visokim signalom: izgradnju,
dijelove jediničnih testova, integracijske testove, vitest, lint/provjeru tipova, docs-sync, `check:pack-artifact`
i provjeru pokretanja tarball paketa (`check:pack-boot`). Cilj: uspješan rezultat za ≤15 min umjesto ~33 min.

**Pravila za pristup — sva četiri uslova su obavezna (po uzoru na hitne trake projekata Chromium/VS Code/Node):**

1. **Ozbiljnost**: produkcija ne radi — objavljeni artefakt se ruši pri pokretanju /
   sigurnosna ispravka / pogođen je svaki korisnik izdanja. „Važno” ne znači „ne radi”.
2. **Ovlaštenje**: samo vlasnik repozitorija primjenjuje oznaku `hotfix`. Oznaka JESTE
   odobrenje — nikada je nemojte samostalno primjenjivati na PR kampanje.
3. **Dokazi**: tijelo PR-a sadrži poveznicu na prethodno potpuno uspješno opsežno izvršavanje (skup testova koji bi
   preskočeni poslovi ponovo validirali), kao i vlastiti test ispravke koji prvo ne prolazi, a zatim prolazi.
4. **Opseg**: isključivo cherry-pick — minimalna ispravka, bez refaktorizacije i bez usputnih izmjena.

Preskočena površina pokrivenosti/praga ponovo se validira pri sljedećem potpunom izvršavanju na
grani izdanja (kontinuirano uspješno stanje izdanja) — traka preskače ČEKANJE, nikada validaciju.
Izmjene koje obuhvataju samo testove (sve datoteke unutar `tests/`, nijedna unutar `tests/e2e/`) automatski preskaču E2E
matricu, bez ikakve oznake.

## Detaljna kontrolna lista

### Prethodno izdanje

- [ ] Svi PRs ciljani na ovo izdanje su spojeni u `release/vX.Y.0`
- [ ] Sve otvorene Linear/issue stavke za ovu verziju su zatvorene ili prebačene na sljedeću prekretnicu
- [ ] CI zelena na `release/vX.Y.0` grani
- [ ] Nema `TODO(release)` markera u kodu: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` osnovna slika ažurirana (trenutno `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Verzija & Dnevnik promjena

- [ ] Trči `/version-bump-cc <patch|minor|major>` (Claude Code vještina)
  - Izbočine `package.json`, `electron/package.json`
  - Regenerira `CHANGELOG.md` iz git urezivanja od posljednje oznake
  - Ažurira README.md značke
- [ ] Ručno pregledajte CHANGELOG.md i očistite poruke urezivanja ako je potrebno
- [ ] Osigurajte da je najnoviji odjeljak semver u `CHANGELOG.md` jednak `package.json` verziji
- [ ] Zadržite `## [Unreleased]` kao prvu sekciju dnevnika promjena za predstojeći rad
- [ ] Ažuriranje `docs/openapi.yaml` → `info.version` mora biti jednako `package.json` verziji

### Kvalitet koda

- [ ] `npm run lint` — 0 grešaka (upozorenja već postoje)
- [ ] `npm run typecheck:core` — clean
- [ ] `npm run typecheck:noimplicit:core` — čisto (strogo)
- [ ] `npm run check:cycles:ratchet` — unutar zamrznutog `metrics.cycles` stropa (goli `check:cycles` izlazi 1 na bilo kojem ciklusu, #15281)
- [ ] `npm run check:any-budget:t11` — u okviru budžeta
- [ ] `npm run check:route-validation:t06` — clean
- [ ] `npm run check:node-runtime` — podržani runtime floor met (`>=22.22.2 <23`, `>=24.0.0 <27`, po `SUPPORTED_NODE_RANGE` u `src/shared/utils/nodeRuntimeSupport.ts`; usklađeno sa `package.json` `engines`)

### Testiranje

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — kapija 60/60/60/60 zadovoljan (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (ako se promijeni, dodirnite DB / rukovaoce)
- [ ] `npm run test:combo:matrix` — pass (matrica kombinirane strategije: deterministički dokazuje odluke o odabiru svih 22 javne strategije usmjeravanja; pokreće se kada se dodirne kombinirano rutiranje, rezolucija strategije ili rezervna logika)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (zatvoreni pravi uzvodni dim; izvori DB snimak samo za čitanje iz VPS `root@192.168.0.15`; pogađa stvarne provajdere, košta kredite; nikad ne radi u CI; čisto preskače bez kapije)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live dim: 7 HTTP scenarija protiv živog `.15` servera preko običnog čvora ESM; zahtijeva `ssh root@192.168.0.15`; creates/deletes samo `__live_test__*` kombinacije; pogađa prave provajdere; nikad ne radi u CI)
- [ ] `npm run test:e2e` — pass (UI promjene)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A promjene)
- [ ] `npm run test:ecosystem` — pass

### Udice (provjerene Huskyjem)

Husky kuke žive u `.husky/` i automatski se pokreću na git operacijama.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** brze determinističke kapije — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktivirano 13.06.2026). Namjerno isključuje `test:unit` (sporo; pokriveno CI `test-unit` poslom).
  - Ručno pokrenite `npm run test:unit` prije guranja grana za otpuštanje.

Ako kuka ne uspije: riješite osnovni problem, nemojte zaobići sa `--no-verify`.

### Konvencionalne obaveze

Sva urezivanja vezana za izdanje moraju slijediti `type(scope): subject` format.

**Važeće vrste:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Važeći opseg:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`

Prelomne promjene: dodajte `BREAKING CHANGE:` podnožje ili `!` nakon opsega (npr. `feat(api)!: drop /v0`).

### Dokumentacija

- [ ] `npm run check:docs-sync` prolazi (automatsko pokretanje pre-urezivanja)
- [ ] `npm run check:docs-all` prolazi. Njegov savjetodavni `check:deprecated-versions` označava verzije eksplicitno pripisane OmniRoute (3.6.x i ranije) i zanemaruje datume.
- [ ] `npm run check:env-doc-sync` izlazi 0 — kod ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env ugovor je netaknut
- [ ] `npm run check:doc-links` izlazi 0 — nema prekinutih internih referenci smanjenja nakon restrukturiranja
- [ ] `docs/architecture/ARCHITECTURE.md` recenzirana za storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` pregledan za env var i operativni drift
- [ ] Ako je `.env.example` promijenjen: `docs/reference/ENVIRONMENT.md` ažuriran
- [ ] Ako nova karakteristika ima UI: `docs/guides/USER_GUIDE.md` to spominje
- [ ] Ako nova funkcija ima API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` ažuriran
- [ ] Ako je nova karakteristika modul: postoji namjenski `docs/<MODULE>.md`
- [ ] Ako se promijeni promjena: `docs/guides/TROUBLESHOOTING.md` ima bilješku o migraciji

### i18n

- [ ] `npm run i18n:check` izlazi iz 0 — stanja prijevoda (`.i18n-state.json`) u sinkronizaciji s izvornim dokumentima (nema promijenjenih izvora u strogom načinu rada; upozorenje o načinu rada je prihvatljivo za doradu dokumenata u posljednjem trenutku, ali treba biti 0 prije označavanja)
- [ ] `npm run i18n:check-ui-coverage` izlazi iz 0 — svake UI lokalizacije na ili iznad poda pokrivenosti od 80%.
- [ ] `npm run i18n:sync-ui:dry` prijavljuje 0 nedostajućih ključeva u svih 66 ciljnih lokala (svaki lokalitet osim `en` izvora)
- [ ] Ako su izvorni engleski dokumenti promijenjeni, pokrenite `npm run i18n:run` (zahtijeva `OMNIROUTE_TRANSLATION_API_KEY` u `.env`) prije označavanja
- [ ] Prevodni doprinosi se mogu odgoditi na sljedeće izdanje ako su manji (zapis u CHANGELOG)

### Migracije baze podataka

- [ ] Ako `src/lib/db/migrations/` ima nove fajlove:
  - [ ] Svaka migracija je idempotentna (`CREATE TABLE IF NOT EXISTS`, itd.)
  - [ ] Migracije umotane u transakcije
  - [ ] Pravilno numerisano (bez praznina u nizu)
- [ ] Testirajte na novoj instalaciji: izbrišite `~/.omniroute/omniroute.db` i pokrenite `npm run dev`
- [ ] Testirajte postojeću instalaciju: backup DB, pokrenite migraciju, provjerite shemu
- [ ] WAL fajlovi (`-wal`, `-shm`) ispravno obrađeni ako migracija prepisuje tablice

### Katalog dobavljača (potvrđen Zod)

- [ ] `src/shared/constants/providers.ts` Zod shema je važeća u vrijeme učitavanja
  - [ ] Svi provajderi imaju obavezna polja (`id`, `label`, `kind`, itd.)
  - [ ] `freeNote` za nove besplatne provajdere
  - [ ] OAuth provajderi imaju `oauthConfig` registrovan u `src/lib/oauth/constants/oauth.ts`
- [ ] Ako je dodan novi provajder: odgovarajući izvršilac u `open-sse/executors/`
- [ ] Ako format nije OpenAI: prevodilac u `open-sse/translator/`
- [ ] Modeli registrovani u `open-sse/config/providerRegistry.ts`
- [ ] Jedinični testovi u `tests/unit/` pokrivanju provajdera klasifikacije i rutiranja

### Desktop (Electron)

Ako se `electron/` promijenio:

- [ ] `npm run electron:smoke:packaged` prolazi
- [ ] Izgradnje su testirane za barem jednu od `:win`, `:mac`, `:linux`
- [ ] Certifikati za potpisivanje koda nisu istekli (ako su potpisani)
- [ ] `electron/package.json` verzija odgovara root `package.json`
- [ ] Pokazivač kanala za automatsko ažuriranje je ažuriran ako se pusti na `stable`

### Build Layout

Repozitorijum koristi tri različita izlazna direktorija — ih nikada ne miješa:

| Imenik    | Svrha                                                                         | Pratili?        |
| --------- | ----------------------------------------------------------------------------- | --------------- |
| `src/`    | Izvor aplikacije (TypeScript / TSX)                                           | Da              |
| `.build/` | Izgradite međuprodukte — `next build` output (`distDir`)                      | Ne (ignorirano) |
| `dist/`   | npm paket — koji se može isporučiti sastavljen od strane `assembleStandalone` | Ne (ignorirano) |

> **Napomena operatera:** udaljeni VPS direktorij slika ostaje `/usr/lib/node_modules/omniroute/app/`. Samo** in-repo** build output premješten (`app/` → `dist/`). Vještine postavljanja rsync `dist/` sadržaja u udaljeni `app/` dir — nisu potrebne promjene VPS putanje.

**Jednostruki tok:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Pokrenite NOT `npm run build` nakon čega slijedi poseban `npm run build:cli` za implementaciju — koristite `npm run build:release` koji vrši čistu ponovnu izgradnju + sentinela u jednoj naredbi.

### Validacija artefakata

- [ ] `npm run build:release` uspijeva i `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — bez `app.__qa_backup`, `scripts/scratch`, `package-lock.json` ili drugih lokalnih ostataka
- [ ] `dist/server.js` postoji nakon izgradnje
- [ ] Opcionalno lokalno upakovano vrijeme izvođenja dim: `npm run dev:candidate -- validate` nakon `npm run dev:candidate -- build` pokreće upakovani tarball na izolovanom `DATA_DIR` i provjerava `/api/health` + `/v1/models` (pogledajte [Zlatni put doprinosa](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Označavanje i objavljivanje

- [ ] Prije spajanja izdanje PR: svaka noga**Docker validacija instalacije** uspio na svome. Zatvaranje PR poništava izvođenje koje još uvijek ima na čekanju ili je u toku
- [ ] Prije oznake: `npm-publish.yml` proba (`dry_run=true`) je zelena za urezivanje na tag ( [detalji](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Na glavi izdanja PR, `Lint`, `Build` i `Unit Tests` poslovi su završili kao `success`. `Gate / CI` također prolazi kada su preskočeni
- [ ] Nakon spajanja, pokrenite `git fetch origin main` i uporedite datoteke: `git diff --name-only <release PR head> origin/main`. Nema izlaza znači da `main` ima iste datoteke kao PR. Prije oznake pričekajte svaki posao `main` pokretanja, jer se neki pokreću samo tamo, kao što su `Ecosystem E2E` i `Electron Package Smoke`. Izuzetak su `Unit Tests`, koji je već prošao na PR, i poslovi koji ih trebaju: `Coverage`, `SonarQube`, `Gate / CI` i `CI Dashboard`. Pročitajte ih kada se trka završi. Crveni zadatak zaustavlja oznaku dok je neko ne pročita. Svaki izlaz znači čekanje na cijeli rad. U svakom slučaju, npm proba i Docker instalacije iznad ostaju potrebne
- [ ] Pokreni `/generate-release-cc` (Claude Code vještina):
  - Kreira oznaku `vX.Y.Z`
  - Gura oznaku i grana
  - Otvara GitHub izdanje sa tijelom dnevnika promjena
  - Priključuje Electron instalatere (ako je izgrađen)

Statistika izdanja dolazi od `CHANGELOG.md` oznake, stoga provjerite njene ukupne vrijednosti prije označavanja. Tijelo sastavljeno prije posljednjeg pomirenja može imati i druge tačke. Renderirajte oba fajla zajedno** nakon označavanja** , i zaustaviti se ako renderiranje ne uspije. Puna knjiga može premašiti GitHub-ovu granicu od 125.000 znakova, tako da ide u prilogu, a tijelo čuva odabrani nacrt sa označenom statistikom.

- [ ] Ili ručno:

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

Treći argument je odabrani Markdown nacrt: bilješke o nadogradnji, istaknuti detalji i krediti. Bez toga, tijelo ima samo označenu statistiku i pokazivač na prilog.

Koristite novi izlazni direktorij. Nacrt mora uključivati jedan `Release by the numbers` odjeljak sa oba reda doprinosa. Ako je prisutna njegova susjedna `Entries by type` oznaka, mora biti praćena svojom tablicom. Renderer zamenjuje generisane tabele sa označenom verzijom i zadržava okolne naglaske; nikada ne čita dnevnik promjena radnog stabla niti ponovo izračunava ukupne iznose doprinosa. Pregledajte prikazano tijelo i sredstvo prije objavljivanja ili ažuriranja GitHub izdanja. Nemojte objavljivati raniji nacrt.

### Deploy

Vještine implementacije koriste lagani rsync tok — no `npm pack`, no `npm i -g`:

- [ ] Koristite vještinu raspoređivanja koja odgovara cilju:
  - `/deploy-vps-local-cc` — lokalni VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — oboje
- [ ] Prije postavljanja, potvrdite `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Izgradnja se mora izvoditi tamo gdje je `node_modules` stvaran (glavni checkout ili `npm ci`'d worktree — NOT simbolično radno stablo)
- [ ] Instanca za testiranje dima:
  - Otvorite `/dashboard/health` → za provjeru verzije odgovara izdanju
  - Pokrenite `/v1/chat/completions` zahtjev protiv poznatog provajdera
  - Provjerite `/api/monitoring/health` vraća `CLOSED` prekidače
  - Potvrdite odgovor MCP transporta (`/mcp` HTTP, `/mcp-sse` SSE)

### Nakon puštanja na slobodu

- [ ] Prije otvaranja PR koji vraća `main` u sljedeću granu izdanja, pokrenite kataloško pravilo s kojim će se PR suočiti. Pokrenite ga na PR-ovoj vlastitoj grani (na grani izdanja ispisuje `SKIP`), sa `BASE_SHA` postavljenim na vrh grane za izdavanje: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, zatim opet sa `--catalog=cli`. Otvorite PR spreman za pregled, a ne kao nacrt
- [ ] Trči `/capture-release-evidences-cc` (Claude Code vještina)
  - Snima WebP screenshots/recordings novih funkcija
  - U prilogu bilješke o izdanju / post na blogu
- [ ] Ažurirajte GitHub Discussions / Discord s najavom izdanja
- [ ] Otvorite prekretnicu za sljedeću verziju
- [ ] Ako je kritično: zakačite diskusiju ili objavite u `news.json` za baner u aplikaciji

### Radarska kapija za javno lansiranje

Radarska objava je namjerno izvršena sa `active: false`. Aktivacija je posebna promjena nakon što se dokaže svaka stavka ispod:

- [ ] Svi naslagani Radar PRs su spojeni i vrh za otpuštanje CI je zelen
- [ ] Postavite i potvrdite da su radarski ekrani vidljivi prema zadanim postavkama i da sinhronizacija feedova ostaje neaktivna dok se ne uključi
- [ ] Smoke `GET /planos`, `/termos`, `/privacidade` i `/reembolso` na imenovanom Radar hostu
- [ ] Operator evidencije identity/contact/address i pravni pregled odobren od vlasnika u privatnom servisu
- [ ] Exercise Stripe Checkout i potpisani webhook samo u test modu
- [ ] Vježbajte jednu šifrovanu isporuku transakcijske e-pošte s odobrenim sender/domain
- [ ] Dokažite vraćanje sigurnosne kopije i jedno nadgledano istraživanje s ograničenim budžetom
- [ ] Odobrite BRL/PIX politiku pregleda prije prihvatanja dokaza o donaciji
- [ ] Omogućite javnu odjavu samo nakon prethodnih kapija, a zatim aktivirajte novi `news.json` ID
- [ ] Provjerite da banner Home koristi lokaliziranu kopiju i da se novi ID ponovo pojavljuje nakon što se stariji ID odbaci

## Brza provjera ugrađenih servisa (v3.8.4+)

Prije objavljivanja bilo kojeg izdanja koje uključuje izmjene ugrađenih servisa, provjerite:

### Pokretanje sa svježom bazom podataka (otkriva kolizije migracija — dodano nakon hitne ispravke v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — pričekajte 10 s da se pokrene
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` vraća `"9router"` (NIJE 404, NIJE 500). Potvrđuje da je migracija `071_services.sql` primijenjena i da je red inicijalno dodan.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` vraća 3 reda.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` vraća 2 reda (potvrđuje da je `070_webhooks_kind_metadata.sql` primijenjen).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` prolazi — štiti od budućih kolizija.

### 9Router

- [ ] `POST /api/services/9router/install` vraća 200 sa `installedVersion` za manje od 2 min
- [ ] `POST /api/services/9router/start` vraća 200 i `state: "running"` za manje od 30 s
- [ ] `GET /api/services/9router/status` prijavljuje `health: "healthy"`
- [ ] `POST /v1/chat/completions` sa `"model": "9router/auto/..."` vraća 200 (usmjeravanje od početka do kraja kroz 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` prikazuje izvorni 9Router UI unutar proxyja (bez direktnog `127.0.0.1:port` iframea)
- [ ] `POST /api/services/9router/rotate-key` vraća `{ keyRotated: true }` i servis se ponovo pokreće bez grešaka
- [ ] `POST /api/services/9router/stop` vraća 200 i `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` vraća SSE tok sa `snapshot` događajem koji sadrži nedavne redove
- [ ] Instalacija u okruženju bez `npm` u PATH-u vraća 500 s jasnom porukom o grešci (bez praćenja steka)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` vraća 200 za manje od 2 min
- [ ] `POST /api/services/cliproxy/start` vraća 200 i `state: "running"` za manje od 30 s
- [ ] `GET /api/services/cliproxy/status` prijavljuje `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` vraća 200 i `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` vraća SSE tok

### Sigurnosna regresija

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` vraća `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` vraća `403 LOCAL_ONLY`
- [ ] Odgovori o greškama iz `/api/services/*` ne sadrže `err.stack` niti apsolutne putanje datoteka

## v3.8.0 + provjere

Prije isporuke bilo kojeg izdanja v3.8.x, provjerite ove dodatne stavke:

- [ ] `omniroute --tray` boots na macOS (systray2 instaliran u `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` se pokreće na Linux (zahtijeva DISPLAY; graciozna greška ako nije postavljena)
- [ ] `omniroute --tray` boots na Windows (PowerShell NotifyIcon, bez dodatnih binarnih datoteka)
- [ ] `omniroute config tray enable` kreira unos za automatsko pokretanje; disable ga uklanja
- [ ] `npm install -g omniroute@<this-version>` pokreće postinstall bez fatalnog izlaza
- [ ] Putanja ažuriranja zadržava opcione deps: `omniroute update --apply` i automatski ažuriranje pokreću `npm install -g … --include=optional` tako da `optionalDependencies` (better-sqlite3, keytar i llmlingua SLM stack: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) preživi ažuriranje. Ultra `modelPath` SLM nivo takođe treba tinybert model, koji se automatski preuzima na `${DATA_DIR}/models/llmlingua` prilikom prve upotrebe. Postinstall (`scripts/build/colocateOptionals.mjs`) zatim ko-locira SLM opciono zatvaranje u `dist/node_modules` tako da radnik rješava SINGLE `@huggingface/transformers` ^4.3.2 instancu — samostalni trag povezuje samo transformatore, ne i dinamički uvezene opcione, tako da bi bez toga radnik učitao llmlingua-2 i SLM ti neuspjeli transformatore.
- [ ] `omniroute status` radi bez `.env` (puta CLI tokena, samo povratna petlja)
- [ ] `curl http://localhost:20128/api/shutdown` vraća 401 (uvijek zaštićena ruta)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` vraća 401 (štitnik petlje)
- [ ] SQLite runtime se rješava u `bundled` pri prvom pokretanju (u paketu binarno vrijedi za platformu)
- [ ] SQLite runtime se vraća na `runtime` kada se `node_modules/better-sqlite3` izbriše
- [ ] Pametni MCP filter komprimira stvarni `playwright-mcp browser_snapshot` izlaz (≥ smanjenje od 50%)
- [ ] Svih 10 `skills/omniroute*/SKILL.md` fajlova je javno dostupno putem sirovog GitHub URL
- [ ] Čarobnjak za onboarding pokazuje korak obilaska nivoa "Kako radi" na novom podešavanju
- [ ] Vidžet pokrivenosti početne kontrolne table pokazuje configured/active counts

---

## 3.9.0 LTS cut (uvježbano u 3.8.58)

Nakon v3.8.59 sljedeća verzija je 3.9.0, a njen vrh postaje dvije dugovječne grane: `stable/v3` (linija v3 LTS, npm `latest`) i `develop` (v4, nabačena na 4.0.0, npm `nightly`). branch/channel model, naprijed-port i oznake su u [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; plan je u [ROADMAP](../../ROADMAP.md) (faza 3). Rez se izvodi jednom; 3.8.58 se uvježbava od kraja do kraja na račvanju, a 3.8.59 se zatvara sa [GO/NO-GO kontrolnom listom](./LTS_GO_NO_GO.md).

### Rad na suho (samo za čitanje, siguran u bilo koje vrijeme)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` ne izvršava ništa: čita git i `gh` i ispisuje cijeli niz — preduslova (izvor rješava, izvorno spremište ima punu historiju — plitki klon ne može gurati `stable/v3`, strana koja prima paket odbija paket na prvom cijepljenom roditelju, tako da se izrezuje iz punog klona ili `git fetch --unshallow origin` postoji prva ciljna verzija —, `package.json` `release-freeze` prethodna verzija otvoren, nema otvorenog problema `Release branch not green` na postojećoj grani izdanja — grana koja ne postoji prijavljuje `?` nepoznato, nikad zeleno — omni-red postavlja izdanje PRs (G11: `config/merge-queue/config.json` valjan, njegov `bases` upravlja granom izdanja, `mode` `live`, njegova oznaka postoji), `release/*` pravila još uvijek blokira brisanje i `stable/v3` još ne postoji grana, i `develop` još ne postoji. koji okidači toka rada u mirovanju i `if:` uslovi postaju istiniti (i koji ostaju zatvoreni promenljivom spremišta ili zakačeni za kanonsko spremište), očekivane dist-tagove (`latest` → 3.9.0, `next` i `nightly` prazni) i vraćanje unazad. Izađi `0` = `RESULT: READY`, `1` = neuspješan preduslov za blokiranje (`✗`), greška upotrebe `2` =. `--advisory <id,...>` snižava ček na upozorenje (`!`) bez skrivanja.

Pokrenite suhi rad stvarnog rezanja dok je zamrzavanje izdanja 3.9.0 još otvoreno — se grane stvaraju nakon oznake i prije nego što faza 12c ukloni zamrzavanje.

### 3.8.58 proba (samo viljuške)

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

Urezivanje bump-a za razvoj je izgrađeno pomoću git-a (nijedno radno stablo se ne dira) i izbacuje istih pet fajlova kao urezivanje sa otvorenim ciklusom: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` i `docs/openapi.yaml`. `[4.0.0]` CHANGELOG odjeljak i njegova i18n ogledala se otvaraju na `develop` nakon toga, prije njegovog prvog PR. Skripta nikada ne mijenja npm dist-tagove — uvježbava one na scratch paketu.

### PR preview artefakt (napravi jednom, promovira iste bajtove)

`.github/workflows/preview-artifact.yml` gradi jedan produkcijski tarball iz PR glave i potvrđuje tu tačnu konstrukciju (#8084 slice (a)). Samo PRs spremišta; ništa nije objavljeno.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Pokretanje radi `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, pakuje tarball, pokreće `npm run check:pack-boot` (lažne tajne, efemerni dir podataka), ponovo pakuje i ne uspijeva osim ako sažetak nije identičan, zatim snima `artifact-identity.json` (glava SHA, baza SHA, lockfile hash, platforma, ABI bund, politika — `scripts/release/artifact-identity.mjs`, politika ) i atestira tarball u zasebnom poslu. Promoviranje pregleda znači instaliranje tog tarball-a: nikada ne gradite ponovo iz izvora.

### Rez (3.9.0, nakon GO)

1. GO snimljeno u [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` ispisuje `RESULT: READY`.
3. Kreirajte grane na `origin` ručno pomoću komandi suho pokretanje ispisuje — skripta odbija gurnuti u `origin`. Da biste ponovo koristili revidirani razvojni urezivanje, prvo pokrenite `--execute` probu na tipu 3.9.0 na svom viljušku; ispisuje oba SHAs, a isto urezivanje se može gurati:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Zaštitite `stable/v3` i `develop` (red za spajanje skupova pravila + ) prije nego što prvi PR sleti.
5. Neaktivni tokovi posla se uključuju prema postojanju grane: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) i `nightly-v4-build.yml` (gradi `develop`). Prije pokretanja uživo, postavite tajnu `secrets.FORWARD_PORT_TOKEN` spremišta (tako da CI radi na naprijed-portu PRs); noćno objavljivanje ostaje isključeno sve dok vlasnik ne postavi varijablu spremišta `vars.NIGHTLY_PUBLISH` na `true` i npm Pouzdano objavljivanje prihvati `nightly-v4-build.yml`. Rezolucija kanala je `scripts/release/dist-tag.mjs`, isti rezolver koji koristi `npm-publish.yml`.
6. Provjerite kanale: `npm view omniroute dist-tags --json` prikazuje `latest` = 3.9.0 i nema `next` / `nightly` dok se v4 ne objavi.
7. Vraćanje, ako je potrebno: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` i `npm dist-tag add omniroute@3.8.59 latest`.

---

## Vraćanje na prethodnu verziju

Ako izdanje ima kritičan problem:

1. `gh release edit vX.Y.Z --prerelease` (označava da nije najnovije)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (samo ako ga korisnici još nisu počeli koristiti)
3. Ili: hitna ispravka na `release/vX.Y.0` → izdanje zakrpe `vX.Y.(Z+1)`
4. Odmah obavijestite korisnike putem GitHub Discussionsa i Discorda

## Stroga pravila

- Nikada ne šaljite izmjene direktno na `main`
- Nikada ne koristite `git push --force` za `main` ili grane `release/*`
- Nikada ne preskačite Husky hookove (`--no-verify`)
- Nikada ne šaljite tajne, pristupne podatke ili `.env` datoteke
- Pokrivenost mora ostati ≥60/60/60/60 (naredbe/linije/funkcije/grane)
- Prilikom izmjene produkcijskog koda u `src/`, `open-sse/`, `electron/` ili `bin/` uvijek uključite ili ažurirajte testove

## Automatizirana provjera sinhronizacije

Pokrenite lokalnu provjeru sinhronizacije dokumentacije prije otvaranja PR-a:

```bash
npm run check:docs-sync
```

CI također pokreće ovu provjeru u `.github/workflows/ci.yml` (lint zadatak).
