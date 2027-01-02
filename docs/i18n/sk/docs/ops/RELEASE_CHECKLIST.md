# Release Checklist (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Zjednodušený tok uvoľňovania, ktorý využíva zručnosti Claude Code pre automatizáciu.
>
> **Medzi vydaniami ponechajte queue/branch zelenú:** pozri [RELEASE_GREEN.md](./RELEASE_GREEN.md) ( rodina `/green-prs` + `npm run check:release-green` + `/babysit` + za noc). Spustenie tohto pravidelne — a najmä** predtým** tento kontrolný zoznam — robí spustenie PR zeleným.

## V skratke

```bash
# 1. Zvýšte verziu + vygenerujte CHANGELOG (zručnosť)
/version-bump-cc patch    # alebo minor/major

# 2. Spustite lokálne kontrolu kvality
npm run check              # lintovanie + testy
npm run test:coverage      # úplná kontrola pokrytia (60/60/60/60)

# 3. Zostavte a vykonajte základný test
npm run build
npm run test:e2e           # voliteľné, ale odporúčané

# 4. Vygenerujte vydanie (zručnosť)
/generate-release-cc

# 5. Nasaďte (zručnosť)
/deploy-vps-both-cc        # alebo akamai-cc / local-cc

# 6. Zachyťte dôkazy o vydaní (zručnosť)
/capture-release-evidences-cc
```

## npm Trusted Publishing (predvolené od verzie 3.8.51) — inscenované na požiadanie, priamo ako záložný

`npm-publish.yml` zverejňuje prostredníctvom** npm Trusted Publishing (OIDC)** predvolene: úloha `stage-npm` (hostená githubom) vymení id-token GitHub za krátkodobé poverenie npm pre toto spustenie — žiadny token npm s dlhou životnosťou v tajomstvách úložiska, bez výzvy 2FA, priložený pôvod. To je obídenie sankcií npm teraz, keď sa tokeny, ktoré preskočia 2FA, vyraďujú; obnovuje plne automatický tok, ktorý mal projekt až do verzie 3.8.48 pri zachovaní záruky WS1.3 (uniknutý token nemôže publikovať sám — neexistuje žiadny token).

**Jednorazové nastavenie (vlastník):** npmjs.com → balík `omniroute` → Nastavenia → _Trusted Publisher_ → GitHub: vlastník `diegosouzapw`, repo `OmniRoute`, pracovný postup `npm-publish.yml` (prostredie: žiadne). Kým to neexistuje, automatický krok zlyhá so `ENEEDAUTH`: opätovné odoslanie so `publish_mode=staged` (nižšie) alebo `direct`.

**Povinné pred každou značkou:** odoslanie `npm-publish.yml` so `dry_run=true` pri konečnom odovzdaní. Vytvára, balí, zavádza a inštaluje tarball tak, ako to robí publikovanie, bez publikovania; súhrn behu zaznamenáva SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Zelená** znamená `publish` a každý úsek `validate-npm-install` bol úspešný a úlohy publikovania boli preskočené.
- **Červená** znamená žiadny štítok: opravte uvoľňovaciu vetvu a nacvičte novú hlavu.
- Skúšajte znova, keď sa odoslaný súbor od skúšky zmenil alebo keď je starší ako 24 hodín: `npm install` rieši rozsahy závislostí v deň, keď beží.
- Značka prejde na odovzdanie `main`. Spustite `git fetch origin main`. Ak `git diff --name-only <rehearsed commit> origin/main` uvádza súbor, ktorý sa dodáva, nacvičte aj `main` (`--ref main`).

### Postupné publikovanie (na požiadanie — `publish_mode=staged`)

Pracovný postup npm-publish už nezverejňuje priamo: spustí zbalený tarball (`check:pack-boot`) a potom spustí `npm stage publish` — pričom presné bajty sú zaparkované v registri,** nie je možné nainštalovať** kým vlastník neschváli. Ľudská brána 2FA sa presunula k dôkazu AFTER, nie pred ním.

**Tok vlastníkov po tom, čo sa pracovný postup zmení na zelenú:**

1. `npm stage list omniroute` — nájsť ID štádia (vytlačené aj v súhrne pracovného postupu).
2. Overte rozložené bajty (odporúča sa): `npm stage download <id>`, potom nainštalujte stiahnutý tarball do dočasnej predpony a spustite ho (`npm run check:pack-boot` automatizuje rovnaký balík → install → bootovací verdikt v CI).
3. `npm stage approve <id>` — výzva 2FA IS zverejnenie. `npm stage reject <id>` zahodí.
4. Sieť po zverejnení: overovateľ po zverejnení (WS1.4 plánu v3.8.49) nainštaluje zverejnenú verziu z verejného registra do čistého kontajnera a spustí ju.

**Núdzové riešenie:** `workflow_dispatch` s `publish_mode=direct` obnoví dedičstvo okamžitého `npm publish` (použite iba v prípade, že sa samotné inscenovanie správa nesprávne; zaznamenajte dôvod).

**Jednorazové kalenie (majiteľ, npmjs.com):** nakonfigurujte dôveryhodného vydavateľa pre `omniroute` v režime iba pre štádium, takže uniknutý token s dlhou životnosťou nemôže `npm publish` priamo odkiaľkoľvek — CI môže iba štádium; iba 2FA vydania vlastníka.

**Príručka zlomených artefaktov (nezmenená):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` ako predvolený reflex (minúty, reverzibilné); `npm unpublish` iba v okne 72h/no-dependents a nikdy nie ako prvý ťah. Docker: nikdy neprepisujte značku verzie — rollback je presmerovanie `latest` na posledný dobrý súhrn.

**Docker Hub `latest` (vyžaduje sa pri každom stabilnom zverejnení SemVer ):** pracovný postup `docker-publish` musí označiť** oboje** `X.Y.Z` a keď `should-promote-latest.sh` súhlasí, toto je najvyššia stabilná SemVer, `:latest` s** rovnaký digest** . Po vykonaní úlohy: Hub `latest` digest sa rovná novému SemVer digest a `last_updated` presunutý. Nenechávajte `:latest` na staršej zostave, kým poznámky k vydaniu hovoria o opravách, ktoré existujú iba na git. Rýchle spustenie vytvárania použite `:latest`; GitOps by mal naďalej pripínať `X.Y.Z`. Pozrite si [kanály vydania Docker](../guides/DOCKER_GUIDE.md#release-channels) a #10317.

**Úložisko organizácie Docker Hub (`cheaperinference/omniroute`):** Docker Hub nemôže presúvať úložisko medzi mennými priestormi, takže `diegosouzapw/omniroute` uchováva svoju históriu sťahovania a každé vydanie a úloha `mirror-org-dockerhub` `docker-publish` skopíruje každú vydanú verziu (a `:latest` pri povýšení) zo `ghcr.io/cheaper-inference/omniroute` do organizačného úložiska. Potrebuje tajomstvá `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; bez nich úloha zostane zelená s upozornením „Docker Hub org mirror skipped“ a ostatné registre sa zverejnia normálne. Ak chcete neskôr zverejniť vydanú verziu, spustite** Akcie → Zrkadliť obrázok Docker do Docker Hub org → Spustiť pracovný postup** s `version=X.Y.Z` (a `promote_latest` pre najvyššiu stabilnú verziu): skopíruje existujúce obrázky, bez prestavby. Prehľad Docker centra tohto úložiska je nastavený ručne: API ktorý ho upravuje, odmieta prístupové tokeny organizácie. Prilepte obsah `deploy/dockerhub/README.md`, rovnakého súboru, aký odosiela pracovný postup publikovania do `diegosouzapw/omniroute`.

Rovnaký pracovný postup tiež skopíruje každé vydanie do staršieho balíka GHCR `ghcr.io/diegosouzapw/omniroute` do 30. 6. 2027, takže inštalácie, ktoré sú k nemu stále pripojené, sa neustále aktualizujú; jeho index nesie popis "presunuté do `ghcr.io/cheaper-inference/omniroute`". Potrebuje tajomstvo `GHCR_LEGACY_TOKEN` (klasický osobný prístupový token `diegosouzapw` s `write:packages`); bez toho táto úloha preskočí s upozornením „Preskočené zrkadlo GHCR “.

### Obrázok kandidáta na zmrazené vydanie

`docker-publish` preskočí push do vetvy vydania, keď prestane byť predvolenou vetvou. Pred značkovaním spustite manuálne** obrázok kandidáta Docker** s `ref` nastaveným na vetvu zmrazeného vydania alebo úplné odovzdanie SHA. Pracovný postup vytvorí obrázok, otestuje prihlásenie a prístupové kľúče a predvolene uchováva obrázok ako artefakt na 3 dni bez toho, aby ho zverejnil.

### Obrázok DigitalOcean Marketplace

Keď pracovný postup dosiahne predvolenú vetvu, [pracovný postup obrázkov DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) môže nasledovať úspešne** Publikovať na Docker Hub** bežať na stabilnú značku. Premenná úložiska `DO_MARKETPLACE_AUTO` sa predvolene odošle manuálne iba vtedy, keď je deaktivovaná alebo `off`. Použite `build` pre snímku a HTTPS dymový test alebo `submit` tiež odošlite testovanú snímku na kontrolu. Automaticky spúšťa preskočenie verzií s existujúcou snímkou.

Manuálne odošlite s uvoľnenou verziou na opätovné zostavenie. Predvolené zostavy `submit=false` a dymové testy; `submit=true` tiež odovzdá. Oba spúšťače vyžadujú zhodné súhrny pre značku uvoľnenia a `cheaperinference/omniroute:latest`. Poverenia a overenie záznamu nájdete v [súprave obrázkov](../../deploy/digitalocean/README.md).

## Zrýchlený režim pre hotfixy (štítok `hotfix`)

PR označený štítkom `hotfix` preskočí rozsiahlu maticu CI (9-dielne E2E, sprísňovanie pokrytia,
quality-gate, quality-extended) a ponechá rýchle kontroly s vysokou výpovednou hodnotou: zostavenie,
diely jednotkových testov, integráciu, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
a boot-smoke test tarballu (`check:pack-boot`). Cieľ: zelený výsledok do ≤15 min namiesto ~33 min.

**Podmienky vstupu — vyžadujú sa všetky štyri (podľa vzoru núdzových režimov Chromium/VS Code/Node):**

1. **Závažnosť**: produkcia je nefunkčná — publikovaný artefakt zlyhá pri spustení /
   bezpečnostná oprava / problém sa týka každého používateľa vydania. „Dôležité“ neznamená „nefunkčné“.
2. **Oprávnenie**: štítok `hotfix` môže pridať iba vlastník repozitára. Samotný štítok JE
   schválením — na PR v rámci kampane ho nikdy nepridávajte sami.
3. **Dôkazy**: telo PR odkazuje na predchádzajúci úplne zelený rozsiahly beh (sadu, ktorú
   by preskočené úlohy opätovne overili) a tiež na test samotnej opravy, ktorý najprv zlyhá a potom prejde.
4. **Rozsah**: výhradne cherry-pick — iba minimálna oprava, bez refaktoringu a sprievodných zmien.

Preskočené pokrytie a sprísňovanie sa opätovne overia pri nasledujúcom úplnom behu na
release vetve (nepretržite zelené vydanie) — tento režim preskakuje ČAKANIE, nikdy nie overenie.
Zmeny týkajúce sa iba testov (všetky súbory pod `tests/`, žiadne pod `tests/e2e/`) preskočia maticu E2E
automaticky bez akéhokoľvek štítku.

## Podrobný kontrolný zoznam

### Predbežné vydanie

- [ ] Všetky PRs zacielené na toto vydanie sú zlúčené do `release/vX.Y.0`
- [ ] Všetky otvorené položky Linear/issue pre túto verziu sú zatvorené alebo posunuté na ďalší míľnik
- [ ] CI zelená na vetve `release/vX.Y.0`
- [ ] V kóde nie sú žiadne značky `TODO(release)` : `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` základný obrázok aktuálny (aktuálne `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Verzia a denník zmien

- [ ] Spustiť `/version-bump-cc <patch|minor|major>` (zručnosť Claude Code )
  - Nárazy `package.json`, `electron/package.json`
  - Regeneruje `CHANGELOG.md` z git commitov od poslednej značky
  - Aktualizuje odznaky README.md
- [ ] Manuálne skontrolujte CHANGELOG.md a v prípade potreby vyčistite správy odovzdania
- [ ] Uistite sa, že najnovšia sekcia semver v `CHANGELOG.md` sa rovná verzii `package.json`
- [ ] Ponechajte `## [Unreleased]` ako prvú sekciu changelogu pre nadchádzajúcu prácu
- [ ] Aktualizácia `docs/openapi.yaml` → `info.version` sa musí rovnať verzii `package.json`

### Kvalita kódu

- [ ] `npm run lint` — 0 chýb (upozornenia už existujú)
- [ ] `npm run typecheck:core` — čistý
- [ ] `npm run typecheck:noimplicit:core` — čistý (prísny)
- [ ] `npm run check:cycles:ratchet` — v rámci zmrazeného stropu `metrics.cycles` (holé `check:cycles` končí 1 v akomkoľvek cykle, #15281)
- [ ] `npm run check:any-budget:t11` — v rámci rozpočtu
- [ ] `npm run check:route-validation:t06` — čistý
- [ ] `npm run check:node-runtime` — podporované minimum runtime splnené (`>=22.22.2 <23`, `>=24.0.0 <27`, za `SUPPORTED_NODE_RANGE` v `src/shared/utils/nodeRuntimeSupport.ts`; zarovnané s `package.json` `engines`)

### Testovanie

- [ ] `npm run test:unit` — prejsť
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — brána 60/60/60/60 splnená (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (ak sa zmení, dotknite sa DB / handlerov)
- [ ] `npm run test:combo:matrix` — pass (matica kombinovanej stratégie: deterministicky preukazuje rozhodnutia o výbere všetkých 22 stratégií verejného smerovania; spustí sa, keď sa dotknete kombinovaného smerovania, riešenia stratégie alebo záložnej logiky)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (gated real-upstream smoke; získava snímku DB len na čítanie zo VPS `root@192.168.0.15`; zasiahne skutočných poskytovateľov, stojí kredity; nikdy sa nespustí v CI; preskočí čisto bez brány)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 scenárov HTTP proti živému `.15` serveru cez obyčajný uzol ESM; vyžaduje `ssh root@192.168.0.15`; creates/deletes iba `__live_test__*` kombá; zasiahne skutočných poskytovateľov; nikdy sa nespustí v CI)
- [ ] `npm run test:e2e` — pass (UI zmeny)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A zmeny)
- [ ] `npm run test:ecosystem` — prejsť

### Háčiky (overené Husky)

Husky hooks žijú v `.husky/` a spúšťajú sa automaticky pri operáciách git.

- **vopred sa zaviazať:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **predtlačenie:** rýchle deterministické brány — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktivované 2026-06-13). Zámerne vylučuje `test:unit` (pomalé; pokryté úlohou CI `test-unit` ).
  - Pred stlačením uvoľňovacích vetiev spustite `npm run test:unit` manuálne.

Ak háčik zlyhá: opravte základný problém, neobíďte ho pomocou `--no-verify`.

### Konvenčné záväzky

Všetky odovzdania viazané na vydanie musia mať formát `type(scope): subject`.

**Platné typy:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Platné rozsahy:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`

Prerušenie zmien: pridajte pätu `BREAKING CHANGE:` alebo `!` za rozsah (napr. `feat(api)!: drop /v0`).

### Dokumentácia

- [ ] `npm run check:docs-sync` passy (automatické spustenie predbežným potvrdením)
- [ ] `npm run check:docs-all` prechádza. Jeho poradný znak `check:deprecated-versions` označuje verzie výslovne priradené k OmniRoute (3.6.xa staršie) a ignoruje dátumy.
- [ ] `npm run check:env-doc-sync` výstupy 0 — kód ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env zmluva je nedotknutá
- [ ] `npm run check:doc-links` končí 0 — žiadne nefunkčné interné referencie znižovania po reštrukturalizácii
- [ ] `docs/architecture/ARCHITECTURE.md` recenzované na storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` recenzovaný pre env var a operačný drift
- [ ] Ak sa `.env.example` zmenil: `docs/reference/ENVIRONMENT.md` aktualizované
- [ ] Ak má nová funkcia UI: `docs/guides/USER_GUIDE.md` ju spomína
- [ ] Ak má nová funkcia API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` aktualizované
- [ ] Ak je novou funkciou modul: existuje vyhradený `docs/<MODULE>.md`
- [ ] Ak dôjde k zmene: `docs/guides/TROUBLESHOOTING.md` má poznámku o migrácii

### i18n

- [ ] `npm run i18n:check` ukončí 0 stav prekladu — (`.i18n-state.json`) v synchronizácii so zdrojovými dokumentmi (žiadne posunuté zdroje v prísnom režime; upozornenie v režime varovania je prijateľné pre úpravy dokumentov na poslednú chvíľu, ale pred označením by malo byť 0)
- [ ] `npm run i18n:check-ui-coverage` opustí 0 — každé miestne UI na úrovni 80 % pokrytia alebo nad ňou
- [ ] `npm run i18n:sync-ui:dry` hlási 0 chýbajúcich kľúčov vo všetkých 66 cieľových lokalitách (každé miestne nastavenie okrem zdroja `en` )
- [ ] Ak sa zdrojové anglické dokumenty zmenili, pred označením spustite `npm run i18n:run` (vyžaduje `OMNIROUTE_TRANSLATION_API_KEY` v `.env`).
- [ ] Prekladové príspevky môžu byť odložené do ďalšieho vydania, ak sú menšie (stopa v CHANGELOG)

### Migrácie databáz

- [ ] Ak má `src/lib/db/migrations/` nové súbory:
  - [ ] Každá migrácia je idempotentná (`CREATE TABLE IF NOT EXISTS` atď.)
  - [ ] Migrácie zabalené do transakcií
  - [ ] Správne očíslované (žiadne medzery v poradí)
- [ ] Otestujte novú inštaláciu: odstráňte `~/.omniroute/omniroute.db` a spustite `npm run dev`
- [ ] Otestujte existujúcu inštaláciu: zálohujte DB, spustite migráciu, overte schému
- [ ] WAL súbory (`-wal`, `-shm`) spracované správne, ak migrácia prepíše tabuľky

### Katalóg poskytovateľa (overené Zod)

- [ ] schéma `src/shared/constants/providers.ts` Zod platná v čase načítania
  - [ ] Všetci poskytovatelia majú povinné polia (`id`, `label`, `kind` atď.)
  - [ ] `freeNote` poskytovaná pre nových bezplatných poskytovateľov
  - [ ] poskytovatelia OAuth majú `oauthConfig` zaregistrovaný v `src/lib/oauth/constants/oauth.ts`
- [ ] Ak bol pridaný nový poskytovateľ: zodpovedajúci exekútor v `open-sse/executors/`
- [ ] Ak nie je formát OpenAI: prekladač v `open-sse/translator/`
- [ ] Modely registrované v `open-sse/config/providerRegistry.ts`
- [ ] Jednotkové testy v `tests/unit/` pokrývajú klasifikáciu a smerovanie poskytovateľov

### Desktop (Electron)

Ak sa `electron/` zmenil:

- [ ] `npm run electron:smoke:packaged` prechádza
- [ ] Zostavy testované aspoň na jeden z `:win`, `:mac`, `:linux`
- [ ] Platnosť certifikátov na podpis kódu nevypršala (ak sa podpisujete)
- [ ] Verzia `electron/package.json` sa zhoduje s koreňovým `package.json`
- [ ] Ukazovateľ kanála automatickej aktualizácie sa aktualizuje pri uvoľnení do `stable`

### Rozloženie zostavy

Úložisko používa tri odlišné výstupné adresáre — ich nikdy nemiešajú:

| Adresár   | Účel                                                                | Sledované?       |
| --------- | ------------------------------------------------------------------- | ---------------- |
| `src/`    | Zdroj aplikácie (TypeScript / TSX)                                  | áno              |
| `.build/` | Zostavte medziprodukty — `next build` výstup (`distDir`)            | Nie (ignorované) |
| `dist/`   | Odoslateľný balík npm — zostavený spoločnosťou `assembleStandalone` | Nie (ignorované) |

> **Poznámka operátora:** vzdialený adresár obrázkov VPS zostáva `/usr/lib/node_modules/omniroute/app/`. Iba ten** in-repo** výstup zostavy sa presunul (`app/` → `dist/`). Zručnosti nasadenia rsync obsah `dist/` do vzdialeného adresára `app/` — nie sú potrebné žiadne zmeny cesty VPS.

**Postup jednej zostavy:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Spustite NOT `npm run build` nasledované samostatným `npm run build:cli` na nasadenie — použite `npm run build:release` ktoré vykoná čisté prebudovanie + sentinelu v jednom príkaze.

### Overenie artefaktov

- [ ] `npm run build:release` uspeje a `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, alebo iné lokálne zvyšky
- [ ] `dist/server.js` existuje po zostavení
- [ ] Voliteľné miestne zabalené-runtime dym: `npm run dev:candidate -- validate` potom, čo `npm run dev:candidate -- build` spustí zbalený tarball na izolovanom `DATA_DIR` a skontroluje `/api/health` + `/v1/models` (pozri [Príspevok Zlatá cesta](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Označenie a uvoľnenie

- [ ] Pred zlúčením vydania PR: každá časť z** overenie inštalácie Docker** podarilo na hlavu. Zatvorením PR sa zrušia behy, ktoré má stále zaradené alebo prebiehajú
- [ ] Pred značkou: skúška `npm-publish.yml` (`dry_run=true`) je zelená pre značku odovzdania ( [podrobnosti](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Na hlave vydania PR úlohy `Lint`, `Build` a `Unit Tests` skončili ako `success`. `Gate / CI` prechádza aj vtedy, keď boli preskočené
- [ ] Po zlúčení spustite `git fetch origin main` a porovnajte súbory: `git diff --name-only <release PR head> origin/main`. Žiadny výstup znamená, že `main` má rovnaké súbory ako PR. Pred tagom počkajte na každú úlohu spustenia `main`, pretože niektoré bežia iba tam, ako napríklad `Ecosystem E2E` a `Electron Package Smoke`. Výnimkou sú `Unit Tests`, ktoré už odovzdali PR, a úlohy, ktoré ich potrebujú: `Coverage`, `SonarQube`, `Gate / CI` a `CI Dashboard`. Prečítajte si ich, keď sa beh skončí. Červená úloha zastaví značku, kým ju niekto neprečíta. Akýkoľvek výstup znamená čakanie na celý beh. Tak či onak, skúška npm a vyššie uvedené inštalácie Docker zostávajú vyžadované
- [ ] Spustiť `/generate-release-cc` (zručnosť Claude Code ):
  - Vytvorí značku `vX.Y.Z`
  - Tlačí značku a vetvu
  - Otvorí GitHub Release s telom changelogu
  - Pripája inštalačné programy Electron (ak sú vytvorené)

Štatistiky vydania pochádzajú z tagu `CHANGELOG.md`, takže pred tagovaním skontrolujte jeho súčty. Orgán navrhnutý pred posledným zmierením môže mať aj iné hodnoty. Vykreslite oba súbory spolu** po označení** a zastaviť, ak vykresľovanie zlyhá. Celá účtovná kniha môže prekročiť limit 125 000 znakov pre telo GitHub, takže ide do prílohy a telo uchováva upravený návrh s označenými štatistikami.

- [ ] Alebo ručne:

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

Tretím argumentom je upravený návrh Markdown: poznámky k aktualizácii, zvýraznenia a poďakovanie. Bez neho má telo iba označené štatistiky a ukazovateľ na prílohu.

Použite nový výstupný adresár. Návrh musí obsahovať jednu sekciu `Release by the numbers` s oboma riadkami prispievateľov. Ak je prítomný jeho susedný štítok `Entries by type`, musí za ním nasledovať jeho tabuľka. Renderer nahradí vygenerované tabuľky označenou verziou a ponechá okolité zvýraznenia; nikdy nečíta protokol zmien pracovného stromu ani neprepočítava celkové sumy prispievateľov. Pred zverejnením alebo aktualizáciou vydania GitHub skontrolujte vykreslené telo a dielo. Nezverejňujte predchádzajúci koncept.

### Nasadiť

Nasaďte zručnosti pomocou ľahkého toku rsync — no `npm pack`, no `npm i -g`:

- [ ] Použite zručnosť nasadenia, ktorá zodpovedá cieľu:
  - `/deploy-vps-local-cc` — miestne VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — obaja
- [ ] Pred nasadením potvrďte `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Zostavenie musí bežať tam, kde je `node_modules` skutočné (hlavná pokladňa alebo `npm ci`'d worktree — NOT a symbolicky prepojený pracovný strom)
- [ ] Inštancia nasadenia testu dymu:
  - Otvoriť `/dashboard/health` → kontrola verzie reťazca zodpovedá uvoľneniu
  - Spustite požiadavku `/v1/chat/completions` proti známemu poskytovateľovi
  - Overte `/api/monitoring/health` vracia ističe `CLOSED`
  - Potvrdenie odozvy transportov MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Po vydaní

- [ ] Pred otvorením PR, ktoré prináša `main` späť do ďalšej vetvy vydania, spustite katalógové pravidlo, ktorému bude PR čeliť. Spustite ho na vlastnej vetve PR(na vetve vydania vypíše `SKIP`), pričom `BASE_SHA` nastavíte na koniec vetvy vydania: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, potom znova pomocou `--catalog=cli`. Otvorte PR pripravený na kontrolu, nie ako koncept
- [ ] Spustiť `/capture-release-evidences-cc` (zručnosť Claude Code )
  - Zachytáva WebP screenshots/recordings nových funkcií
  - Pripája sa k poznámkam k vydaniu / blogovému príspevku
- [ ] Aktualizujte diskusie GitHub / Discord s oznámením o vydaní
- [ ] Otvoriť míľnik pre ďalšiu verziu
- [ ] Ak je to kritické: pripnite diskusiu alebo príspevok v `news.json` pre banner v aplikácii

### Radarová verejná spúšťacia brána

Radarové oznámenie je úmyselne spáchané s `active: false`. Aktivácia je samostatnou zmenou po preukázaní každej položky nižšie:

- [ ] Všetky naskladané Radar PRs sú zlúčené a uvoľňovacia špička CI je zelená
- [ ] Nasaďte a potvrďte, že obrazovky radaru sú predvolene viditeľné a synchronizácia informačného kanála zostane nečinná, kým sa neprihlásite
- [ ] Smoke `GET /planos`, `/termos`, `/privacidade` a `/reembolso` na pomenovanom radarovom hostiteľovi
- [ ] Operátor záznamu identity/contact/address a vlastníkom schválené právne preskúmanie v súkromnej službe
- [ ] Cvičenie Stripe Checkout a podpísaný webhook iba v testovacom režime
- [ ] Vykonajte jedno zašifrované doručenie transakčného e-mailu so schváleným sender/domain
- [ ] Dokážte obnovenie zálohy a jeden kontrolovaný výskum s obmedzeným rozpočtom
- [ ] Pred prijatím dôkazov o dare schváľte pravidlá kontroly BRL/PIX
- [ ] Povoľte verejnú platbu iba za predchádzajúcimi bránami a potom aktivujte novú `news.json` ID
- [ ] Overte, či banner Domov používa lokalizovanú kópiu a nové ID sa znova zobrazí po zrušení staršieho ID

## Rýchly test vstavaných služieb (v3.8.4+)

Pred vydaním akejkoľvek verzie, ktorá obsahuje zmeny vstavaných služieb, overte:

### Spustenie s novou databázou (odhaľuje kolízie migrácií — pridané po rýchlej oprave v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — počkajte 10 s na spustenie
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` vráti `"9router"` (NIE 404, NIE 500). Potvrdzuje, že migrácia `071_services.sql` bola použitá a riadok bol vytvorený.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` vráti 3 riadky.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` vráti 2 riadky (overuje použitie migrácie `070_webhooks_kind_metadata.sql`).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` prejde — chráni pred budúcimi kolíziami.

### 9Router

- [ ] `POST /api/services/9router/install` vráti do 2 minút stav 200 s `installedVersion`
- [ ] `POST /api/services/9router/start` vráti do 30 s stav 200 a `state: "running"`
- [ ] `GET /api/services/9router/status` hlási `health: "healthy"`
- [ ] `POST /v1/chat/completions` s `"model": "9router/auto/..."` vráti stav 200 (smerovanie od začiatku do konca cez 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` vykreslí natívne používateľské rozhranie 9Router v rámci proxy (žiadny priamy prvok iframe s `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` vráti `{ keyRotated: true }` a služba sa korektne reštartuje
- [ ] `POST /api/services/9router/stop` vráti stav 200 a `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` vráti prúd SSE s udalosťou `snapshot` obsahujúcou najnovšie riadky
- [ ] Inštalácia v prostredí bez `npm` v PATH vráti stav 500 s používateľsky zrozumiteľným chybovým hlásením (bez výpisu zásobníka)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` vráti do 2 minút stav 200
- [ ] `POST /api/services/cliproxy/start` vráti do 30 s stav 200 a `state: "running"`
- [ ] `GET /api/services/cliproxy/status` hlási `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` vráti stav 200 a `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` vráti prúd SSE

### Regresia zabezpečenia

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` vráti `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` vráti `403 LOCAL_ONLY`
- [ ] Chybové odpovede z `/api/services/*` neobsahujú `err.stack` ani absolútne cesty k súborom

## v3.8.0 kontroly +

Pred odoslaním akéhokoľvek vydania v3.8.x skontrolujte tieto dodatočné položky:

- [ ] `omniroute --tray` bootuje na macOS (systray2 nainštalovaný do `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` spúšťa na Linux (vyžaduje DISPLAY; elegantná chyba, ak nie je nastavená)
- [ ] `omniroute --tray` boots na Windows (PowerShell NotifyIcon, žiadne ďalšie binárne súbory)
- [ ] `omniroute config tray enable` vytvorí položku automatického spustenia; Zakázať ho odstráni
- [ ] `npm install -g omniroute@<this-version>` spustí postinštaláciu bez fatálneho ukončenia
- [ ] Aktualizačná cesta uchováva voliteľné deps: `omniroute update --apply` a automatická aktualizácia spustia `npm install -g … --include=optional` takže `optionalDependencies` (better-sqlite3, keytar a zásobník llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) prežijú aktualizáciu. Úroveň ultra `modelPath` SLM tiež potrebuje model tinybert, ktorý sa pri prvom použití automaticky stiahne do `${DATA_DIR}/models/llmlingua`. Postinstall (`scripts/build/colocateOptionals.mjs`) potom spolulokalizuje voliteľné uzavretie SLM do `dist/node_modules`, takže pracovník vyrieši inštanciu SINGLE `@huggingface/transformers` ^4.3.2 — samostatné sledovanie zväzuje iba transformátory, nie dynamicky importované voliteľné položky, takže bez toho by pracovník načítal llmlingua-2 proti koreňovým transformátorom a SLM by ticho otvoril.
- [ ] `omniroute status` funguje bez `.env` (cesta tokenu CLI, iba spätná slučka)
- [ ] `curl http://localhost:20128/api/shutdown` vracia 401 (vždy chránená trasa)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` vracia 401 (ochrana spätnej slučky)
- [ ] runtime SQLite sa pri prvom spustení rozdelí na `bundled` (binárny balík platný pre platformu)
- [ ] Runtime SQLite sa po odstránení `node_modules/better-sqlite3` vráti späť na `runtime`
- [ ] Inteligentný filter MCP komprimuje skutočný výstup `playwright-mcp browser_snapshot` (zníženie ≥ 50 %)
- [ ] Všetkých 10 súborov `skills/omniroute*/SKILL.md` je verejne prístupných cez nespracovaný GitHub URL
- [ ] Sprievodca registráciou zobrazuje krok prehliadky úrovne „Ako to funguje“ na novom nastavení
- [ ] Miniaplikácia pokrytia úrovne domovského panela zobrazuje počty configured/active

---

## 3.9.0 LTS strih (nacvičené v 3.8.58)

Po verzii 3.8.59 je ďalšou verziou 3.9.0 a jej špičkou sa stávajú dve vetvy s dlhou životnosťou: `stable/v3` (riadok v3 LTS, npm `latest`) a `develop` (v4, nabitý na 4.0.0, npm `nightly`). Model branch/channel, dopredný port a štítky sú v [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; plán je v [ROADMAP](../../ROADMAP.md) (3. fáza). Rez prebieha raz; 3.8.58 si to nacvičí na vidličku a 3.8.59 to uzavrie [kontrolným zoznamom GO/NO-GO](./LTS_GO_NO_GO.md).

### Spustenie nasucho (iba na čítanie, bezpečné kedykoľvek)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` nevykoná nič: prečíta git a `gh` a vypíše celú sekvenciu — predpoklady (zdroj sa vyrieši, zdrojové úložisko má úplnú históriu — plytký klon nemôže vložiť `stable/v3`, prijímajúca strana odmietne balík pri prvom naštepenom rodičovi, takže vystrihne z úplného klonu alebo `git fetch --unshallow origin` prvý — existuje predchádzajúca značka, `package.json`, problém s existujúcou `release-freeze` verziou je otvorený `Release branch not green` vetva, ktorá neexistuje PRs hlási `?` neznámy, nikdy zelený — omni-queue ukončí vydanie — (G11: `config/merge-queue/config.json` platné, jeho `bases` riadi vetvu vydania, `mode` `live`, jeho štítok existuje), sada pravidiel `release/*` stále blokuje vymazanie a vynútené zatlačenie a `stable/v3` a `develop` vetva spusti dva kroky a `if:` zatiaľ neexistujú, podmienky turnflow (a ktoré zostávajú hradené premennou úložiska alebo sú pripnuté ku kanonickému úložisku), očakávané značky dist (`latest` → 3.9.0, `next` a `nightly` prázdne) a vrátenie späť. Ukončite `0` = `RESULT: READY`, `1` = zlyhala podmienka blokovania (`✗`), chyba použitia `2` =. `--advisory <id,...>` zníži kontrolu na varovanie (`!`) bez toho, aby ho skrylo.

Spustite suchý chod skutočného rezu, kým je zmrazenie verzie 3.9.0 stále otvorené — vetvy sa vytvoria po tagu a predtým, ako fáza 12c zruší zmrazenie.

### 3.8.58 skúška (iba vidlica)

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

Vyvinutie bump commit je vytvorené pomocou git inštalatérstva (nedotkne sa žiadneho pracovného stromu) a zrazí tých istých päť súborov ako cyklicky otvorené odovzdanie: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` a `docs/openapi.yaml`. Sekcia `[4.0.0]` CHANGELOG a jej zrkadlá i18n sa následne otvoria na `develop`, pred prvým PR. Skript sa nikdy nemení npm dist-tags — skúšajú tie na stieracom balíčku.

### artefakt ukážky PR (vybudujte raz, propagujte rovnaké bajty)

`.github/workflows/preview-artifact.yml` vytvorí jeden produkčný tarball z hlavy PR a overí toto presné zostavenie (#8084 rez (a)). Iba rovnaké úložisko PRs ; nič nie je zverejnené.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Spustenie vykoná `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, zabalí tarball, spustí `npm run check:pack-boot` (falošné tajomstvá, efemérny dátový adresár), znova sa zabalí a zlyhá, pokiaľ nie je súhrn identický, potom zaznamená `artifact-identity.json` (hlava SHA, základ SHA, hash lockfile, platforma, oblúk, uzol ABI, zostava zq `scripts/release/artifact-identity.mjs`) politika — ) v samostatnej práci. Propagácia ukážky znamená inštaláciu tohto tarballu: nikdy ho neprestavujte zo zdroja.

### Strih (3.9.0, po GO)

1. GO zaznamenané v [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` vytlačí `RESULT: READY`.
3. Vytvorte vetvy na `origin` ručne pomocou príkazov dry-run vypíše — skript odmieta vložiť do `origin`. Ak chcete znovu použiť skontrolovaný vývojový commit, spustite najprv skúšku `--execute` na tipe 3.9.0 na vašej vidlici; vypíše obe SHAs a je možné vložiť rovnaké potvrdenia:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Chráňte `stable/v3` a `develop` (rulessets + merge queue) skôr, ako pristane prvý PR.
5. Spiace pracovné toky sa zapínajú existenciou vetvy: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) a `nightly-v4-build.yml` (zostaví `develop`). Pred spustením nastavte tajomstvo úložiska `secrets.FORWARD_PORT_TOKEN` (takže CI beží na porte PRs); nočné publikovanie zostane vypnuté, kým vlastník nenastaví premennú úložiska `vars.NIGHTLY_PUBLISH` na `true` a npm Trusted Publishing akceptuje `nightly-v4-build.yml`. Rozlíšenie kanála je `scripts/release/dist-tag.mjs`, rovnaký resolver používa `npm-publish.yml`.
6. Overte kanály: `npm view omniroute dist-tags --json` zobrazuje `latest` = 3.9.0 a žiadne `next` / `nightly` až do zverejnenia verzie 4.
7. Vrátenie, ak je to potrebné: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` a `npm dist-tag add omniroute@3.8.59 latest`.

---

## Vrátenie zmien

Ak má vydanie kritický problém:

1. `gh release edit vX.Y.Z --prerelease` (označí ho ako nie najnovšie)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (iba ak ho používatelia ešte nezačali používať)
3. Alebo: rýchla oprava vo vetve `release/vX.Y.0` → opravné vydanie `vX.Y.(Z+1)`
4. Okamžite o tom informujte v GitHub Discussions a na Discorde

## Prísne pravidlá

- Nikdy nepotvrdzujte zmeny priamo do vetvy `main`
- Nikdy nepoužívajte `git push --force` pre vetvu `main` ani vetvy `release/*`
- Nikdy nevynechávajte kontroly Husky (`--no-verify`)
- Nikdy nepotvrdzujte tajné údaje, prihlasovacie údaje ani súbory `.env`
- Pokrytie musí zostať ≥60/60/60/60 (príkazy/riadky/funkcie/vetvy)
- Pri zmene produkčného kódu v `src/`, `open-sse/`, `electron/` alebo `bin/` vždy pridajte alebo aktualizujte testy

## Automatizovaná kontrola synchronizácie

Pred otvorením PR lokálne spustite kontrolu synchronizácie dokumentácie:

```bash
npm run check:docs-sync
```

CI túto kontrolu spúšťa aj v `.github/workflows/ci.yml` (úloha lint).
