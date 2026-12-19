# Release Checklist (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Flux de lansare simplificat care valorifică abilitățile Claude Code pentru automatizare.
>
> **Păstrați queue/branch verde între lansări:** vezi [RELEASE_GREEN.md](./RELEASE_GREEN.md) ( familia `/green-prs` + `npm run check:release-green` + `/babysit` + noaptea). Rularea aceasta periodic — si mai ales** înainte** această listă de verificare — face ca lansarea PR să înceapă verde.

## Pe scurt

```bash
# 1. Actualizați versiunea + generați CHANGELOG-ul (abilitate)
/version-bump-cc patch    # sau minor/major

# 2. Rulați local verificarea de calitate
npm run check              # linting + teste
npm run test:coverage      # verificarea completă a acoperirii (60/60/60/60)

# 3. Compilați și efectuați testul de bază
npm run build
npm run test:e2e           # opțional, dar recomandat

# 4. Generați lansarea (abilitate)
/generate-release-cc

# 5. Efectuați implementarea (abilitate)
/deploy-vps-both-cc        # sau akamai-cc / local-cc

# 6. Capturați dovezile lansării (abilitate)
/capture-release-evidences-cc
```

## npm Trusted Publishing (implicit de la v3.8.51) — pus în scenă la cerere, direct ca alternativă

`npm-publish.yml` publică prin** Publicare de încredere npm (OIDC)** în mod implicit: job-ul `stage-npm` (găzduit de github) schimbă identificatorul GitHub pentru o acreditare npm de scurtă durată pentru acea rulare — nici un jeton npm de lungă durată în secretele depozitului, nicio solicitare 2FA, proveniența atașată. Acestea sunt sancțiunile de ocolire a npm acum că jetoanele care omit 2FA sunt retrase; restabilește fluxul complet automat pe care proiectul l-a avut până la v3.8.48, păstrând în același timp garanția WS1.3 (un token scurs nu poate publica singur — nu există nici un token).

**Configurare unică (proprietar):** npmjs.com → package `omniroute` → Settings → _Trusted Publisher_ → GitHub: proprietar `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml` (mediu: niciunul). Până când acesta există, pasul automat eșuează cu `ENEEDAUTH`: re-dispatch cu `publish_mode=staged` (mai jos) sau `direct`.

Trimiteți `npm-publish.yml` pe reful candidat cu `dry_run=true` pentru a-și valida tarball-ul și pentru a instala matricea fără publicare. Rezumatul rulării înregistrează SHA-256.

### Publicare în etape (la cerere — `publish_mode=staged`)

Fluxul de lucru npm-publish nu se mai publică direct: pornește tarball-ul împachetat (`check:pack-boot`) și apoi rulează `npm stage publish` — octeții exacti care sunt parcați în registry,** nu se poate instala** până când proprietarul aprobă. Poarta 2FA umană s-a mutat pentru AFTER dovada, nu înaintea ei.

**Fluxul proprietarului după ce fluxul de lucru devine verde:**

1. `npm stage list omniroute` — găsiți id-ul etapei (printat și în rezumatul fluxului de lucru).
2. Verificați octeții în etape (recomandat): `npm stage download <id>`, apoi instalați tarball-ul descărcat într-un prefix temporar și porniți-l (`npm run check:pack-boot` automatizează același pachet → install → boot verdict în CI).
3. `npm stage approve <id>` — promptul 2FA IS publicarea. `npm stage reject <id>` aruncări.
4. Rețeaua post-publicare: verificatorul post-publicare (WS1.4 din planul v3.8.49) instalează versiunea publicată din registrul public într-un container curat și o pornește.

**Soluție de urgență:** `workflow_dispatch` cu `publish_mode=direct` restaurează `npm publish` imediat moștenit (utilizați numai dacă staging-ul în sine se comportă greșit; înregistrați de ce).

**Întărire unică (proprietar, npmjs.com):** configurați Editorul de încredere pentru `omniroute` în modul doar pentru etapă, astfel încât un token cu durată lungă scursă să nu poată `npm publish` direct de oriunde — CI poate doar pune în scenă; doar lansările 2FA ale proprietarului.

**Caiet de joc cu artefacte sparte (neschimbat):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` ca reflex implicit (minute, reversibil); `npm unpublish` numai în interiorul ferestrei 72h/no-dependents și niciodată ca primă mișcare. Docker: nu rescrie niciodată o etichetă de versiune. — rollback este redirecționează `latest` la ultimul rezumat bun.

**Docker Hub `latest` (necesar pentru fiecare publicare SemVer stabilă):** fluxul de lucru `docker-publish` trebuie să fie etichetat** ambele** `X.Y.Z` și, când `should-promote-latest.sh` este de acord, acesta este cel mai mare SemVer stabil, `:latest` cu** același digerat** . După job: Hub `latest` digest este egal cu noul SemVer digest și `last_updated` mutat. Nu lăsați `:latest` pe o versiune mai veche în timp ce notele de lansare vorbesc despre remedieri care există numai pe git. Comune quickstarts folosește `:latest`; GitOps ar trebui să continue fixarea `X.Y.Z`. Vedeți [canalele de lansare Docker](../guides/DOCKER_GUIDE.md#release-channels) și #10317.

**Depozitul organizației Docker Hub (`cheaperinference/omniroute`):** Docker Hub nu poate muta un depozit între spațiile de nume, așa că `diegosouzapw/omniroute` își păstrează istoricul de extragere și fiecare lansare, iar jobul `mirror-org-dockerhub` al `docker-publish` copiază fiecare versiune lansată (și `:latest` când este promovată) din `ghcr.io/cheaper-inference/omniroute` în depozitul organizației. Are nevoie de secretele `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; fără ele, jobul rămâne verde cu un avertisment „Docker Hub org mirror ignored” și celelalte registre publică normal. Pentru a publica o versiune lansată acolo mai târziu, rulați** Acțiuni → Oglindă imaginea Docker în Docker Hub org → Executați fluxul de lucru** cu `version=X.Y.Z` (și `promote_latest` pentru cea mai înaltă versiune stabilă): copiază imaginile existente, fără reconstrucție. Prezentare generală a Docker Hub a acelui depozit este setată manual: API ul care îl editează respinge jetoanele de acces organizației. Lipiți conținutul `deploy/dockerhub/README.md`, același fișier pe care fluxul de lucru de publicare îl trimite către `diegosouzapw/omniroute`.

Același flux de lucru copiază, de asemenea, fiecare lansare în pachetul GHCR moștenit `ghcr.io/diegosouzapw/omniroute` până în 2027-06-30, astfel încât instalările încă fixate pe acesta se actualizează în continuare; indexul său poartă o descriere „mutat în `ghcr.io/cheaper-inference/omniroute`”. Are nevoie de secretul `GHCR_LEGACY_TOKEN` (un simbol clasic de acces personal al `diegosouzapw` cu `write:packages`); fără ea, sarcina se omite cu un avertisment „Oglinda GHCR moștenire omisă”.

### Imagine candidată pentru o lansare înghețată

`docker-publish` omite împingerile către o ramură de lansare odată ce nu mai este ramura implicită. Înainte de etichetare, rulați manual** imagine candidat Docker** cu `ref` setat la ramura de lansare înghețată sau SHA de comitere completă. Fluxul de lucru creează imaginea, testează datele de conectare și cheile de acces și, implicit, păstrează imaginea ca artefact de rulare de 3 zile fără a o publica.

### DigitalOcean Marketplace

Odată ce fluxul de lucru ajunge în ramura implicită, [fluxul de lucru imagine DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) poate urma un succes** Publicați în Docker Hub** alergați pentru o etichetă stabilă. Variabila de depozit `DO_MARKETPLACE_AUTO` are în mod implicit trimiterea manuală numai când este dezactivată sau `off`. Utilizați `build` pentru instantaneu și testul de fum HTTPS sau `submit` pentru a trimite și instantaneul testat spre examinare. Rulările automate omit versiunile cu un instantaneu existent.

Trimiteți manual cu versiunea de lansare pentru a reconstrui. Construcțiile implicite și testele de fum `submit=false` ; `submit=true` mai depune. Ambele declanșatoare necesită rezumate potrivite pentru eticheta de lansare și `cheaperinference/omniroute:latest`. Consultați [setul de imagini](../../deploy/digitalocean/README.md) pentru acreditări și verificarea listării.

## Bandă rapidă pentru remedieri urgente (eticheta `hotfix`)

Un PR etichetat `hotfix` omite matricea CI complexă (E2E cu 9 partiții, creșterea progresivă a acoperirii,
quality-gate, quality-extended) și păstrează verificările rapide, cu semnal puternic: build,
partițiile unitare, integrarea, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
și testul rapid de pornire din arhiva tar (`check:pack-boot`). Obiectiv: rezultat verde în ≤15min în loc de ~33min.

**Politica de acces — toate cele patru condiții sunt obligatorii (modelată după fluxurile de urgență Chromium/VS Code/Node):**

1. **Severitate**: producția este nefuncțională — un artefact publicat se blochează la pornire / o
   remediere de securitate / fiecare utilizator al versiunii este afectat. „Important” nu înseamnă „nefuncțional”.
2. **Autoritate**: numai proprietarul repository-ului aplică eticheta `hotfix`. Eticheta REPREZINTĂ
   aprobarea — nu se aplică niciodată pe cont propriu unui PR dintr-o campanie.
3. **Dovezi**: corpul PR-ului conține un link către ultima rulare complexă complet verde (suita pe care
   joburile omise ar valida-o din nou), plus testul remedierii care mai întâi eșuează, apoi trece.
4. **Domeniu**: exclusiv cherry-pick — remedierea minimă, fără refactorizări, fără modificări suplimentare.

Suprafața omisă de acoperire/creștere progresivă este validată din nou de următoarea rulare completă pe
ramura de release (stare verde continuă a release-ului) — banda omite AȘTEPTAREA, niciodată validarea.
Diferențele care conțin numai teste (toate fișierele sub `tests/`, niciunul sub `tests/e2e/`) omit automat matricea
E2E, fără nicio etichetă.

## Lista de verificare detaliată

### Pre-lansare

- [ ] Toate PRs vizate pentru această versiune sunt îmbinate cu `release/vX.Y.0`
- [ ] Toate articolele Linear/issue deschise pentru această versiune sunt închise sau împinse la următoarea etapă
- [ ] CI verde pe ramura `release/vX.Y.0`
- [ ] Nu există marcatori `TODO(release)` în cod: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Imagine de bază Docker `runtime-os` actualizată (în prezent `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versiune și jurnal de modificări

- [ ] Executați `/version-bump-cc <patch|minor|major>` ( abilitate de cod Claude )
  - Denivelări `package.json`, `electron/package.json`
  - Regenerează `CHANGELOG.md` din comiterile git de la ultima etichetă
  - Actualizează insignele README.md
- [ ] Examinați manual CHANGELOG.md și curățați mesajele de confirmare, dacă este necesar
- [ ] Asigurați-vă că cea mai recentă secțiune semver din `CHANGELOG.md` este egală cu versiunea `package.json`
- [ ] Păstrați `## [Unreleased]` ca prima secțiune de jurnal de modificări pentru lucrările viitoare
- [ ] Actualizarea `docs/openapi.yaml` → `info.version` trebuie să fie egală cu versiunea `package.json`

### Calitate cod

- [ ] `npm run lint` — 0 erori (avertismentele sunt preexistente)
- [ ] `npm run typecheck:core` — curat
- [ ] `npm run typecheck:noimplicit:core` — curat (strict)
- [ ] `npm run check:cycles:ratchet` — în plafonul `metrics.cycles` înghețat (bare `check:cycles` iese 1 pe orice ciclu, #15281)
- [ ] `npm run check:any-budget:t11` — în limita bugetului
- [ ] `npm run check:route-validation:t06` — curat
- [ ] `npm run check:node-runtime` — acceptat runtime floor îndeplinit (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` în `src/shared/utils/nodeRuntimeSupport.ts`; aliniat cu `package.json` `engines`)

### Testare

- [ ] `npm run test:unit` — trece
- [ ] `npm run test:vitest` — pass (server MCP, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 satisfied (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (dacă modificările atingeți DB / handlers)
- [ ] `npm run test:combo:matrix` — pass (matricea strategiei combo: dovedește deciziile de selecție a tuturor celor 22 de strategii publice de rutare în mod determinist; rulați când atingeți rutarea combinată, rezoluția strategiei sau logica de rezervă)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (fum în amonte închis; generează un instantaneu DB numai pentru citire de la VPS `root@192.168.0.15`; lovește furnizorii reali, costă credite; nu rulează niciodată în CI; sare în mod curat fără poartă)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 scenarii HTTP împotriva serverului `.15` live prin simplu Node ESM; necesită `ssh root@192.168.0.15`; creates/deletes numai combo `__live_test__*` ; lovește furnizorii reali; nu rulează niciodată în CI)
- [ ] `npm run test:e2e` — pass (modificări UI )
- [ ] `npm run test:protocols:e2e` — pass (modificări MCP/A2A )
- [ ] `npm run test:ecosystem` — trece

### Cârlige (validate Husky)

Cârligele Husky trăiesc în `.husky/` și rulează automat pe operațiunile git.

- **pre-angajare:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-împingere:** porți deterministe rapide — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (activat 2026-06-13). Exclude în mod intenționat `test:unit` (lent; acoperit de jobul CI `test-unit` ).
  - Rulați `npm run test:unit` manual înainte de a împinge ramurile de eliberare.

Dacă un cârlig eșuează: remediați problema de bază, nu ocoliți cu `--no-verify`.

### Comite convenționale

Toate comiterile legate de eliberare trebuie să urmeze formatul `type(scope): subject`.

**Tipuri valide:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Domenii valide:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator` `domain`, `authz`

Modificări de ruptură: adăugați `BREAKING CHANGE:` subsol sau `!` după domeniu (de exemplu, `feat(api)!: drop /v0`).

### Documentare

- [ ] `npm run check:docs-sync` trece (rulat automat prin pre-comitare)
- [ ] `npm run check:docs-all` trece. Avizul său `check:deprecated-versions` semnalează versiunile atribuite explicit lui OmniRoute (3.6.x și anterioare) și ignoră datele.
- [ ] `npm run check:env-doc-sync` iese 0 cod — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env contractul este intact
- [ ] `npm run check:doc-links` iese din 0 — fără referințe interne de reducere defalcate după restructurare
- [ ] `docs/architecture/ARCHITECTURE.md` revizuit pentru storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` revizuit pentru env var și drift operațional
- [ ] Dacă `.env.example` -a schimbat: `docs/reference/ENVIRONMENT.md` a fost actualizat
- [ ] Dacă noua caracteristică are un UI: `docs/guides/USER_GUIDE.md` îl menționează
- [ ] Dacă noua caracteristică are API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` actualizat
- [ ] Dacă noua caracteristică este un modul: `docs/<MODULE>.md` dedicat există
- [ ] Dacă se schimbă rupere: `docs/guides/TROUBLESHOOTING.md` are notă de migrare

### i18n

- [ ] `npm run i18n:check` iese din starea de traducere — (`.i18n-state.json`) în sincronizare cu documentele sursă (fără surse deplasate în modul strict; avertismentul în modul avertisment este acceptabil pentru retușările de ultimă oră a documentelor, dar ar trebui să fie 0 înainte de etichetare)
- [ ] `npm run i18n:check-ui-coverage` iese din 0 — în fiecare locație UI la sau peste pragul de acoperire de 80%
- [ ] `npm run i18n:sync-ui:dry` raportează 0 chei lipsă în toate cele 66 de locații țintă (fiecare localitate, cu excepția sursei `en` )
- [ ] Dacă documentele sursă în limba engleză s-au schimbat, rulați `npm run i18n:run` (necesită `OMNIROUTE_TRANSLATION_API_KEY` în `.env`) înainte de a eticheta
- [ ] Contribuțiile la traducere pot fi amânate la următoarea ediție dacă sunt minore (melodia în CHANGELOG)

### Migrații baze de date

- [ ] Dacă `src/lib/db/migrations/` are fișiere noi:
  - [ ] Fiecare migrare este idempotent (`CREATE TABLE IF NOT EXISTS`, etc.)
  - [ ] Migrații înglobate în tranzacții
  - [ ] Numerotate corect (fără lacune în succesiune)
- [ ] Testați la instalarea proaspătă: ștergeți `~/.omniroute/omniroute.db` și rulați `npm run dev`
- [ ] Testați instalarea existentă: faceți backup DB, rulați migrarea, verificați schema
- [ ] Fișierele WAL (`-wal`, `-shm`) sunt tratate corect dacă migrarea rescrie tabelele

### Catalog furnizor (validat Zod)

- [ ] Schema `src/shared/constants/providers.ts` Zod valabilă la momentul încărcării
  - [ ] Toți furnizorii au câmpuri obligatorii (`id`, `label`, `kind`, etc.)
  - [ ] `freeNote` oferit pentru noi furnizori gratuiti
  - [ ] Furnizorii OAuth au `oauthConfig` înregistrat în `src/lib/oauth/constants/oauth.ts`
- [ ] Dacă a fost adăugat un furnizor nou: executorul corespunzător în `open-sse/executors/`
- [ ] Dacă nu este format OpenAI: traducător în `open-sse/translator/`
- [ ] Modele înmatriculate în `open-sse/config/providerRegistry.ts`
- [ ] Teste unitare în clasificarea și rutarea furnizorilor de acoperire `tests/unit/`

### Desktop (Electron)

Dacă `electron/` a schimbat:

- [ ] `npm run electron:smoke:packaged` trece
- [ ] Build-uri testate pentru cel puțin unul dintre `:win`, `:mac`, `:linux`
- [ ] Certificatele de semnare a codului nu au expirat (dacă semnează)
- [ ] Versiunea `electron/package.json` se potrivește cu root `package.json`
- [ ] Indicatorul de canal de actualizare automată a fost actualizat dacă se lansează în `stable`

### Construiește aspectul

Depozitul folosește trei directoare de ieșire distincte — nu le amestecă niciodată:

| Director  | Scop                                                      | Urmărit?     |
| --------- | --------------------------------------------------------- | ------------ |
| `src/`    | Sursa aplicației (TypeScript / TSX)                       | Da           |
| `.build/` | Construiți intermediari — `next build` output (`distDir`) | Nu (ignorat) |
| `dist/`   | Pachet npm livrabil — asamblat de `assembleStandalone`    | Nu (ignorat) |

> **Nota operatorului:** directorul de imagini la distanță VPS rămâne `/usr/lib/node_modules/omniroute/app/`. Doar cel** in-repo** build output mutat (`app/` → `dist/`). Deploy skills rsync `dist/` contents în `app/` dir — la distanță nu sunt necesare modificări ale căii VPS.

**Flux unic:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Rulați NOT `npm run build` urmat de un `npm run build:cli` separat pentru deploy — use `npm run build:release` care face o reconstrucție curată + sentinel într-o singură comandă.

### Validarea artefactului

- [ ] `npm run build:release` reuseste si `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` sau alte reziduuri locale
- [ ] `dist/server.js` există după construcție
- [ ] Opțional pachet de fum local de rulare: `npm run dev:candidate -- validate` după ce `npm run dev:candidate -- build` pornește tarball-ul împachetat pe un `DATA_DIR` izolat și verifică `/api/health` + `/v1/models` (consultați [Contribuția Calea de Aur](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

### Etichetare și eliberare

- [ ] Executați `/generate-release-cc` ( abilitate de cod Claude ):
  - Creează eticheta `vX.Y.Z`
  - Împinge eticheta și ramură
  - Deschide GitHub Release cu corpul jurnalului de modificări
  - Atașează instalatorii Electron (dacă sunt construite)
- [ ] Sau manual:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Implementează

Abilitățile de implementare folosesc fluxul rsync light — no `npm pack`, no `npm i -g`:

- [ ] Utilizați abilitățile de implementare care se potrivesc țintei:
  - `/deploy-vps-local-cc` — local VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — ambele
- [ ] Înainte de implementare, confirmați `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Build trebuie să ruleze acolo unde `node_modules` este real (checkout principal sau `npm ci`'d worktree — NOT un worktree cu linkuri simbolice)
- [ ] Instanță implementată pentru testul de fum:
  - Deschideți `/dashboard/health` → verificați șirul versiunii se potrivește cu versiunea
  - Rulați o solicitare `/v1/chat/completions` împotriva unui furnizor cunoscut
  - Verificați că `/api/monitoring/health` returnează întrerupătoarele `CLOSED`
  - Confirmați răspunsul transporturilor MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### După lansare

- [ ] Executați `/capture-release-evidences-cc` ( abilitate de cod Claude )
  - Captează WebP screenshots/recordings de noi funcții
  - Se atașează la note de lansare / postare de blog
- [ ] Actualizați GitHub Discuții / Discord cu anunț de lansare
- [ ] Deschideți reperul pentru următoarea versiune
- [ ] Dacă este critic: fixați discuția sau postați în `news.json` pentru bannerul în aplicație

### Poartă publică de lansare radar

Anunțul Radar este comis în mod intenționat cu `active: false`. Activarea este o schimbare separată după ce fiecare element de mai jos este evidențiat:

- [ ] Toate PRs radar stivuite sunt îmbinate, iar vârful de eliberare CI este verde
- [ ] Implementați și confirmați că ecranele radar sunt vizibile în mod prestabilit, iar sincronizarea feedurilor rămâne inactivă până la înscriere
- [ ] Fumați `GET /planos`, `/termos`, `/privacidade` și `/reembolso` pe gazda Radar numită
- [ ] Operatorul de înregistrare identity/contact/address și revizuirea juridică aprobată de proprietar în serviciul privat
- [ ] Exercise Stripe Checkout și webhook-ul semnat numai în modul de testare
- [ ] Exersați o livrare de e-mail tranzacțională criptată cu sender/domain aprobat
- [ ] Demonstrați restaurarea de rezervă și o cercetare supravegheată, limitată de buget
- [ ] Aprobați politica de revizuire BRL/PIX înainte de a accepta dovezile donației
- [ ] Activați Google Checkout numai după porțile precedente, apoi activați noul `news.json` ID
- [ ] Verificați că bannerul Acasă folosește o copie localizată și un nou ID reapare după ce un ID mai vechi este respins

## Teste de fum pentru serviciile încorporate (v3.8.4+)

Înainte de a publica orice versiune care include modificări ale serviciilor încorporate, verificați:

### Pornire cu bază de date nouă (detectează coliziunile migrărilor — adăugat după remedierea rapidă v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — așteptați 10 s pentru pornire
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` returnează `"9router"` (NU 404, NU 500). Confirmă că migrarea `071_services.sql` a fost aplicată și rândul a fost inserat.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` returnează 3 rânduri.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` returnează 2 rânduri (validează aplicarea migrării `070_webhooks_kind_metadata.sql`).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` trece — protejează împotriva coliziunilor viitoare.

### 9Router

- [ ] `POST /api/services/9router/install` returnează 200 cu `installedVersion` în mai puțin de 2 min
- [ ] `POST /api/services/9router/start` returnează 200 și `state: "running"` în mai puțin de 30 s
- [ ] `GET /api/services/9router/status` raportează `health: "healthy"`
- [ ] `POST /v1/chat/completions` cu `"model": "9router/auto/..."` returnează 200 (rutare integrală prin 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` redă interfața nativă 9Router în interiorul proxy-ului (fără iframe direct către `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` returnează `{ keyRotated: true }`, iar serviciul repornește fără probleme
- [ ] `POST /api/services/9router/stop` returnează 200 și `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` returnează un flux SSE cu un eveniment `snapshot` care conține linii recente
- [ ] Instalarea într-un mediu fără `npm` în PATH returnează 500 cu un mesaj de eroare clar (fără urmărirea stivei)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` returnează 200 în mai puțin de 2 min
- [ ] `POST /api/services/cliproxy/start` returnează 200 și `state: "running"` în mai puțin de 30 s
- [ ] `GET /api/services/cliproxy/status` raportează `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` returnează 200 și `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` returnează un flux SSE

### Regresie de securitate

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` returnează `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` returnează `403 LOCAL_ONLY`
- [ ] Răspunsurile de eroare de la `/api/services/*` nu conțin `err.stack` sau căi absolute către fișiere

## Verificări pentru v3.8.0+

Înainte de a publica orice versiune v3.8.x, verificați și următoarele elemente:

- [ ] `omniroute --tray` pornește pe macOS (systray2 instalat în `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` pornește pe Linux (necesită DISPLAY; eroare gestionată elegant dacă nu este setată)
- [ ] `omniroute --tray` pornește pe Windows (PowerShell NotifyIcon, fără fișiere binare suplimentare)
- [ ] `omniroute config tray enable` creează intrarea de pornire automată; dezactivarea o elimină
- [ ] `npm install -g omniroute@<this-version>` rulează postinstall fără ieșire fatală
- [ ] Calea de actualizare păstrează dependențele opționale: `omniroute update --apply` și actualizatorul automat
      rulează `npm install -g … --include=optional`, astfel încât `optionalDependencies` (better-sqlite3,
      keytar, tls-client și stiva SLM llmlingua: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) să supraviețuiască unei actualizări. Nivelul SLM ultra `modelPath` necesită și modelul
      tinybert, descărcat automat în `${DATA_DIR}/models/llmlingua` la prima utilizare. Postinstall
      (`scripts/build/colocateOptionals.mjs`) amplasează apoi împreună în `dist/node_modules` ansamblul dependențelor opționale SLM,
      astfel încât worker-ul să rezolve o SINGURĂ instanță `@huggingface/transformers` ^4.2.0
      — urma autonomă include numai transformers, nu și dependențele opționale importate dinamic,
      astfel încât, fără această măsură, worker-ul ar încărca llmlingua-2 folosind transformers din rădăcină,
      iar nivelul SLM ar eșua silențios în modul permisiv.
- [ ] `omniroute status` funcționează fără `.env` (calea tokenului CLI, numai loopback)
- [ ] `curl http://localhost:20128/api/shutdown` returnează 401 (rută protejată permanent)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` returnează 401 (protecție loopback)
- [ ] La prima rulare, runtime-ul SQLite este rezolvat la `bundled` (fișierul binar inclus este valid pentru platformă)
- [ ] Runtime-ul SQLite revine la `runtime` când `node_modules/better-sqlite3` este șters
- [ ] Filtrul MCP inteligent comprimă ieșirea reală `playwright-mcp browser_snapshot` (reducere ≥50%)
- [ ] Toate cele 10 fișiere `skills/omniroute*/SKILL.md` pot fi accesate public printr-un URL GitHub raw
- [ ] Expertul de integrare afișează pasul de prezentare a nivelurilor „Cum funcționează” la configurarea inițială
- [ ] Widgetul de acoperire a nivelurilor din panoul principal afișează numărul elementelor configurate/active

---

## 3.9.0 LTS cut (repetată în 3.8.58)

După v3.8.59, următoarea versiune este 3.9.0, iar vârful său devine două ramuri cu viață lungă: `stable/v3` (linia v3 LTS, npm `latest`) și `develop` (v4, crescută la 4.0.0, npm `nightly`). Modelul branch/channel, forward-portul și etichetele sunt în [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; planul este în [ROADMAP](../../ROADMAP.md) (Faza 3). Tăierea rulează o dată; 3.8.58 îl repetă cap la cap pe o furcă, iar 3.8.59 se închide cu [lista de verificare GO/NO-GO](./LTS_GO_NO_GO.md).

### Funcționare uscată (numai citire, în siguranță în orice moment)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` nu execută nimic: citește git și `gh` și tipărește întreaga secvență — precondiții (sursa se rezolvă, depozitul sursă are istoric complet — o clonă superficială nu poate împinge `stable/v3`, partea care primește respinge pachetul la primul părinte altoit, deci tăiat dintr-o clonă completă sau versiunea anterioară `git fetch --unshallow origin` este prima —, eticheta anterioară `package.json` există Problema `release-freeze` este deschisă, nicio problemă `Release branch not green` deschisă pe o ramură de lansare existentă — o ramură care nu există raportează `?` necunoscut, niciodată verde — omni-queue aterizează lansarea PRs (G11: `config/merge-queue/config.json` valid, `bases` său gestionează ramura de lansare, `mode` `live`, eticheta ei există încă și regulile de blocare- `release/*` ) `stable/v3` și `develop` nu există încă), cei doi pași de ramificație, care declanșează fluxul de lucru inactiv și condițiile `if:` devin adevărate (și care rămân blocate de o variabilă de depozit sau fixate în depozitul canonic), dist-tag-urile așteptate (`latest` → 3.9.0, `next` și `nightly` empty) și rollback-ul. Ieșire `0` = `RESULT: READY`, `1` = o condiție preliminară de blocare eșuată (`✗`), eroare de utilizare `2` =. `--advisory <id,...>` downgrade o verificare la un avertisment (`!`) fără a o ascunde.

Rulați secvența tăieturii reale în timp ce înghețarea versiunii 3.9.0 este încă deschisă — ramurile sunt create după etichetă și înainte ca Faza 12c să ridice înghețarea.

### 3.8.58 repetiție (doar furcă)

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

Comitarea bump de dezvoltare este construită cu git plumbing (nu este atins niciun arbore de lucru) și creează aceleași cinci fișiere ca și un commit de ciclu deschis: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` și `docs/openapi.yaml`. Secțiunea `[4.0.0]` CHANGELOG și oglinzile sale i18n sunt deschise pe `develop` după aceea, înainte de primul său PR. Scriptul nu se schimbă niciodată npm dist-tags — le repetă pe un pachet scratch.

### Artefact de previzualizare PR (construiți o dată, promovați aceiași octeți)

`.github/workflows/preview-artifact.yml` construiește un tarball de producție dintr-un cap PR și validează exact acea construcție (#8084 slice (a)). Numai PRs din același depozit; nimic nu este publicat.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Executarea face `npm ci`, `npm run build:release`, `npm run check:pack-artifact`, împachetează tarball-ul, rulează `npm run check:pack-boot` (secrete false, director de date efemere), reambalează și eșuează `scripts/release/artifact-identity.mjs` cu excepția cazului în care digest-ul este identic, apoi înregistrează `artifact-identity.json` (head SHA, base SHA, lockfile hash, platform, arch, build policy, node ABI— ) și atestă tarball-ul într-o lucrare separată. Promovarea unei previzualizări înseamnă instalarea tarball-ului: niciodată nu reconstruiți din sursă.

### Tăierea (3.9.0, după GO)

1. GO înregistrată în [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` imprimă `RESULT: READY`.
3. Creați ramurile pe `origin` manual cu comenzile the dry-run prints — scriptul refuză să împingă la `origin`. Pentru a reutiliza un commit de dezvoltare revizuit, rulați mai întâi repetiția `--execute` pe vârful 3.9.0 pe furca; imprimă ambele SHAs și aceleași comiteri pot fi împinse:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Protejați `stable/v3` și `develop` (seturile de reguli + merge queue) înainte ca primul PR să aterizeze.
5. Fluxurile de lucru latente se activează în funcție de existența ramurilor: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) și `nightly-v4-build.yml` (builds `develop`). Înainte de lansare, setați secretul depozitului `secrets.FORWARD_PORT_TOKEN` (deci CI rulează pe forward-port PRs); publicarea nocturnă rămâne dezactivată până când proprietarul setează variabila de depozit `vars.NIGHTLY_PUBLISH` la `true` și npm Trusted Publishing acceptă `nightly-v4-build.yml`. Rezoluția canalului este `scripts/release/dist-tag.mjs`, același rezolutor pe care îl folosește `npm-publish.yml`.
6. Verificați canalele: `npm view omniroute dist-tags --json` arată `latest` = 3.9.0 și nu `next` / `nightly` până la publicarea v4.
7. Rollback, dacă este necesar: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` și `npm dist-tag add omniroute@3.8.59 latest`.

---

## Revenire la versiunea anterioară

Dacă versiunea lansată are o problemă critică:

1. `gh release edit vX.Y.Z --prerelease` (o marchează ca nefiind cea mai recentă)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (doar dacă nu a fost încă adoptată de utilizatori)
3. Sau: remediere rapidă pe `release/vX.Y.0` → versiune patch `vX.Y.(Z+1)`
4. Comunicați imediat în GitHub Discussions și pe Discord

## Reguli stricte

- Nu faceți niciodată commit direct în `main`
- Nu utilizați niciodată `git push --force` pentru ramurile `main` sau `release/*`
- Nu omiteți niciodată hook-urile Husky (`--no-verify`)
- Nu includeți niciodată în commit secrete, credențiale sau fișiere `.env`
- Acoperirea trebuie să rămână ≥60/60/60/60 (instrucțiuni/linii/funcții/ramuri)
- Includeți sau actualizați întotdeauna testele atunci când modificați codul de producție din `src/`, `open-sse/`, `electron/` sau `bin/`

## Verificarea automată a sincronizării

Rulați local verificarea de sincronizare a documentației înainte de a deschide un PR:

```bash
npm run check:docs-sync
```

CI rulează, de asemenea, această verificare în `.github/workflows/ci.yml` (sarcina de linting).
