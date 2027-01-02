# Release Checklist (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Racionalizēta izlaišanas plūsma, kas izmanto Claude koda prasmes automatizācijai.
>
> **Saglabājiet queue/branch zaļu starp izlaidumiem:** skatiet [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` ģimenes + `npm run check:release-green` + `/babysit` + katru nakti). Running šo periodiski — un jo īpaši** pirms tam** šis kontrolsaraksts — padara laidiena PR sākumu zaļā krāsā.

## Īsumā

```bash
# 1. Palieliniet versiju un ģenerējiet CHANGELOG (prasme)
/version-bump-cc patch    # vai minor/major

# 2. Lokāli izpildiet kvalitātes pārbaudi
npm run check              # lintēšana un testi
npm run test:coverage      # pilna pārklājuma pārbaude (60/60/60/60)

# 3. Būvējiet un veiciet pamatpārbaudi
npm run build
npm run test:e2e           # nav obligāti, bet ir ieteicams

# 4. Ģenerējiet laidienu (prasme)
/generate-release-cc

# 5. Izvietojiet (prasme)
/deploy-vps-both-cc        # vai akamai-cc / local-cc

# 6. Iegūstiet laidiena pierādījumus (prasme)
/capture-release-evidences-cc
```

## npm Trusted Publishing (noklusējums kopš v3.8.51) — iestudēts pēc pieprasījuma, tiešs kā atkāpšanās

`npm-publish.yml` publicē caur** npm Trusted Publishing (OIDC)** pēc noklusējuma: `stage-npm` uzdevums (hosted github) apmaina GitHub id-tokenu pret īslaicīgu npm pilnvaru šai izpildei. — nav ilgstošas npm pilnvaras repozitorija noslēpumos, nav 2FA uzvednes, ir pievienota izcelsme. Tā ir apiet npm sankcijas tagad, kad marķieri, kas izlaiž 2FA, tiek anulēti; tas atjauno pilnībā automātisko plūsmu, kas projektam bija līdz v3.8.48, vienlaikus saglabājot WS1.3 garantiju (noplūdušu marķieri nevar publicēt atsevišķi, — nav marķiera).

**Vienreizēja iestatīšana (īpašnieks):** npmjs.com → pakotne `omniroute` → Iestatījumi → _Trusted Publisher_ → GitHub: īpašnieks `diegosouzapw`, repo `OmniRoute`, darbplūsma `npm-publish.yml` (vide: nav). Kamēr tas nepastāv, automātiskā darbība neizdodas, izmantojot `ENEEDAUTH`: atkārtoti nosūtīt ar `publish_mode=staged` (zemāk) vai `direct`.

**Obligāti pirms katras atzīmes:** nosūtiet `npm-publish.yml` ar `dry_run=true` galīgajā apņemšanā. Tas veido, iepako, sāk un instalē tarbolu tā, kā to dara publicēšana, nepublicējot; palaišanas kopsavilkums ieraksta SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Zaļš** nozīmē `publish` un katrs `validate-npm-install` posms izdevās, un publicēšanas darbi tika izlaisti.
- **Sarkans** nozīmē, ka nav atzīmes: salabojiet atbrīvošanas zaru un atkārtojiet jauno galvu.
- Mēģiniet vēlreiz, kad nosūtītais fails ir mainījies kopš mēģinājuma vai tas ir vairāk nekā 24 stundas vecs: `npm install` atrisina atkarības diapazonus tā palaišanas dienā.
- Atzīme iet uz `main` apņemšanos. Palaidiet `git fetch origin main`. Ja `git diff --name-only <rehearsed commit> origin/main` ir norādīts fails, kas tiek nosūtīts, atkārtojiet arī `main` (`--ref main`).

### Pakāpeniska publicēšana (pēc pieprasījuma — `publish_mode=staged`)

npm-publish darbplūsma vairs nepublicē tiešu: tā sāknēt pakotnes tarbolu (`check:pack-boot`) un pēc tam palaiž `npm stage publish` — precīzi baiti, kas ir novietoti reģistrā,** nav uzstādāms** līdz īpašnieks to apstiprinās. Cilvēka 2FA vārti pārcēlās uz AFTER pierādījumu, nevis pirms tā.

**Īpašnieka plūsma pēc darbplūsmas kļūst zaļa:**

1. `npm stage list omniroute` — atrodiet posma ID (kas arī tiek izdrukāts darbplūsmas kopsavilkumā).
2. Pārbaudiet pakāpeniskos baitus (ieteicams): `npm stage download <id>`, pēc tam instalējiet lejupielādēto tarbolu pagaidu prefiksā un sāknējiet to (`npm run check:pack-boot` automatizē to pašu pakotni → instalē → sāknēšanas lēmumu CI).
3. `npm stage approve <id>` — 2FA uzvedne IS publicēšana. `npm stage reject <id>` izmet.
4. Pēcpublicēšanas tīkls: verificētājs pēc publicēšanas (v3.8.49 plāna WS1.4) instalē publicēto versiju no publiskā reģistra tīrā konteinerā un sāk to.

**Ārkārtas atkāpšanās:** `workflow_dispatch` ar `publish_mode=direct` atjauno mantoto tūlītējo `npm publish` (izmantojiet tikai tad, ja pati inscenēšana nedarbojas pareizi; ierakstiet, kāpēc).

**Vienreizēja sacietēšana (īpašnieks, npmjs.com):** konfigurēt Trusted Publisher `omniroute` tikai stadijas režīmā, lai noplūdis ilgmūžīgs marķieris nevarētu `npm publish` tieši no jebkuras vietas, kur — CI var tikai stadiju; tikai īpašnieka 2FA izlaidumi.

**Bojātu artefaktu rokasgrāmata (nemainīta):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` kā noklusējuma reflekss (minūtes, atgriezenisks); `npm unpublish` tikai 72h/no-dependents logā un nekad kā pirmais gājiens. Docker: nekad nepārrakstiet versijas tagu. — atcelšana atkārtoti norāda `latest` uz pēdējo labo īssavilkumu.

**Docker Hub `latest` (nepieciešams katrai stabilai SemVer publicēšanai):** `docker-publish` darbplūsmai ir jāatzīmē** gan** `X.Y.Z` un, ja `should-promote-latest.sh` piekrīt, tas ir visaugstākais stabilais SemVer, `:latest` ar** tas pats īssavilkums** . Pēc darba: centrmezgla `latest` īssavilkums ir vienāds ar jauno SemVer īssavilkumu un `last_updated` pārvietots. Neatstājiet `:latest` vecākā būvniecībā, kamēr piezīmēs par laidienu ir runāts par labojumiem, kas pastāv tikai vietnē git. Veidot īsos pamācības izmantojiet `:latest`; GitOps ir jāturpina piespraust `X.Y.Z`. Skatiet [Docker izlaišanas kanālus](../guides/DOCKER_GUIDE.md#release-channels) un #10317.

**Docker Hub organizācijas repozitorijs (`cheaperinference/omniroute`):** Docker Hub nevar pārvietot repozitoriju starp nosaukumvietām, tāpēc `diegosouzapw/omniroute` saglabā savu izvilkšanas vēsturi un katru izlaidumu, un `mirror-org-dockerhub` uzdevums `docker-publish` kopē katru izlaisto versiju (un `:latest` kad tas tiek paaugstināts) no `ghcr.io/cheaper-inference/omniroute` uz organizācijas repozitoriju. Tam nepieciešami `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` noslēpumi; bez tiem darbs paliek zaļš ar brīdinājumu "Docker Hub org spogulis izlaists", un pārējie reģistri publicē normāli. Lai vēlāk tur publicētu izlaisto versiju, palaidiet** Darbības → Spoguļot Docker attēlu uz Docker Hub org → Palaist darbplūsmu** ar `version=X.Y.Z` (un `promote_latest` augstākajai stabilajai versijai): tā kopē esošos attēlus, bez pārbūves. Šīs krātuves Docker hub pārskats ir iestatīts manuāli: API, kas to rediģē, noraida organizācijas piekļuves pilnvaras. Ielīmējiet `deploy/dockerhub/README.md` saturu — to pašu failu, ko publicēšanas darbplūsma nosūta uz `diegosouzapw/omniroute`.

Tā pati darbplūsma arī kopē katru laidienu uz mantoto GHCR pakotni `ghcr.io/diegosouzapw/omniroute` līdz 2027.06.30., tāpēc tai joprojām piestiprinātās instalācijas tiek atjauninātas. tā indeksam ir apraksts "pārvietots uz `ghcr.io/cheaper-inference/omniroute`". Tam nepieciešams `GHCR_LEGACY_TOKEN` noslēpums (klasisks `diegosouzapw` personiskās piekļuves marķieris ar `write:packages`); bez tā, ka darbs tiek izlaists ar brīdinājumu "Legacy GHCR spogulis izlaists".

### Iesaldētā izlaiduma kandidāta attēls

`docker-publish` izlaiž nosūtījumus uz atbrīvošanas atzaru, kad tas vairs nav noklusējuma zars. Pirms atzīmju pievienošanas palaidiet manuāli**Docker kandidāta attēls** ar `ref` iestatīts uz iesaldēto izlaišanas zaru vai pilnu apņemšanos SHA. Darbplūsma veido attēlu, pārbauda pieteikšanās vārdu un piekļuves atslēgas un pēc noklusējuma saglabā attēlu kā 3 dienu palaišanas artefaktu, to nepublicējot.

### DigitalOcean Marketplace attēls

Kad darbplūsma sasniedz noklusējuma atzaru, [DigitalOcean Marketplace attēla darbplūsma](../../.github/workflows/digitalocean-marketplace.yml) var turpināties veiksmīgi** Publicēt vietnē Docker Hub** palaist pēc stabilas atzīmes. Repozitorija mainīgajam `DO_MARKETPLACE_AUTO` pēc noklusējuma ir manuāla nosūtīšana tikai tad, ja ir atiestatīts vai `off`. Izmantojiet `build` momentuzņēmumam un HTTPS dūmu pārbaudei vai `submit`, lai arī nosūtītu pārbaudīto momentuzņēmumu pārskatīšanai. Automātiski palaiž versijas ar esošu momentuzņēmumu.

Manuāli nosūtiet kopā ar laidiena versiju, lai atjaunotu. Noklusējuma `submit=false` būvē un dūmu pārbaudes; `submit=true` arī iesniedz. Abiem aktivizētājiem ir nepieciešami atbilstoši laidiena taga un `cheaperinference/omniroute:latest` īssavilkumi. Skatiet [attēlu komplektu](../../deploy/digitalocean/README.md), lai iegūtu akreditācijas datus un ieraksta verifikāciju.

## Ātrā kritisko labojumu plūsma (etiķete `hotfix`)

PR ar etiķeti `hotfix` izlaiž apjomīgo CI matricu (9 daļu E2E, pārklājuma sliekšņa kontroli,
quality-gate, quality-extended) un saglabā ātros, augsta signāla līmeņa posmus: būvēšanu,
vienībtestu daļas, integrācijas testus, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
un tar arhīva palaišanas ātro pārbaudi (`check:pack-boot`). Mērķis: sekmīgs rezultāts ≤15 min, nevis ~33 min.

**Ieejas politika — obligātas visas četras prasības (veidota pēc Chromium/VS Code/Node ārkārtas plūsmu parauga):**

1. **Kritiskums**: produkcijas vide nedarbojas — publicēts artefakts avarē palaišanas laikā /
   drošības labojums / problēma skar katru laidiena lietotāju. „Svarīgs” nenozīmē „nedarbojas”.
2. **Pilnvarojums**: tikai repozitorija īpašnieks piešķir etiķeti `hotfix`. Etiķete IR
   apstiprinājums — kampaņas PR to nekad nedrīkst piešķirt pats sev.
3. **Pierādījumi**: PR aprakstā ir saite uz iepriekšējo pilnībā sekmīgo apjomīgo izpildi (testu kopu,
   kuru izlaistie uzdevumi pārbaudītu atkārtoti), kā arī uz paša labojuma testu, kas sākumā neizdevās, bet pēc tam bija sekmīgs.
4. **Tvērums**: tikai cherry-pick — minimālais labojums, bez refaktorēšanas un nesaistītām izmaiņām.

Izlaistā pārklājuma/sliekšņa kontroles daļa tiek atkārtoti pārbaudīta nākamajā pilnajā izpildē
laidiena zarā (nepārtraukti sekmīgs laidiens) — šī plūsma izlaiž GAIDĪŠANU, nevis validāciju.
Izmaiņas tikai testos (visi faili atrodas zem `tests/`, neviens zem `tests/e2e/`) automātiski izlaiž E2E
matricu bez jebkādas etiķetes.

## Detalizēts kontrolsaraksts

### Pirmsizlaide

- [ ] Visi PRs kas paredzēti šim laidienam, ir apvienoti ar `release/vX.Y.0`
- [ ] Visi atvērtie Linear/issue vienumi šai versijai ir aizvērti vai pārsūtīti uz nākamo atskaites punktu
- [ ] CI zaļš uz `release/vX.Y.0` zara
- [ ] Kodā nav `TODO(release)` marķieru: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` bāzes attēls ir atjaunināts (pašlaik `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versija un izmaiņu žurnāls

- [ ] Palaist `/version-bump-cc <patch|minor|major>` (Claude Code prasme)
  - Izciļņi `package.json`, `electron/package.json`
  - Atjauno `CHANGELOG.md` no git saistībām kopš pēdējā taga
  - Atjaunina README.md emblēmas
- [ ] Manuāli pārskatiet CHANGELOG.md un, ja nepieciešams, notīriet commit ziņojumus
- [ ] Pārliecinieties, vai jaunākā semver sadaļa `CHANGELOG.md` ir vienāda ar `package.json` versiju
- [ ] Saglabājiet `## [Unreleased]` kā pirmo izmaiņu žurnāla sadaļu gaidāmajam darbam
- [ ] Atjaunināt `docs/openapi.yaml` → `info.version` ir jābūt vienādam ar `package.json` versiju

### Koda kvalitāte

- [ ] `npm run lint` — 0 kļūdas (brīdinājumi ir jau iepriekš)
- [ ] `npm run typecheck:core` — tīrs
- [ ] `npm run typecheck:noimplicit:core` — tīrs (stingrs)
- [ ] `npm run check:cycles:ratchet` — sastingušajos `metrics.cycles` griestos (kails `check:cycles` izejas 1 jebkurā ciklā, #15281)
- [ ] `npm run check:any-budget:t11` — budžeta ietvaros
- [ ] `npm run check:route-validation:t06` — tīrs
- [ ] `npm run check:node-runtime` — atbalstītā izpildlaika grīda (`>=22.22.2 <23`, `>=24.0.0 <27`, uz `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; līdzināta ar `package.json` `engines`)

### Testēšana

- [ ] `npm run test:unit` — caurlaide
- [ ] `npm run test:vitest` — caurlaide (MCP serveris, autoCombo, kešatmiņa)
- [ ] `npm run test:coverage` — vārti 60/60/60/60 apmierināti (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (ja izmaiņas, pieskarieties DB /apdarinātājiem)
- [ ] `npm run test:combo:matrix` — pass (kombinētā stratēģijas matrica: deterministiski pierāda visu 22 publisko maršrutēšanas stratēģiju atlases lēmumus; palaist, kad pieskaras kombinētajai maršrutēšanai, stratēģijas izšķirtspējai vai atkāpšanās loģikai)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (vārtiem reāli augšteces dūmi; iegūst tikai lasāmu DB momentuzņēmumu no VPS `root@192.168.0.15`; sasniedz reālus pakalpojumu sniedzējus, maksā kredītus; nekad nedarbojas CI; izlaiž tīri bez vārtiem)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 HTTP scenāriji pret tiešraides `.15` serveri, izmantojot vienkāršu mezglu ESM; nepieciešams `ssh root@192.168.0.15`; creates/deletes tikai `__live_test__*` kombinācijas; trāpa reāliem pakalpojumu sniedzējiem; nekad nedarbojas CI)
- [ ] `npm run test:e2e` — pass (UI izmaiņas)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A izmaiņas)
- [ ] `npm run test:ecosystem` — caurlaide

### Āķi (Husky apstiprināti)

Husky āķi dzīvo `.husky/` un darbojas automātiski git operācijās.

- **iepriekšēja apņemšanās:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **iepriekšēja nospiešana:** ātri determinēti vārti — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktivizēts 2026-06-13). Ar nolūku izslēdz `test:unit` (lēnu; uz to attiecas CI `test-unit` darbs).
  - Palaidiet `npm run test:unit` manuāli, pirms spiežat atbrīvošanas zarus.

Ja āķis neizdodas: novērsiet pamatproblēmu, neapejiet to ar `--no-verify`.

### Parastās saistības

Visām ar izlaišanu saistītām saistībām ir jāatbilst `type(scope): subject` formātam.

**Derīgi veidi:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Derīgi tvērumi:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers` `executors`, `translator`, `domain`

Pārtraucošas izmaiņas: pievienojiet `BREAKING CHANGE:` kājeni vai `!` aiz tvēruma (piemēram `feat(api)!: drop /v0`).

### Dokumentācija

- [ ] `npm run check:docs-sync` caurlaides (automātiska palaišana ar iepriekšēju apstiprinājumu)
- [ ] `npm run check:docs-all` piespēlē. Tās konsultatīvais `check:deprecated-versions` apzīmē versijas, kas ir tieši saistītas ar OmniRoute (3.6.x un vecākas), un ignorē datumus.
- [ ] `npm run check:env-doc-sync` iziet 0 — kods ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env līgums ir neskarts
- [ ] `npm run check:doc-links` iziet no 0 — pēc pārstrukturēšanas nav bojātu iekšējo atzīmju atsauču
- [ ] `docs/architecture/ARCHITECTURE.md` novērtēja storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` pārskatīts attiecībā uz env var un darbības novirzi
- [ ] Ja `.env.example` ir mainīts: `docs/reference/ENVIRONMENT.md` atjaunināts
- [ ] Ja jaunai funkcijai ir UI: `docs/guides/USER_GUIDE.md` to piemin
- [ ] Ja jaunajai funkcijai ir API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` ir atjaunināts
- [ ] Ja jauna funkcija ir modulis: pastāv īpaša `docs/<MODULE>.md`
- [ ] Ja tiek pārkāptas izmaiņas: `docs/guides/TROUBLESHOOTING.md` ir migrācijas piezīme

### i18n

- [ ] `npm run i18n:check` iziet no 0 — tulkošanas stāvokļa (`.i18n-state.json`) sinhronizācijā ar avota dokumentiem (stingrā režīmā nav novirzītu avotu; brīdinājuma režīma ieteikums ir pieņemams pēdējā brīža dokumenta labojumiem, taču pirms atzīmju pievienošanas tam jābūt 0)
- [ ] `npm run i18n:check-ui-coverage` iziet no 0 — katrā UI lokalizācijā 80% pārklājuma līmenī vai virs tās
- [ ] `npm run i18n:sync-ui:dry` ziņo par 0 trūkstošām atslēgām visās 66 mērķa lokalizācijās (katrā lokalizācijā, izņemot `en` avotu)
- [ ] Ja ir mainīti avota dokumenti angļu valodā, pirms atzīmēšanas palaidiet `npm run i18n:run` (nepieciešams `OMNIROUTE_TRANSLATION_API_KEY` `.env` valodā).
- [ ] Tulkošanas ieguldījumu var atlikt uz nākamo laidienu, ja tas ir mazsvarīgs (celiņš CHANGELOG valodā)

### Datu bāzu migrācija

- [ ] Ja `src/lib/db/migrations/` ir jauni faili:
  - [ ] Katra migrācija ir idempotenta (`CREATE TABLE IF NOT EXISTS` utt.)
  - [ ] Migrācijas, kas ietītas ar darījumiem
  - [ ] Numurēts pareizi (secībā nav atstarpju)
- [ ] Jaunas instalēšanas pārbaude: izdzēsiet `~/.omniroute/omniroute.db` un palaidiet `npm run dev`
- [ ] Esošās instalācijas pārbaude: dublējiet DB, palaidiet migrāciju, pārbaudiet shēmu
- [ ] WAL faili (`-wal`, `-shm`) tiek apstrādāti pareizi , ja migrācija pārraksta tabulas

### Pakalpojumu sniedzēju katalogs (Zod apstiprināts)

- [ ] `src/shared/constants/providers.ts` Zod shēma ir derīga ielādes laikā
  - [ ] Visiem pakalpojumu sniedzējiem ir obligāti aizpildāmie lauki (`id`, `label`, `kind` utt.)
  - [ ] `freeNote` nodrošina jaunus bezmaksas pakalpojumu sniedzējus
  - [ ] OAuth pakalpojumu sniedzējiem ir `oauthConfig` reģistrēti `src/lib/oauth/constants/oauth.ts`
- [ ] Ja ir pievienots jauns pakalpojumu sniedzējs: atbilstošais izpildītājs `open-sse/executors/`
- [ ] Ja formāts nav OpenAI: tulkotājs `open-sse/translator/` valodā
- [ ] Modeļi reģistrēti `open-sse/config/providerRegistry.ts`
- [ ] Vienību testi `tests/unit/` aptver pakalpojumu sniedzēju klasifikāciju un maršrutēšanu

### Darbvirsma (Electron)

Ja `electron/` mainīts:

- [ ] `npm run electron:smoke:packaged` piespēlē
- [ ] Būvēs ir pārbaudītas vismaz vienam no `:win`, `:mac`, `:linux`
- [ ] Koda parakstīšanas sertifikātu derīguma termiņš nav beidzies (ja paraksta)
- [ ] `electron/package.json` versija atbilst saknes `package.json`
- [ ] Automātiskās atjaunināšanas kanāla rādītājs ir atjaunināts, ja tiek atbrīvots `stable`

### Būvējuma izkārtojums

Repozitorijs izmanto trīs atšķirīgus izvades direktorijus — nekad tos nesajaukt:

| Direktorija | Mērķis                                                    | Izsekots?     |
| ----------- | --------------------------------------------------------- | ------------- |
| `src/`      | Lietojumprogrammas avots (TypeScript / TSX)               | Jā            |
| `.build/`   | Veidot starpproduktu — `next build` izvadi (`distDir`)    | Nē (ignorēts) |
| `dist/`     | Nosūtāms npm komplekts — ko montējis `assembleStandalone` | Nē (ignorēts) |

> **Operatora piezīme:** attālais VPS attēlu direktorijs paliek `/usr/lib/node_modules/omniroute/app/`. Tikai** in-repo** uzbūves izvade pārvietota (`app/` → `dist/`). Iemaņu izvietošana rsync `dist/` saturs attālajā `app/` dir — nav nepieciešamas VPS ceļa izmaiņas.

**Viena korpusa plūsma:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Vai NOT palaist `npm run build` kam seko atsevišķs `npm run build:cli` — izvietošanai, izmantojiet `npm run build:release` kas vienā komandā veic tīru + sardzes pārbūvi.

### Artefaktu apstiprināšana

- [ ] `npm run build:release` izdodas un `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — bez `app.__qa_backup`, `scripts/scratch`, `package-lock.json` vai citiem vietējiem atlikumiem
- [ ] `dist/server.js` pastāv pēc izveides
- [ ] Izvēles vietējā pakotne izpildlaika dūmi: `npm run dev:candidate -- validate` pēc tam, kad `npm run dev:candidate -- build` sāk pakotēto tarbolu izolētā `DATA_DIR` un pārbauda `/api/health` + `/v1/models` (skatiet [ieguldījumu Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Atzīmēšana un izlaišana

- [ ] Pirms sapludināšanas izlaiduma PR: katru kāju**Docker instalācijas validācija** izdevās uz galvas. Aizverot PR tiek atceltas darbības, kas joprojām ir rindā vai notiek
- [ ] Pirms atzīmes: `npm-publish.yml` mēģinājums (`dry_run=true`) ir zaļā krāsā, lai apņemtos atzīmēt ( [detalizēta informācija](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Izlaiduma PR galvā `Lint`, `Build` un `Unit Tests` darbi tika pabeigti kā `success`. `Gate / CI` arī pāriet, kad viņus izlaida
- [ ] Pēc sapludināšanas palaidiet `git fetch origin main` un salīdziniet failus: `git diff --name-only <release PR head> origin/main`. Ja nav izvades, tas nozīmē, ka `main` ir tādi paši faili kā PR. Pirms taga uzgaidiet katru `main` palaišanas darbu, jo daži darbojas tikai tur, piemēram `Ecosystem E2E` un `Electron Package Smoke`. Izņēmums ir `Unit Tests`, kas jau ir nodots PR, un darbi, kuriem tie ir nepieciešami: `Coverage`, `SonarQube`, `Gate / CI` un `CI Dashboard`. Izlasi tos, kad skrējiens beidzas. Sarkans darbs aptur atzīmi, līdz kāds to izlasa. Jebkurš rezultāts nozīmē gaidīt visu skrējienu. Jebkurā gadījumā npm mēģinājums un iepriekš minētās Docker instalācijas ir nepieciešamas
- [ ] Palaist `/generate-release-cc` (Claude Code prasme):
  - Izveido tagu `vX.Y.Z`
  - Nospiež birku un zaru
  - Atver GitHub laidienu ar izmaiņu žurnāla pamattekstu
  - Pievieno Electron uzstādītājus (ja ir iebūvēti)

Izlaiduma statistika nāk no taga `CHANGELOG.md`, tāpēc pirms atzīmēšanas pārbaudiet tā kopsummas. Iestādei, kas sagatavota pirms pēdējās saskaņošanas, var būt arī citi aspekti. Renderējiet abus failus kopā** pēc marķēšanas** un apturēt, ja renderēšana neizdodas. Pilna virsgrāmata var pārsniegt GitHub 125 000 rakstzīmju pamatteksta ierobežojumu, tāpēc tā tiek iekļauta pielikumā, un pamattekstā tiek saglabāts atlasītais melnraksts ar atzīmēto statistiku.

- [ ] Vai manuāli:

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

Trešais arguments ir atlasītais Markdown melnraksts: jaunināšanas piezīmes, izcēlums un kredīti. Bez tā pamattekstā ir tikai atzīmētā statistika un rādītājs uz pielikumu.

Izmantojiet jaunu izvades direktoriju. Uzmetumā ir jāiekļauj viena `Release by the numbers` sadaļa ar abām līdzautora rindām. Ja tai blakus ir `Entries by type` etiķete, tai jāseko tās tabulai. Renderētājs aizvieto ģenerētās tabulas ar marķēto versiju un saglabā apkārtējos izcēlumus; tas nekad nelasa darba koka izmaiņu žurnālu un nepārrēķina līdzautoru kopsummas. Pirms GitHub laidiena publicēšanas vai atjaunināšanas pārbaudiet renderēto pamattekstu un īpašumu. Nepublicējiet iepriekšējo melnrakstu.

### Izvietot

Izvērst prasmes izmantot vieglo rsync plūsmu — no `npm pack`, no `npm i -g`:

- [ ] Izmantojiet izvietošanas prasmi, kas atbilst mērķim:
  - `/deploy-vps-local-cc` — local VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — gan
- [ ] Pirms izvietošanas apstipriniet `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Būvējumam ir jādarbojas tur, kur `node_modules` ir reāls (galvenā izrakstīšanās vai `npm ci`'d worktree — NOT simlinked workkoks)
- [ ] Izvietotā dūmu testa instance:
  - Atvērt `/dashboard/health` → pārbaudīt versiju virkne atbilst laidienam
  - Izpildiet `/v1/chat/completions` pieprasījumu pret zināmu pakalpojumu sniedzēju
  - Pārbaudiet `/api/monitoring/health` atgriež `CLOSED` slēdžus
  - Apstipriniet MCP transports atbildi (`/mcp` HTTP, `/mcp-sse` SSE)

### Pēc izlaišanas

- [ ] Pirms PR atvēršanas, kas atgriež `main` nākamajā laidiena zarā, palaidiet kataloga kārtulu, ar kuru saskarsies PR. Palaidiet to paša PR zarā (izlaiduma zarā tas drukā `SKIP`), ar `BASE_SHA` iestatītu izlaišanas zara galā: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, pēc tam vēlreiz ar `--catalog=cli`. Atveriet PR kas ir gatavs pārskatīšanai, nevis kā melnrakstu
- [ ] Palaist `/capture-release-evidences-cc` (Claude Code prasme)
  - Tver jaunas funkcijas WebP screenshots/recordings
  - Pievieno izlaiduma piezīmēm/emuāra ierakstam
- [ ] Atjauniniet GitHub Discussions / Discord ar paziņojumu par izlaišanu
- [ ] Atvērt pagrieziena punktu nākamajai versijai
- [ ] Ja tas ir kritisks: piespraudiet diskusiju vai ziņu `news.json`, lai iegūtu reklāmkarogu lietotnē

### Radara publiskās palaišanas vārti

Radara paziņojums ir apzināti saistīts ar `active: false`. Aktivizācija ir atsevišķa izmaiņa pēc tam, kad ir apstiprināts katrs tālāk norādītais vienums:

- [ ] Visas saliktās radara PRs ir apvienotas, un atlaišanas uzgaļa CI ir zaļā krāsā
- [ ] Izvietojiet un apstipriniet, ka radara ekrāni ir redzami pēc noklusējuma un plūsmas sinhronizācija paliek dīkstāvē līdz pieteikšanās brīdim
- [ ] Dūmu `GET /planos`, `/termos`, `/privacidade` un `/reembolso` nosauktajā radara resursdatorā
- [ ] Ierakstu operatora identity/contact/address un īpašnieka apstiprināta juridiskā pārbaude privātajā pakalpojumā
- [ ] Vingrinājumu Stripe Checkout un parakstīto tīmekļa aizķeri tikai testa režīmā
- [ ] Veiciet vienu šifrētu darījumu e-pasta piegādi ar apstiprināto sender/domain
- [ ] Pierādiet dublējuma atjaunošanu un vienu uzraudzītu, budžeta ierobežotu pētījumu
- [ ] Pirms ziedojumu pierādījumu pieņemšanas apstipriniet BRL/PIX pārskatīšanas politiku
- [ ] Iespējojiet publisko Checkout tikai pēc iepriekšējiem vārtiem, pēc tam aktivizējiet jauno `news.json` ID
- [ ] Pārbaudiet, vai mājas reklāmkarogā tiek izmantota lokalizēta kopija, un pēc vecāka ID noraidīšanas atkal parādās jauns ID

## Iegulto pakalpojumu dūmu pārbaude (v3.8.4+)

Pirms jebkura laidiena, kurā iekļautas iegulto pakalpojumu izmaiņas, pārbaudiet:

### Palaišana ar jaunu DB (atklāj migrāciju konfliktus — pievienots pēc v3.8.4 steidzamā labojuma)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — uzgaidiet 10 s, līdz sistēma tiek palaista
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` atgriež `"9router"` (NEVIS 404 un NEVIS 500). Tas apstiprina, ka migrācija `071_services.sql` ir lietota un ieraksts ir sākotnēji izveidots.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` atgriež 3 rindas.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` atgriež 2 rindas (apstiprina, ka `070_webhooks_kind_metadata.sql` ir lietota).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` tiek sekmīgi izpildīts — aizsargā pret turpmākiem konfliktiem.

### 9Router

- [ ] `POST /api/services/9router/install` atgriež 200 ar `installedVersion` mazāk nekā 2 min laikā
- [ ] `POST /api/services/9router/start` atgriež 200 un `state: "running"` mazāk nekā 30 s laikā
- [ ] `GET /api/services/9router/status` ziņo `health: "healthy"`
- [ ] `POST /v1/chat/completions` ar `"model": "9router/auto/..."` atgriež 200 (pilna maršrutēšana caur 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` atveido 9Router vietējo lietotāja saskarni starpniekserverī (bez tieša `127.0.0.1:port` iframe)
- [ ] `POST /api/services/9router/rotate-key` atgriež `{ keyRotated: true }`, un pakalpojums tiek tīri restartēts
- [ ] `POST /api/services/9router/stop` atgriež 200 un `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` atgriež SSE straumi ar `snapshot` notikumu, kas satur nesenās rindas
- [ ] Instalēšana vidē, kurā `npm` nav pieejams PATH, atgriež 500 ar saprotamu kļūdas ziņojumu (bez steka izsekojuma)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` atgriež 200 mazāk nekā 2 min laikā
- [ ] `POST /api/services/cliproxy/start` atgriež 200 un `state: "running"` mazāk nekā 30 s laikā
- [ ] `GET /api/services/cliproxy/status` ziņo `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` atgriež 200 un `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` atgriež SSE straumi

### Drošības regresija

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` atgriež `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` atgriež `403 LOCAL_ONLY`
- [ ] Kļūdu atbildes no `/api/services/*` nesatur `err.stack` vai absolūtus failu ceļus

## v3.8.0 + pārbaudes

Pirms jebkura v3.8.x laidiena nosūtīšanas pārbaudiet šos papildu vienumus:

- [ ] `omniroute --tray` sāknēšana uz macOS (systray2 ir instalēta `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` boots uz Linux (nepieciešams DISPLAY; gracioza kļūda, ja nav iestatīta)
- [ ] `omniroute --tray` zābaki uz Windows (PowerShell NotifyIcon, bez papildu bināriem failiem)
- [ ] `omniroute config tray enable` izveido automātiskās palaišanas ierakstu; atspējošana to noņem
- [ ] `npm install -g omniroute@<this-version>` palaiž pēcinstalēšanu bez fatālas izejas
- [ ] Atjaunināšanas ceļš saglabā neobligātos deps: `omniroute update --apply` un automātiskais atjauninātājs palaiž `npm install -g … --include=optional`, lai `optionalDependencies` (better-sqlite3, keytar un llmlingua SLM steks: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) izturētu atjauninājumu. Ultra `modelPath` SLM līmenim ir nepieciešams arī Tinybert modelis, kas tiek automātiski lejupielādēts `${DATA_DIR}/models/llmlingua` pirmajā lietošanas reizē. Pēcinstalēšana (`scripts/build/colocateOptionals.mjs`) pēc tam SLM neobligāto slēgšanu kopā novieto `dist/node_modules`, lai darbinieks atrisinātu SINGLE `@huggingface/transformers` ^4.3.2 gadījumu — savrupā izsekošana sagrupē tikai transformatorus, nevis dinamiski importētās izvēles, tāpēc bez tā darbinieks ielādētu llmlingua-2 un SLM-penqs transformatorus pret sakni.
- [ ] `omniroute status` darbojas bez `.env` (CLI marķiera ceļš, tikai cilpa)
- [ ] `curl http://localhost:20128/api/shutdown` atgriež 401 (vienmēr aizsargāts maršruts)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` atgriež 401 (cilpas aizsargs)
- [ ] SQLite izpildlaiks tiek atrisināts uz `bundled` pirmajā palaišanas reizē (komplektā binārs derīgs platformai)
- [ ] Kad `node_modules/better-sqlite3` tiek izdzēsts,SQLite izpildlaiks tiek atgriezts uz `runtime`
- [ ] Viedais MCP filtrs saspiež reālo `playwright-mcp browser_snapshot` izvadi (≥ samazinājums par 50%)
- [ ] Visi 10 `skills/omniroute*/SKILL.md` faili ir publiski ienesami, izmantojot neapstrādātu GitHub URL
- [ ] Ieslēgšanās vednis parāda “How It Works” līmeņa ceļvedi, veicot jaunu iestatīšanu
- [ ] Sākuma informācijas paneļa līmeņa pārklājuma logrīks parāda configured/active skaitu

---

## 3.9.0 LTS griezums (iemācīts 3.8.58)

Pēc v3.8.59 nākamā versija ir 3.9.0, un tās gals kļūst par diviem ilgstošiem atzariem: `stable/v3` (v3 LTS līnija, npm `latest`) un `develop` (v4, saspiesta līdz 4.0.0, npm `nightly`). branch/channel modelis, pārsūtīšanas ports un etiķetes ir [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) formātā; plāns ir [ROADMAP](../../ROADMAP.md) (3. fāze). Griezums darbojas vienu reizi; 3.8.58 mēģina to no gala līdz galam uz dakšas, un 3.8.59 noslēdz ar [GO/NO-GO kontrolsarakstu](./LTS_GO_NO_GO.md).

### Sausā darbība (tikai lasāma, droši jebkurā laikā)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` neizpilda neko: tas nolasa git un `gh` un izdrukā visu secību — priekšnosacījumi (avots tiek atrisināts, avota repozitorijai ir pilna vēsture — sekls klons nevar nospiest `stable/v3`, saņēmēja puse noraida pakotni pirmajā potētajā vecākajā, tāpēc tiek izgriezta no iepriekšējās atzīmes vai `git fetch --unshallow origin` versija, vispirms eksistē —, `package.json` ir `release-freeze` problēma ir atvērta, nav atvērta `Release branch not green` problēma esošajā laidiena filiālē — filiāle, kas neeksistē, ziņo par `?` nezināmu, nekad nav zaļa — omni-queue izlaiž laidienu PRs (G11: `config/merge-queue/config.json` derīgs, tā `bases` pārvalda laidiena filiāli, `mode` `live`, tā etiķete pastāv), un joprojām `release/*`-pust un dzēst noteikumus `stable/v3` vēl neeksistē), divi atzarojuma posmi, kas neaktivizētas darbplūsmas aktivizētāji un `develop` nosacījumi kļūst patiesi (un kuri paliek ierobežoti ar repozitorija mainīgo vai `if:` piesprausti kanoniskajai krātuvei), paredzamie dist-tagi (`latest` → 3.9.0, `next` un `nightly` tukši) un atgriešana. Iziet `0` = `RESULT: READY`, `1` = bloķēšanas priekšnosacījums neizdevās (`✗`), `2` = lietošanas kļūda. `--advisory <id,...>` pazemina čeku līdz brīdinājumam (`!`), to neslēpjot.

Palaidiet īsto griezumu sausajā režīmā, kamēr 3.9.0 izlaiduma iesaldēšana joprojām ir atvērta — zari tiek izveidoti pēc atzīmes un pirms 12.c fāze atceļ iesaldēšanu.

### 3.8.58 mēģinājums (tikai dakšai)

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

Izstrādes izsitumu izpilde ir veidota, izmantojot git santehniku (nav pieskarties nevienam darba kokam), un tā izciļ tos pašus piecus failus kā cikliskā atvēršana: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` un `docs/openapi.yaml`. `[4.0.0]` CHANGELOG sadaļa un tās i18n spoguļi tiek atvērti `develop` pēc tam, pirms tā pirmā PR. Skripts nekad nemainās npm dist-tags — atkārto tos, kas atrodas uz iepakojuma.

### PR priekšskatījuma artefakts (veidojiet vienreiz, reklamējiet tos pašus baitus)

`.github/workflows/preview-artifact.yml` izveido vienu ražošanas tarbolu no PR galvas un apstiprina šo precīzu būvējumu (#8084 slice (a)). Tikai tajā pašā krātuvē PRs ; nekas nav publicēts.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Izpilde veic `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, iesaiņo tarbolu, palaiž `npm run check:pack-boot` (viltus noslēpumus, īslaicīgu datu direktoriju), atkārtoti iepako un neizdodas, ja vien īssavilkums nav identisks, pēc tam ieraksta `artifact-identity.json` (head SHA, base SHA, no bundzq arch, hash , ABI, bundzq arch, lockfi veidot politiku — `scripts/release/artifact-identity.mjs`) un atestē tarball atsevišķā darbā. Priekšskatījuma reklamēšana nozīmē šī tarbola instalēšanu: nekad nepārbūvēt no avota.

### Izgriezums (3.9.0, pēc GO)

1. GO ierakstīts [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) formātā.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` izdrukas `RESULT: READY`.
3. Izveidojiet `origin` zarus ar roku, izmantojot komandas sausā palaišana drukā — skripts atsakās nospiest uz `origin`. Lai atkārtoti izmantotu pārskatīto izstrādes apņemšanos, vispirms palaidiet `--execute` mēģinājumu ar 3.9.0 galu; tas drukā gan SHAs, un tās pašas saistības var tikt nospiestas:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Aizsargājiet `stable/v3` un `develop` (kārtulu kopas + sapludināšanas rindu), pirms tiek parādīts pirmais PR.
5. Neaktīvās darbplūsmas ieslēdzas pēc filiāles esamības: `forward-port.yml` (nospiežot uz `stable/v3`), `validate-stable-pr.yml` (PRs uz `stable/v3`) un `nightly-v4-build.yml` (veido `develop`). Pirms palaišanas iestatiet `secrets.FORWARD_PORT_TOKEN` repozitorija noslēpumu (tā CI darbojas uz priekšu porta PRs); nakts publicēšana tiek izslēgta, līdz īpašnieks iestata repozitorija mainīgo `vars.NIGHTLY_PUBLISH` uz `true` un npm Trusted Publishing pieņem `nightly-v4-build.yml`. Kanāla izšķirtspēja ir `scripts/release/dist-tag.mjs`, ko izmanto `npm-publish.yml`.
6. Pārbaudiet kanālus: `npm view omniroute dist-tags --json` rāda `latest` = 3.9.0 un bez `next` / `nightly` līdz v4 publicēšanai.
7. Atcelšana, ja nepieciešams: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` un `npm dist-tag add omniroute@3.8.59 latest`.

---

## Atgriešana uz iepriekšējo versiju

Ja laidienā ir kritiska problēma:

1. `gh release edit vX.Y.Z --prerelease` (atzīmē, ka tas nav jaunākais)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (tikai tad, ja lietotāji to vēl nav sākuši izmantot)
3. Vai arī: veiciet steidzamu labojumu zarā `release/vX.Y.0` → ielāpa laidiens `vX.Y.(Z+1)`
4. Nekavējoties informējiet par to GitHub Discussions un Discord

## Stingrie noteikumi

- Nekad neveiciet komitus tieši zarā `main`
- Nekad neizmantojiet `git push --force` zarā `main` vai `release/*` zaros
- Nekad neizlaidiet Husky āķus (`--no-verify`)
- Nekad neiekļaujiet komitos noslēpumus, akreditācijas datus vai `.env` failus
- Testu pārklājumam jāsaglabājas ≥60/60/60/60 (priekšraksti/rindas/funkcijas/zari)
- Mainot produkcijas kodu mapēs `src/`, `open-sse/`, `electron/` vai `bin/`, vienmēr pievienojiet vai atjauniniet testus

## Automatizētā sinhronizācijas pārbaude

Pirms PR atvēršanas lokāli palaidiet dokumentācijas sinhronizācijas pārbaudi:

```bash
npm run check:docs-sync
```

CI arī izpilda šo pārbaudi failā `.github/workflows/ci.yml` (lint darbs).
