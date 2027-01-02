# Release Checklist (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Pojednostavljen tijek izdanja koji koristi vještine Claude koda za automatizaciju.
>
> **Neka queue/branch bude zelen između izdanja:** vidi [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` obitelj + `npm run check:release-green` + `/babysit` + noću). Pokretanje ovog povremeno — i posebno** prije** ovaj kontrolni popis — čini da izdanje PR počinje zeleno.

## Ukratko

```bash
# 1. Povećajte verziju i generirajte CHANGELOG (vještina)
/version-bump-cc patch    # ili minor/major

# 2. Lokalno pokrenite provjeru kvalitete
npm run check              # lint + testovi
npm run test:coverage      # potpuna provjera pokrivenosti (60/60/60/60)

# 3. Izgradnja i osnovna provjera
npm run build
npm run test:e2e           # neobavezno, ali preporučeno

# 4. Generirajte izdanje (vještina)
/generate-release-cc

# 5. Implementirajte (vještina)
/deploy-vps-both-cc        # ili akamai-cc / local-cc

# 6. Prikupite dokaze o izdanju (vještina)
/capture-release-evidences-cc
```

## npm Trusted Publishing (zadano od v3.8.51) — postavljeno na zahtjev, izravno kao zamjena

`npm-publish.yml` objavljuje kroz** npm Trusted Publishing (OIDC)** prema zadanim postavkama: `stage-npm` posao (udomljen na github-u) razmjenjuje GitHub-ov id-token za kratkotrajnu npm vjerodajnicu za to pokretanje — nema dugotrajnog npm tokena u tajnama repozitorija, nema 2FA upita, priloženo porijeklo. To je zaobilaženje npm sankcija sada kada se tokeni koji preskaču 2FA povlače iz upotrebe; vraća potpuno automatski tijek koji je projekt imao do v3.8.48 uz zadržavanje WS1.3 jamstva (procurio token ne može se objaviti sam — ne postoji token).

**Jednokratna postavka (vlasnik):** npmjs.com → paket `omniroute` → postavke → _Trusted Publisher_ → GitHub: vlasnik `diegosouzapw`, repo `OmniRoute`, tijek rada `npm-publish.yml` (okruženje: nema). Dok to ne postoji, automatski korak ne uspijeva s `ENEEDAUTH`: ponovno slanje s `publish_mode=staged` (ispod) ili `direct`.

**Obavezno prije svake oznake:** pošalji `npm-publish.yml` sa `dry_run=true` na posljednjem predanju. Gradi, pakira, diže i instalira tarball na način na koji to radi objavljivanje, bez objavljivanja; sažetak izvođenja bilježi SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **zelena** znači da su `publish` i svaka `validate-npm-install` noga uspjeli i da su poslovi objavljivanja preskočeni.
- **crveno** znači bez oznake: popravite granu za otpuštanje i uvježbajte novu glavu.
- Probajte ponovo kada se otpremljena datoteka promijeni od probe ili kada je starija od 24 sata: `npm install` razrješava raspone ovisnosti na dan kada se pokrene.
- Oznaka ide na commit `main`. Pokrenite `git fetch origin main`. Ako `git diff --name-only <rehearsed commit> origin/main` ispisuje datoteku koja se šalje, ponovite i `main` (`--ref main`).

### Postupno izdavanje (na zahtjev — `publish_mode=staged`)

Tijek rada npm-publish više ne objavljuje izravno: pokreće zapakirani tarball (`check:pack-boot`) i zatim pokreće `npm stage publish` — točni bajtovi su parkirani u registru,** nije moguće instalirati** dok vlasnik ne odobri. Ljudska 2FA vrata pomaknula su se na AFTER dokaz, ne prije njega.

**Tijek vlasnika nakon što tijek rada postane zelen:**

1. `npm stage list omniroute` — pronađite ID faze (također ispisan u sažetku tijeka rada).
2. Provjerite stupnjevane bajtove (preporučuje se): `npm stage download <id>`, zatim instalirajte preuzetu arhivu u privremeni prefiks i pokrenite je (`npm run check:pack-boot` automatizira isti paket → instalirajte → presudu o pokretanju u CI).
3. `npm stage approve <id>` — 2FA prompt IS objavljivanje. `npm stage reject <id>` odbacuje.
4. Mreža nakon objave: verifikator nakon objave (WS1.4 plana v3.8.49) instalira objavljenu verziju iz javnog registra u čisti spremnik i pokreće je.

**Zamjena u hitnim slučajevima:** `workflow_dispatch` sa `publish_mode=direct` vraća naslijeđeni neposredni `npm publish` (koristite samo ako se samo insceniranje loše ponaša; zabilježite zašto).

**Jednokratno kaljenje (vlasnik, npmjs.com):** konfigurirajte Trusted Publisher za `omniroute` u modu samo za pozornicu tako da dugotrajni token koji je procurio ne može `npm publish` izravno s bilo kojeg mjesta — CI može samo za pozornicu; samo vlasnikova 2FA izdanja.

**Knjiga slomljenog artefakta (nepromijenjeno):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` kao zadani refleks (minute, reverzibilan); `npm unpublish` samo unutar 72h/no-dependents prozora i nikad kao prvi potez. Docker: nikada ne prepisivati oznaku verzije — vraćanje je ponovno usmjeravanje `latest` na posljednji dobar sažetak.

**Docker Hub `latest` (potreban za svaku stabilnu SemVer objavu):** tijek rada `docker-publish` mora označiti** oba** `X.Y.Z` i, kada se `should-promote-latest.sh` složi ovo je najviši stabilni SemVer, `:latest` s** isti sažetak** . Nakon posla: Hub `latest` digest jednak je novom SemVer digestu i `last_updated` premješten. Ne ostavljajte `:latest` na starijoj verziji dok bilješke o izdanju govore o popravcima koji postoje samo na git-u. Sastavite brzi početak korištenja `:latest`; GitOps bi trebao nastaviti pričvršćivati `X.Y.Z`. Pogledajte [Docker kanale izdanja](../guides/DOCKER_GUIDE.md#release-channels) i #10317.

**repozitorij organizacije Docker Hub (`cheaperinference/omniroute`):** Docker Hub ne može premještati repozitorij između prostora imena, tako da `diegosouzapw/omniroute` čuva svoju povijest povlačenja i svako izdanje, a `mirror-org-dockerhub` posao `docker-publish` a kopira svaku izdanu verziju (i `:latest` kada je promaknut) iz `ghcr.io/cheaper-inference/omniroute` u repozitorij organizacije. Treba `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` tajne; bez njih posao ostaje zelen s upozorenjem "Docker Hub org mirror skipped" i ostali registri objavljuju normalno. Da biste tamo kasnije objavili izdanu verziju, pokrenite** Akcije → Zrcaljenje Docker slike na Docker Hub org → Run workflow** sa `version=X.Y.Z` (i `promote_latest` za najvišu stabilnu verziju): kopira postojeće slike, bez ponovne izgradnje. Pregled Docker čvorišta tog repozitorija postavljen je ručno: API koji ga uređuje odbija tokene za pristup organizaciji. Zalijepite sadržaj `deploy/dockerhub/README.md`, iste datoteke koju tijek rada objave šalje `diegosouzapw/omniroute`.

Isti tijek rada također kopira svako izdanje u naslijeđeni GHCR paket `ghcr.io/diegosouzapw/omniroute` do 2027-06-30, tako da se instalacije koje su još uvijek prikvačene na njega stalno ažuriraju; njegov indeks nosi opis "premješteno u `ghcr.io/cheaper-inference/omniroute`". Treba `GHCR_LEGACY_TOKEN` tajnu (klasični osobni pristupni token `diegosouzapw` sa `write:packages`); bez njega taj posao preskače s upozorenjem "Legacy GHCR mirror skipped".

### Slika kandidata za smrznuto izdanje

`docker-publish` preskače guranja u granu izdanja nakon što prestane biti zadana grana. Prije označavanja, ručno pokrenite** slika kandidata Docker** sa `ref` postavljenim na granu za smrznuto izdanje ili punu predaju SHA. Tijek rada izrađuje sliku, provjerava prijavu i pristupne ključeve i prema zadanim postavkama čuva sliku kao artefakt za 3 dana bez objavljivanja.

### DigitalOcean Marketplace slika

Nakon što tijek rada dosegne zadanu granu, [tijek rada slike DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) može slijediti uspješan** Objavi na Docker Hubu** pokrenuti za stabilnu oznaku. Varijabla spremišta `DO_MARKETPLACE_AUTO` zadana je za ručno slanje samo kada nije postavljena ili `off`. Koristite `build` za snimku i HTTPS dimni test ili `submit` da također pošaljete testiranu snimku na pregled. Automatsko pokretanje preskače verzije s postojećom snimkom.

Ručno slanje s verzijom izdanja za ponovnu izgradnju. Zadana `submit=false` verzija i dimni testovi; `submit=true` također podnosi. Oba okidača zahtijevaju podudarne sažetke za oznaku izdanja i `cheaperinference/omniroute:latest`. Pogledajte [komplet slika](../../deploy/digitalocean/README.md) za vjerodajnice i potvrdu popisa.

## Ubrzana staza za hitne ispravke (oznaka `hotfix`)

PR s oznakom `hotfix` preskače opsežnu CI matricu (E2E s 9 segmenata, prag
pokrivenosti, quality-gate, quality-extended) i zadržava brze provjere s jakim signalom: izgradnju,
segmente jediničnih testova, integracijske testove, vitest, lint/provjeru tipova, docs-sync, `check:pack-artifact`
i provjeru pokretanja iz tarballa (`check:pack-boot`). Cilj: zelen status za ≤15 min umjesto ~33 min.

**Pravila ulaska — sva četiri uvjeta su obvezna (po uzoru na hitne staze projekata Chromium/VS Code/Node):**

1. **Ozbiljnost**: produkcija ne radi — objavljeni artefakt ruši se pri pokretanju /
   sigurnosna ispravka / pogođen je svaki korisnik izdanja. „Važno” ne znači „ne radi”.
2. **Ovlaštenje**: samo vlasnik repozitorija primjenjuje oznaku `hotfix`. Oznaka JEST
   odobrenje — nikad je nemojte samostalno primijeniti na PR kampanje.
3. **Dokazi**: tijelo PR-a sadrži poveznicu na prethodno potpuno zeleno opsežno izvođenje (skup testova
   koji bi preskočeni poslovi ponovno provjerili) te test same ispravke koji prvo ne prolazi, a zatim prolazi.
4. **Opseg**: isključivo cherry-pick — minimalna ispravka, bez refaktoriranja i usputnih promjena.

Preskočena površina pokrivenosti/pragova ponovno se provjerava pri sljedećem potpunom izvođenju na
grani izdanja (kontinuirano zeleno izdanje) — staza preskače ČEKANJE, nikad provjeru valjanosti.
Promjene samo u testovima (sve datoteke pod `tests/`, nijedna pod `tests/e2e/`) automatski preskaču E2E
matricu, bez ikakve oznake.

## Detaljan popis za provjeru

### Prije izdanja

- [ ] Svi PRs ciljani na ovo izdanje spojeni su u `release/vX.Y.0`
- [ ] Sve otvorene Linear/issue stavke za ovu verziju su zatvorene ili gurnute na sljedeću prekretnicu
- [ ] CI zeleno na `release/vX.Y.0` grani
- [ ] Nema `TODO(release)` oznaka u kodu: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` osnovna slika ažurirana (trenutno `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Verzija & Dnevnik promjena

- [ ] Pokreni `/version-bump-cc <patch|minor|major>` (Claude Code vještina)
  - Kvrge `package.json`, `electron/package.json`
  - Regenerira `CHANGELOG.md` iz git obveza od zadnje oznake
  - Ažurira README.md značke
- [ ] Ručno pregledajte CHANGELOG.md i po potrebi očistite poruke predaje
- [ ] Provjerite je li najnoviji semver odjeljak u `CHANGELOG.md` jednak `package.json` verziji
- [ ] Zadržite `## [Unreleased]` kao prvi odjeljak dnevnika promjena za nadolazeći rad
- [ ] Ažuriranje `docs/openapi.yaml` → `info.version` mora biti jednako `package.json` verziji

### Kvaliteta koda

- [ ] `npm run lint` — 0 pogreške (upozorenja već postoje)
- [ ] `npm run typecheck:core` — čist
- [ ] `npm run typecheck:noimplicit:core` — čisto (strogo)
- [ ] `npm run check:cycles:ratchet` — unutar smrznutog `metrics.cycles` stropa (goli `check:cycles` izlazi 1 u bilo kojem ciklusu, #15281)
- [ ] `npm run check:any-budget:t11` — unutar proračuna
- [ ] `npm run check:route-validation:t06` — čist
- [ ] `npm run check:node-runtime` — podržano donje vrijeme izvođenja ispunjeno (`>=22.22.2 <23`, `>=24.0.0 <27`, po `SUPPORTED_NODE_RANGE` u `src/shared/utils/nodeRuntimeSupport.ts`; usklađeno sa `package.json` `engines`)

### Testiranje

- [ ] `npm run test:unit` — proći
- [ ] `npm run test:vitest` — prolaz (MCP poslužitelj, autoCombo, predmemorija)
- [ ] `npm run test:coverage` — vrata 60/60/60/60 zadovoljan (statements/lines/functions/branches)
- [ ] `npm run test:integration` — prolaz (ako se promjene dotaknu DB / rukovatelji)
- [ ] `npm run test:combo:matrix` — prolaz (matrica kombinirane strategije: deterministički dokazuje sve 22 odluke o odabiru javnih strategija usmjeravanja; pokreće se kada dodirnete kombinirano usmjeravanje, razrješenje strategije ili rezervnu logiku)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (gated real-upstream smoke; izvor DB snimke samo za čitanje iz VPS `root@192.168.0.15`; pogađa stvarne pružatelje, košta kredite; nikad ne radi u CI; preskače čisto bez vrata)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 HTTP scenarija protiv live `.15` poslužitelja putem običnog čvora ESM; zahtijeva `ssh root@192.168.0.15`; creates/deletes samo `__live_test__*` kombinacije; pogađa stvarne pružatelje; nikada ne radi u CI)
- [ ] `npm run test:e2e` — prolaz (UI promjene)
- [ ] `npm run test:protocols:e2e` — prolaz (MCP/A2A promjene)
- [ ] `npm run test:ecosystem` — proći

### Udice (provjerene za Husky)

Husky udice žive u `.husky/` i pokreću se automatski na git operacijama.

- **unaprijed obvezati:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** brza deterministička vrata — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktivirana 2026-06-13). Namjerno isključuje `test:unit` (sporo; pokriveno poslom CI `test-unit` ).
  - Ručno pokrenite `npm run test:unit` prije guranja grana za oslobađanje.

Ako kuka ne uspije: riješite temeljni problem, nemojte zaobilaziti pomoću `--no-verify`.

### Konvencionalna obveza

Sva izdanja vezana za izdanje moraju slijediti `type(scope): subject` format.

**Valjane vrste:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Važeći dometi:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Prijelomne promjene: dodajte `BREAKING CHANGE:` podnožje ili `!` nakon opsega (npr. `feat(api)!: drop /v0`).

### Dokumentacija

- [ ] `npm run check:docs-sync` prolazi (automatsko pokretanje po prethodnom preuzimanju)
- [ ] `npm run check:docs-all` prolazi. Njegov savjetodavni `check:deprecated-versions` označava verzije koje su eksplicitno pripisane OmniRoute (3.6.x i starije) i zanemaruje datume.
- [ ] `npm run check:env-doc-sync` izlazi 0 — kod ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env ugovor je netaknut
- [ ] `npm run check:doc-links` izlazi 0 — nema pokvarenih internih referenci smanjenja nakon restrukturiranja
- [ ] `docs/architecture/ARCHITECTURE.md` pregledan za storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` pregledan za env var i operativni drift
- [ ] Ako se `.env.example` promijenio: `docs/reference/ENVIRONMENT.md` je ažuriran
- [ ] Ako nova značajka ima UI: `docs/guides/USER_GUIDE.md` to spominje
- [ ] Ako nova značajka ima API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml`
- [ ] Ako je nova značajka modul: namjenski `docs/<MODULE>.md` postoji
- [ ] Ako se pokvari promjena: `docs/guides/TROUBLESHOOTING.md` ima bilješku o migraciji

### i18n

- [ ] `npm run i18n:check` izlazi iz 0 — stanja prijevoda (`.i18n-state.json`) sinkronizirano s izvornim dokumentima (bez pomaknutih izvora u strogom načinu rada; savjet o načinu upozorenja prihvatljiv je za dotjerivanje dokumenta u zadnjem trenutku, ali treba biti 0 prije označavanja)
- [ ] `npm run i18n:check-ui-coverage` izlazi 0 — svaki UI lokalitet na ili iznad praga pokrivenosti od 80%.
- [ ] `npm run i18n:sync-ui:dry` prijavljuje 0 ključeva koji nedostaju u svih 66 ciljnih lokaliteta (svaki lokalitet osim `en` izvora)
- [ ] Ako su se izvorni engleski dokumenti promijenili, pokrenite `npm run i18n:run` (zahtijeva `OMNIROUTE_TRANSLATION_API_KEY` u `.env`) prije označavanja
- [ ] Doprinosi prijevoda mogu se odgoditi za sljedeće izdanje ako su manji (trag u CHANGELOG)

### Migracije baze podataka

- [ ] Ako `src/lib/db/migrations/` ima nove datoteke:
  - [ ] Svaka migracija je idempotentna (`CREATE TABLE IF NOT EXISTS`, itd.)
  - [ ] Migracije umotane u transakcije
  - [ ] Ispravno numerirano (bez praznina u nizu)
- [ ] Testirajte novu instalaciju: izbrišite `~/.omniroute/omniroute.db` i pokrenite `npm run dev`
- [ ] Testirajte postojeću instalaciju: napravite sigurnosnu kopiju DB, pokrenite migraciju, provjerite shemu
- [ ] WAL datoteke (`-wal`, `-shm`) s kojima se ispravno rukuje ako migracija prepisuje tablice

### Katalog dobavljača (provjereno od Zod-a)

- [ ] `src/shared/constants/providers.ts` Zod shema važeća u vrijeme učitavanja
  - [ ] Svi pružatelji usluga imaju obavezna polja (`id`, `label`, `kind` itd.)
  - [ ] `freeNote` za nove besplatne pružatelje usluga
  - [ ] OAuth pružatelji imaju `oauthConfig` registriran u `src/lib/oauth/constants/oauth.ts`
- [ ] Ako je dodan novi pružatelj: odgovarajući izvršitelj u `open-sse/executors/`
- [ ] Ako format nije OpenAI: prevoditelj u `open-sse/translator/`
- [ ] Modeli registrirani u `open-sse/config/providerRegistry.ts`
- [ ] Jedinični testovi u `tests/unit/` pokrivaju klasifikaciju i usmjeravanje pružatelja usluga

### Stolno računalo (Electron)

Ako se `electron/` promijenio:

- [ ] `npm run electron:smoke:packaged` prolazi
- [ ] Builds testiran za najmanje jedan od `:win`, `:mac`, `:linux`
- [ ] Certifikati za potpisivanje koda nisu istekli (ako potpisuju)
- [ ] `electron/package.json` verzija odgovara korijenskom `package.json`
- [ ] Pokazivač kanala za automatsko ažuriranje ažuriran je ako se pusti na `stable`

### Build Layout

Repozitorij koristi tri različita izlazna direktorija — nikad ih nemojte miješati:

| Imenik    | Svrha                                                             | Pratili?        |
| --------- | ----------------------------------------------------------------- | --------------- |
| `src/`    | Izvor aplikacije (TypeScript / TSX)                               | Da              |
| `.build/` | Izgradi međuprodukte — `next build` izlaz (`distDir`)             | Ne (ignorirano) |
| `dist/`   | Npm paket koji se može isporučiti — sastavio `assembleStandalone` | Ne (ignorirano) |

> **Napomena operatera:** direktorij udaljene VPS slike ostaje `/usr/lib/node_modules/omniroute/app/`. Samo** in-repo** izlaz izlaza izgradnje premješten (`app/` → `dist/`). Sadržaj rsync `dist/` vještina implementacije u udaljeni `app/` dir — nisu potrebne promjene VPS putanje.

**Tijek jedne građevine:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Pokrenite NOT `npm run build` nakon čega slijedi zasebni `npm run build:cli` za implementaciju — koristite `npm run build:release` koji radi čistu ponovnu izgradnju + sentinel u jednoj naredbi.

### Provjera artefakta

- [ ] `npm run build:release` uspijeva i `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` čisto — bez `app.__qa_backup`, `scripts/scratch`, `package-lock.json` ili drugih lokalnih ostataka
- [ ] `dist/server.js` postoji nakon izgradnje
- [ ] Izborni lokalni dim zapakirano vrijeme izvođenja: `npm run dev:candidate -- validate` nakon `npm run dev:candidate -- build` pokreće zapakirani tarball na izoliranom `DATA_DIR` i provjerava `/api/health` + `/v1/models` (pogledajte [Zlatni put doprinosa](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Označavanje i otpuštanje

- [ ] Prije spajanja izdanja PR: svaka noga od**Docker instalacijska provjera valjanosti** uspjelo naopako. Zatvaranjem PR poništavaju se izvođenja koja su još u redu čekanja ili su u tijeku
- [ ] Prije oznake: `npm-publish.yml` proba (`dry_run=true`) je zelena za obvezivanje na oznaku ( [detalji](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Na glavi izdanja PR, `Lint`, `Build` i `Unit Tests` poslovi su završili kao `success`. `Gate / CI` također prolazi kada su preskočeni
- [ ] Nakon spajanja pokrenite `git fetch origin main` i usporedite datoteke: `git diff --name-only <release PR head> origin/main`. Nema izlaza znači da `main` ima iste datoteke kao i PR. Prije oznake pričekajte svaki posao `main` pokretanja, jer se neki izvode samo tamo, kao što su `Ecosystem E2E` i `Electron Package Smoke`. Iznimka su `Unit Tests`, koji su već prošli PR, i poslovi koji ih trebaju: `Coverage`, `SonarQube`, `Gate / CI` i `CI Dashboard`. Pročitajte ih kada trčanje završi. Crveni posao zaustavlja oznaku dok je netko ne pročita. Bilo kakav izlaz znači čekanje cijele vožnje. U svakom slučaju, npm proba i Docker instalacije iznad ostaju potrebne
- [ ] Pokreni `/generate-release-cc` (Claude Code vještina):
  - Stvara oznaku `vX.Y.Z`
  - Gura oznaku i granu
  - Otvara GitHub izdanje s tijelom dnevnika promjena
  - Priključuje Electron instalatere (ako su ugrađeni)

Statistika izdanja dolazi iz `CHANGELOG.md` oznake, stoga provjerite ukupne vrijednosti prije označavanja. Tijelo sastavljeno prije posljednjeg mirenja može imati druge točke. Renderirajte obje datoteke zajedno** nakon označavanja** , i zaustaviti ako iscrtavanje ne uspije. Puna knjiga može premašiti GitHub-ovo ograničenje tijela od 125.000 znakova, tako da ide u privitak, a tijelo čuva odabranu skicu s označenom statistikom.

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

Treći argument je odabrani nacrt Markdowna: bilješke o nadogradnji, istaknuti dijelovi i zasluge. Bez njega, tijelo ima samo označenu statistiku i pokazivač na privitak.

Koristite svježi izlazni direktorij. Nacrt mora sadržavati jedan `Release by the numbers` odjeljak s oba retka suradnika. Ako je prisutna njegova susjedna oznaka `Entries by type`, mora slijediti njezina tablica. Renderer zamjenjuje generirane tablice s označenom verzijom i zadržava okolne istaknute dijelove; nikad ne čita dnevnik promjena radnog stabla niti ponovno izračunava ukupne iznose doprinositelja. Pregledajte prikazano tijelo i sredstvo prije objavljivanja ili ažuriranja GitHub izdanja. Nemojte objavljivati prethodni nacrt.

### Rasporedi

Implementirajte vještine koristite lagani rsync tijek — no `npm pack`, no `npm i -g`:

- [ ] Koristite vještinu implementacije koja odgovara cilju:
  - `/deploy-vps-local-cc` — lokalni VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — oboje
- [ ] Prije postavljanja potvrdite `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Izrada se mora izvoditi tamo gdje je `node_modules` stvaran (glavna naplata ili `npm ci`'d radno stablo — NOT simbolično povezano radno stablo)
- [ ] Primijenjena instanca ispitivanja dima:
  - Otvorite `/dashboard/health` → provjerite string verzije odgovara izdanju
  - Pokrenite `/v1/chat/completions` zahtjev protiv poznatog pružatelja usluga
  - Provjerite `/api/monitoring/health` vraća `CLOSED` prekidače
  - Potvrdite odgovor MCP transporta (`/mcp` HTTP, `/mcp-sse` SSE)

### Nakon izdanja

- [ ] Prije otvaranja PR koji vraća `main` u sljedeću granu izdanja, pokrenite pravilo kataloga s kojim će se suočiti PR. Pokrenite ga na vlastitoj grani PR(na grani izdanja ispisuje `SKIP`), sa `BASE_SHA` postavljenim na vrh grane izdanja: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, zatim ponovno sa `--catalog=cli`. Otvorite PR spreman za pregled, a ne kao nacrt
- [ ] Pokreni `/capture-release-evidences-cc` (Claude Code vještina)
  - Snima WebP screenshots/recordings novih značajki
  - Prilaže se bilješkama o izdanju / postu na blogu
- [ ] Ažurirajte GitHub rasprave / Discord s najavom izdanja
- [ ] Otvaranje prekretnice za sljedeću verziju
- [ ] Ako je kritično: prikvačite raspravu ili objavite u `news.json` za banner unutar aplikacije

### Radarska javna lansirna vrata

Radarska najava je namjerno predana sa `active: false`. Aktivacija je zasebna promjena nakon evidentiranja svake stavke u nastavku:

- [ ] Svi naslagani radari PRs su spojeni i vrh otpuštanja CI je zelen
- [ ] Implementirajte i potvrdite da su radarski zasloni vidljivi prema zadanim postavkama, a sinkronizacija feedova ostaje neaktivna dok se ne uključite
- [ ] Dimite `GET /planos`, `/termos`, `/privacidade` i `/reembolso` na imenovanom radarskom hostu
- [ ] Snimanje operatera identity/contact/address i pravni pregled odobren od strane vlasnika u privatnoj službi
- [ ] Exercise Stripe Checkout i potpisani webhook samo u testnom načinu rada
- [ ] Izvršite jednu šifriranu dostavu transakcijske e-pošte s odobrenim sender/domain
- [ ] Dokažite vraćanje iz sigurnosne kopije i jedno nadzirano istraživanje ograničeno proračunom
- [ ] Prije prihvaćanja dokaza o donaciji odobrite BRL/PIX politiku pregleda
- [ ] Omogućite javnu naplatu samo nakon prethodnih vrata, zatim aktivirajte novi `news.json` ID
- [ ] Provjerite koristi li naslovna stranica lokaliziranu kopiju i da se novi ID ponovno pojavljuje nakon što se stariji ID odbaci

## Brza provjera ugrađenih usluga (v3.8.4+)

Prije objave bilo kojeg izdanja koje uključuje promjene ugrađenih usluga provjerite:

### Pokretanje sa svježom bazom podataka (otkriva kolizije migracija — dodano nakon hitnog popravka za v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — pričekajte 10 s da se sustav pokrene
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` vraća `"9router"` (NE 404, NE 500). Potvrđuje da je migracija `071_services.sql` primijenjena i redak inicijalno dodan.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` vraća 3 retka.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` vraća 2 retka (potvrđuje da je `070_webhooks_kind_metadata.sql` primijenjen).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` prolazi — štiti od budućih kolizija.

### 9Router

- [ ] `POST /api/services/9router/install` vraća 200 s `installedVersion` za manje od 2 min
- [ ] `POST /api/services/9router/start` vraća 200 i `state: "running"` za manje od 30 s
- [ ] `GET /api/services/9router/status` prijavljuje `health: "healthy"`
- [ ] `POST /v1/chat/completions` s `"model": "9router/auto/..."` vraća 200 (usmjeravanje od početka do kraja kroz 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` prikazuje izvorno korisničko sučelje 9Routera unutar proxyja (bez izravnog iframea `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` vraća `{ keyRotated: true }`, a usluga se ponovno pokreće bez pogrešaka
- [ ] `POST /api/services/9router/stop` vraća 200 i `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` vraća SSE tok s događajem `snapshot` koji sadržava nedavne retke
- [ ] Instalacija u okruženju bez naredbe `npm` u varijabli PATH vraća 500 s razumljivom porukom o pogrešci (bez praćenja stoga)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` vraća 200 za manje od 2 min
- [ ] `POST /api/services/cliproxy/start` vraća 200 i `state: "running"` za manje od 30 s
- [ ] `GET /api/services/cliproxy/status` prijavljuje `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` vraća 200 i `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` vraća SSE tok

### Sigurnosna regresija

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` vraća `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` vraća `403 LOCAL_ONLY`
- [ ] Odgovori s pogreškama iz `/api/services/*` ne sadržavaju `err.stack` ni apsolutne putanje datoteka

## v3.8.0 + provjere

Prije slanja bilo kojeg izdanja v3.8.x provjerite ove dodatne stavke:

- [ ] `omniroute --tray` se pokreće na macOS (systray2 instaliran u `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` se pokreće na Linux (zahtijeva DISPLAY; graciozna pogreška ako nije postavljeno)
- [ ] `omniroute --tray` se pokreće na Windows (PowerShell NotifyIcon, bez dodatnih binarnih datoteka)
- [ ] `omniroute config tray enable` stvara unos za automatsko pokretanje; onesposobi ga uklanja
- [ ] `npm install -g omniroute@<this-version>` radi nakon instalacije bez kobnog izlaza
- [ ] Putanja ažuriranja zadržava neobavezne deps: `omniroute update --apply` i program za automatsko ažuriranje pokreću `npm install -g … --include=optional` tako da `optionalDependencies` (better-sqlite3, keytar i llmlingua SLM stog: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) preživi ažuriranje. Niz ultra `modelPath` SLM također treba model tinybert koji se automatski preuzima na `${DATA_DIR}/models/llmlingua` pri prvoj upotrebi. Postinstall (`scripts/build/colocateOptionals.mjs`) zatim smješta SLM izborno zatvaranje u `dist/node_modules` tako da radnik razrješava SINGLE `@huggingface/transformers` ^4.3.2 instancu — samostalno praćenje povezuje samo transformatore, a ne dinamički uvezene opcije, tako da bi bez toga radnik učitao llmlingua-2 prema korijenskim transformatorima i SLM razina bi se tiho otvorila.
- [ ] `omniroute status` radi bez `.env` (CLI tokena, samo povratna petlja)
- [ ] `curl http://localhost:20128/api/shutdown` vraća 401 (uvijek zaštićena ruta)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` vraća 401 (zaštita povratne petlje)
- [ ] SQLite runtime rješava se u `bundled` pri prvom pokretanju (binarni paket vrijedi za platformu)
- [ ] SQLite runtime vraća se na `runtime` kada se `node_modules/better-sqlite3` izbriše
- [ ] Pametni MCP filtar komprimira stvarni `playwright-mcp browser_snapshot` izlaz (≥ smanjenje od 50%)
- [ ] Svih 10 `skills/omniroute*/SKILL.md` datoteka javno je dostupno putem raw GitHub URL
- [ ] Čarobnjak za integraciju prikazuje korak obilaska razine "Kako to radi" na novoj postavci
- [ ] Widget pokrivenosti razine nadzorne ploče na početnoj stranici prikazuje configured/active brojeve

---

## 3.9.0 LTS rez (uvježbano u 3.8.58)

Nakon v3.8.59 sljedeća verzija je 3.9.0, a njen vrh postaje dvije dugovječne grane: `stable/v3` (linija v3 LTS, npm `latest`) i `develop` (v4, prebačeno na 4.0.0, npm `nightly`). branch/channel model, forward-port i oznake su u [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; plan je u [ROADMAP](../../ROADMAP.md) (faza 3). Rez se izvodi jednom; 3.8.58 uvježbava ga od kraja do kraja na rašljama, a 3.8.59 zatvara [GO/NO-GO popisom za provjeru](./LTS_GO_NO_GO.md).

### Rad na suho (samo za čitanje, siguran u svakom trenutku)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` ne izvršava ništa: čita git i `gh` i ispisuje cijeli slijed — preduvjeta (izvor rješava, izvorno spremište ima punu povijest — plitki klon ne može gurnuti `stable/v3`, strana koja prima odbacuje paket na prvom presađenom roditelju, tako da izrezuje iz punog klona ili `git fetch --unshallow origin` postoji prva — prethodna oznaka, `package.json` je ciljna verzija, problem `release-freeze` je otvoren, nema otvorenih `Release branch not green` problem na postojećoj grani izdanja — grana koja ne postoji javlja `?` nepoznato, nikad zeleno — omni-queue postavlja izdanje PRs (G11: `config/merge-queue/config.json` valjan, njegov `bases` upravlja granom izdanja, `mode` `live`, njegova oznaka postoji), `release/*` skup pravila i dalje blokira brisanje i prisilno guranje, a `stable/v3` i `develop` još ne postoje), dva koraka grane, koji okidači neaktivnog tijeka rada i `if:` uvjeti postaju istiniti (i koji ostaju ograničeni varijablom repozitorija ili prikvačeni na kanonsko spremište), očekivane dist-oznake (`latest` → 3.9.0, `next` i `nightly` prazni) i vraćanje. Izlaz `0` = `RESULT: READY`, `1` = preduvjet blokiranja nije uspio (`✗`), `2` = greška korištenja. `--advisory <id,...>` degradira provjeru na upozorenje (`!`) bez skrivanja.

Pokrenite provjeru stvarnog rezanja dok je zamrzavanje izdanja 3.9.0 još uvijek otvoreno — grane se stvaraju nakon oznake i prije nego što faza 12c ukine zamrzavanje.

### 3.8.58 proba (samo vilica)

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

Development bump commit izgrađen je s git plumbingom (nije dotaknuto radno stablo) i bumpuje istih pet datoteka kao cycle-open commit: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` i `docs/openapi.yaml`. Odjeljak `[4.0.0]` CHANGELOG i njegova i18n zrcala otvaraju se na `develop` nakon toga, prije njegovog prvog PR. Skripta se nikad ne mijenja npm dist-tags — probajte one na paketu za struganje.

### PR artefakt pregleda (izgradite jednom, promovirajte iste bajtove)

`.github/workflows/preview-artifact.yml` gradi jednu proizvodnu arhivu iz PR glave i potvrđuje tu točnu izgradnju (#8084 isječak (a)). Isto spremište samo PRs ; ništa nije objavljeno.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Izvođenje radi `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, pakira tarball, pokreće `npm run check:pack-boot` (lažne tajne, efemerni direktorij podataka), ponovno pakira i ne uspije osim ako sažetak nije identičan, zatim bilježi `artifact-identity.json` (glava SHA, baza SHA, hash datoteke zaključavanja, platforma, luk, čvor ABI, bundler, politika izgradnje — `scripts/release/artifact-identity.mjs`) i potvrđuje tarball u zasebnom poslu. Promicanje pregleda znači instalaciju tog tarballa: nikada ne iznova izgrađujte iz izvora.

### Rez (3.9.0, nakon GO)

1. GO zabilježeno u [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` ispisuje `RESULT: READY`.
3. Ručno izradite grane na `origin` s naredbama koje ispisuje — skripta odbija gurnuti u `origin`. Za ponovno korištenje pregledanog razvijanja, prvo pokrenite `--execute` probu na vrhu 3.9.0 nasuprot vašem forku; ispisuje oba SHAs, a iste obveze se mogu gurnuti:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Zaštitite `stable/v3` i `develop` (red za spajanje skupova pravila + ) prije nego prvi PR sleti.
5. Uspavani tijekovi rada uključuju se postojanjem grana: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) i `nightly-v4-build.yml` (builds `develop`). Prije pokretanja, postavite tajnu `secrets.FORWARD_PORT_TOKEN` repozitorija (tako da CI radi na forward-portu PRs); noćno objavljivanje ostaje isključeno sve dok vlasnik ne postavi varijablu repozitorija `vars.NIGHTLY_PUBLISH` na `true` i npm Trusted Publishing prihvati `nightly-v4-build.yml`. Razlučivost kanala je `scripts/release/dist-tag.mjs`, isti razlučivač koji koristi `npm-publish.yml`.
6. Provjerite kanale: `npm view omniroute dist-tags --json` prikazuje `latest` = 3.9.0 i nema `next` / `nightly` dok se v4 ne objavi.
7. Vraćanje, ako je potrebno: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` i `npm dist-tag add omniroute@3.8.59 latest`.

---

## Vraćanje na prethodnu verziju

Ako izdanje ima kritičan problem:

1. `gh release edit vX.Y.Z --prerelease` (označava ga kao izdanje koje nije najnovije)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (samo ako ga korisnici još nisu počeli upotrebljavati)
3. Ili: hitni ispravak na `release/vX.Y.0` → zakrpno izdanje `vX.Y.(Z+1)`
4. Odmah obavijestite korisnike putem GitHub Discussionsa i Discorda

## Stroga pravila

- Nikada nemojte izravno izvršavati commit na `main`
- Nikada nemojte upotrebljavati `git push --force` na granama `main` ili `release/*`
- Nikada nemojte preskakati Husky kuke (`--no-verify`)
- Nikada nemojte pohranjivati tajne, vjerodajnice ili `.env` datoteke u commit
- Pokrivenost mora ostati ≥60/60/60/60 (naredbe/retci/funkcije/grane)
- Pri izmjeni produkcijskog koda u `src/`, `open-sse/`, `electron/` ili `bin/` uvijek uključite ili ažurirajte testove

## Automatizirana provjera sinkronizacije

Prije otvaranja PR-a lokalno pokrenite zaštitnu provjeru sinkronizacije dokumentacije:

```bash
npm run check:docs-sync
```

CI također pokreće ovu provjeru u `.github/workflows/ci.yml` (zadatak za lint).
