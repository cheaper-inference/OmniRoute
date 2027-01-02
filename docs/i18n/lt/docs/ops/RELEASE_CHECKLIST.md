# Release Checklist (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Supaprastintas išleidimo srautas, panaudojantis Claude kodo įgūdžius automatizuojant.
>
> **Laikykite queue/branch žalią tarp leidimų:** žr [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly). Veikia tai periodiškai — ir ypač** prieš** dėl šio kontrolinio sąrašo — PR leidimas pradedamas žaliai.

## Trumpai

```bash
# 1. Padidinkite versiją ir sugeneruokite CHANGELOG (įgūdis)
/version-bump-cc patch    # arba minor/major

# 2. Lokaliai paleiskite kokybės patikrą
npm run check              # statinė analizė ir testai
npm run test:coverage      # visa aprėpties patikra (60/60/60/60)

# 3. Sukompiliuokite ir atlikite bazinį patikrinimą
npm run build
npm run test:e2e           # neprivaloma, bet rekomenduojama

# 4. Sugeneruokite leidimą (įgūdis)
/generate-release-cc

# 5. Įdiekite (įgūdis)
/deploy-vps-both-cc        # arba akamai-cc / local-cc

# 6. Užfiksuokite leidimo įrodymus (įgūdis)
/capture-release-evidences-cc
```

## npm Patikimas leidimas (numatytasis nuo 3.8.51) — surengtas pagal užklausą, tiesioginis kaip atsarginis

`npm-publish.yml` skelbia per** npm patikima leidyba (OIDC)** pagal numatytuosius nustatymus: `stage-npm` užduotis (priglobta „github“) pakeičia GitHub id-žetoną į trumpalaikį npm kredencialą, skirtą tos — metu. Tai yra apeiti npm sankcijas dabar, kai žetonai, kurie praleidžia 2FA, yra panaikinami; jis atkuria visiškai automatinį srautą, kurį projektas turėjo iki v3.8.48, išlaikant WS1.3 garantiją (nutekėjęs prieigos raktas negali paskelbti vien — nėra prieigos rakto).

**Vienkartinė sąranka (savininkas):** npmjs.com → paketas `omniroute` → Nustatymai → _Trusted Publisher_ → GitHub: savininkas `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml` (aplinka: nėra). Kol tai neegzistuoja, automatinis veiksmas nepavyksta naudojant `ENEEDAUTH`: iš naujo išsiųsti naudojant `publish_mode=staged` (žemiau) arba `direct`.

**Būtina prieš kiekvieną žymą:** išsiųsti `npm-publish.yml` su `dry_run=true` galutiniame įsipareigojime. Jis sukuria, pakuoja, paleidžia ir įdiegia tarbalą taip, kaip tai daro publikavimas, neskelbdamas; vykdymo suvestinė įrašo SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Žalia** reiškia `publish` ir kiekviena `validate-npm-install` dalis pavyko, o leidybos darbai buvo praleisti.
- **Raudona** reiškia, kad nėra žymos: pataisykite išleidimo šaką ir repetuokite naują galvą.
- Repetuokite dar kartą, kai išsiųstas failas pasikeitė po repeticijos arba kai jis yra senesnis nei 24 valandos: `npm install` nustato priklausomybės diapazonus paleidimo dieną.
- Žyma eina į `main` įsipareigojimą. Paleiskite `git fetch origin main`. Jei `git diff --name-only <rehearsed commit> origin/main` pateikiamas siunčiamo failo sąrašas, taip pat kartokite `main` (`--ref main`).

### Pakopinis leidimas (pagal užklausą — `publish_mode=staged`)

npm-publish darbo eiga nebeskelbia tiesiogiai: ji paleidžia supakuotą tarbalą (`check:pack-boot`) ir paleidžia `npm stage publish` — tikslius baitus, įrašytus registre,** neįrengiamas** kol savininkas patvirtins. Žmogaus 2FA vartai persikėlė AFTER įrodymą, o ne prieš jį.

**Savininko srautas po darbo eigos tampa žalias:**

1. `npm stage list omniroute` — suraskite etapo ID (taip pat atspausdintas darbo eigos suvestinėje).
2. Patikrinkite pakopinius baitus (rekomenduojama): `npm stage download <id>`, tada įdiekite atsisiųstą tarbalą į laikinąjį priešdėlį ir paleiskite jį (`npm run check:pack-boot` automatizuoja tą patį paketą → install → įkrovos verdiktą CI).
3. `npm stage approve <id>` — 2FA raginimas IS paskelbti. `npm stage reject <id>` išmeta.
4. Tinklas po paskelbimo: patvirtinimo priemonė po paskelbimo (v3.8.49 plano WS1.4) įdiegia paskelbtą versiją iš viešojo registro į švarų konteinerį ir ją paleidžia.

**Avarinis atsarginis variantas:** `workflow_dispatch` su `publish_mode=direct` atkuria senąjį tiesioginį `npm publish` (naudokite tik tuo atveju, jei pati inscenizacija veikia netinkamai; įrašykite kodėl).

**Vienkartinis grūdinimas (savininkas, npmjs.com):** sukonfigūruokite patikimą leidėją `omniroute` tik etapo režimu, kad nutekėjęs ilgalaikis prieigos raktas negalėtų `npm publish` tiesiogiai iš bet kurios — CI gali tik paleisti; tik savininko 2FA leidimai.

**Sugedusių artefaktų knygelė (nepakeista):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` kaip numatytasis refleksas (minutės, grįžtamasis); `npm unpublish` tik 72h/no-dependents lange ir niekada kaip pirmasis žingsnis. Docker: niekada neperrašykite versijos žymos. — atšaukimas nukreipia `latest` į paskutinį gerą santrauką.

**Docker Hub `latest` (reikalingas kiekviename stabiliame SemVer publikacijoje):** `docker-publish` darbo eiga turi būti pažymėta** tiek** `X.Y.Z` ir, kai `should-promote-latest.sh` sutinka, tai yra didžiausias stabilus SemVer, `:latest` su** tas pats santrauka** . Po darbo: „Hub `latest` santrauka prilygsta naujai SemVer santraukai ir `last_updated` perkelta. Nepalikite `:latest` senesnės versijos versijoje, o laidos pastabose kalbama apie pataisymus, kurie egzistuoja tik „git“. Sukurti greitas pradžias naudoti `:latest`; GitOps turėtų nuolat prisegti `X.Y.Z`. Žr. [Docker išleidimo kanalus](../guides/DOCKER_GUIDE.md#release-channels) ir #10317.

**Docker Hub“ organizacijos saugykla (`cheaperinference/omniroute`):** Docker Hub negali perkelti saugyklos tarp vardų erdvių, todėl `diegosouzapw/omniroute` išsaugo savo ištraukimo istoriją ir kiekvieną leidimą, o `mirror-org-dockerhub` užduotis `docker-publish` nukopijuoja kiekvieną išleistą versiją (ir `:latest` kai paaukštinama) iš `ghcr.io/cheaper-inference/omniroute` į organizacijos saugyklą. Tam reikia `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` paslapčių; be jų darbas lieka žalias su įspėjimu „Docker Hub org veidrodis praleistas“, o kiti registrai skelbiami įprastai. Jei norite vėliau ten paskelbti išleistą versiją, paleiskite** Veiksmai → Veidrodinis Docker vaizdas į Docker Hub organizaciją → Paleisti darbo eigą** su `version=X.Y.Z` (ir `promote_latest` aukščiausios stabilios versijos atveju): jis kopijuoja esamus vaizdus, be perstatymo. Tos saugyklos Docker Hub“ apžvalga nustatyta ranka: ją redaguojantis API atmeta organizacijos prieigos prieigos raktus. Įklijuokite `deploy/dockerhub/README.md` turinį – tą patį failą, kurį publikavimo darbo eiga siunčia į `diegosouzapw/omniroute`.

Ta pati darbo eiga taip pat nukopijuoja kiekvieną leidimą į seną GHCR paketą `ghcr.io/diegosouzapw/omniroute` iki 2027-06-30, todėl prie jo vis dar prisegti diegimai nuolat atnaujinami; jo indekse yra aprašymas „perkelta į `ghcr.io/cheaper-inference/omniroute`“. Jam reikalingas `GHCR_LEGACY_TOKEN` secret (klasikinis asmeninės prieigos raktas `diegosouzapw` su `write:packages`); be jo praleidžiamas darbas su įspėjimu „Senas GHCR veidrodis praleistas“.

### Kandidatas į šaldytą atvaizdą

`docker-publish` praleidžia pastūmimus į atleidimo šaką, kai ji nustoja būti numatytoji šaka. Prieš pažymėdami, paleiskite rankiniu būdu**Docker kandidato vaizdas** su `ref` nustatyta į fiksuoto leidimo šaką arba visišką įsipareigojimą SHA. Darbo eiga sukuria vaizdą, tikrina prisijungimo duomenis ir prieigos raktus ir pagal numatytuosius nustatymus išlaiko vaizdą kaip 3 dienų paleidžiamą artefaktą jo neskelbdamas.

### DigitalOcean Marketplace vaizdas

Kai darbo eiga pasiekia numatytąją šaką, [DigitalOcean Marketplace vaizdo darbo eiga](../../.github/workflows/digitalocean-marketplace.yml) gali būti sėkminga** Paskelbti Docker Hub** paleisti stabilią žymą. Saugyklos kintamasis `DO_MARKETPLACE_AUTO` numatytasis neautomatinis išsiuntimas tik tada, kai jis nenustatytas arba `off`. Naudokite `build` momentinei nuotraukai ir HTTPS dūmų testui arba `submit`, kad taip pat išsiųstumėte patikrintą momentinę nuotrauką peržiūrėti. Automatiškai paleidžiama praleisti versijas su esama momentine nuotrauka.

Išsiųskite rankiniu būdu su leidimo versija, kad galėtumėte atkurti. Numatytasis `submit=false` konstravimas ir dūmų bandymai; `submit=true` taip pat pateikia. Abiejuose aktyvikliuose reikia atitikti leidimo žymos ir `cheaperinference/omniroute:latest` santraukas. Kredencialų ir įrašo patvirtinimo ieškokite [vaizdo rinkinyje](../../deploy/digitalocean/README.md).

## Spartusis karštųjų pataisų kelias (žyma `hotfix`)

PR su žyma `hotfix` praleidžia sudėtingą CI matricą (9 segmentų E2E, aprėpties kartelę,
quality-gate, quality-extended) ir palieka sparčias, patikimas patikras: komponavimą,
modulių segmentus, integracinius testus, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
ir tar archyvo paleidimo dūminį testą (`check:pack-boot`). Tikslas: žalia būsena per ≤15 min., o ne per ~33 min.

**Naudojimo politika — privalomos visos keturios sąlygos (parengta pagal Chromium/VS Code/Node avarinius kelius):**

1. **Kritiškumas**: produkcinė aplinka neveikia — paskelbtas artefaktas užstringa paleidžiant /
   saugos pataisa / problema paveikia kiekvieną leidimo naudotoją. „Svarbu“ nereiškia „neveikia“.
2. **Įgaliojimai**: tik saugyklos savininkas priskiria žymą `hotfix`. Žyma YRA
   patvirtinimas — niekada nepriskirkite jos patys kampanijos PR.
3. **Įrodymai**: PR apraše pateikiama nuoroda į ankstesnį visiškai žalią sudėtingą vykdymą (rinkinį,
   kurį praleistos užduotys patikrintų pakartotinai) ir į pačios pataisos testą, kuris iš pradžių nepavyko, o po to pavyko.
4. **Apimtis**: tik cherry-pick — minimali pataisa, jokių pertvarkymų ar papildomų pakeitimų.

Praleista aprėpties / kartelės sritis iš naujo patikrinama per kitą visą vykdymą
leidimo šakoje (nuolat žalia leidimo būsena) — šis kelias praleidžia LAUKIMĄ, bet niekada ne patikrą.
Pakeitimai, apimantys tik testus (visi failai yra `tests/`, nė vieno nėra `tests/e2e/`), automatiškai praleidžia E2E
matricą be jokios žymos.

## Išsamus kontrolinis sąrašas

### Išankstinis leidimas

- [ ] Visi PRs skirti šiam leidimui, yra sujungti su `release/vX.Y.0`
- [ ] Visi šios versijos atidaryti Linear/issue elementai yra uždaryti arba perkelti į kitą etapą
- [ ] CI žalia ant `release/vX.Y.0` šakos
- [ ] Kode nėra `TODO(release)` žymeklių: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` pagrindinis vaizdas atnaujintas (šiuo metu `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versija ir pakeitimų žurnalas

- [ ] Vykdykite `/version-bump-cc <patch|minor|major>` (Claude Code įgūdžius)
  - Nelygumai `package.json`, `electron/package.json`
  - Atkuria `CHANGELOG.md` iš git įsipareigojimų nuo paskutinės žymos
  - Atnaujina README.md ženklelius
- [ ] Rankiniu būdu peržiūrėkite CHANGELOG.md ir, jei reikia, išvalykite įsipareigojimo pranešimus
- [ ] Įsitikinkite, kad naujausia `CHANGELOG.md` semver dalis atitinka `package.json` versiją
- [ ] Laikykite `## [Unreleased]` kaip pirmąją pakeitimų žurnalo skiltį būsimiems darbams
- [ ] Atnaujinti `docs/openapi.yaml` → `info.version` turi būti lygus `package.json` versijai

### Kodo kokybė

- [ ] `npm run lint` — 0 klaidų (įspėjimai yra iš anksto)
- [ ] `npm run typecheck:core` — švarus
- [ ] `npm run typecheck:noimplicit:core` — švarus (griežtas)
- [ ] `npm run check:cycles:ratchet` — užšalusiose `metrics.cycles` lubose (be `check:cycles` išeina 1 bet kuriame cikle, #15281)
- [ ] `npm run check:any-budget:t11` — neviršija biudžeto
- [ ] `npm run check:route-validation:t06` — švarus
- [ ] `npm run check:node-runtime` — palaikomos vykdymo trukmės grindys (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; suderinta su `package.json` `engines`)

### Testavimas

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — leidimas (MCP serveris, autoCombo, talpykla)
- [ ] `npm run test:coverage` — vartai 60/60/60/60 patenkinti (statements/lines/functions/branches)
- [ ] `npm run test:integration` — leidimas (jei pakeitimų, palieskite DB / tvarkytojai)
- [ ] `npm run test:combo:matrix` — pass (kombinuotos strategijos matrica: deterministiškai įrodo visų 22 viešųjų maršrutų parinkimo strategijų pasirinkimo sprendimus; paleidžiama palietus kombinuotą maršrutą, strategijos sprendimą arba atsarginę logiką)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (vartuojami realūs dūmai prieš srovę; gaunamas tik skaitomas DB momentinis vaizdas iš VPS `root@192.168.0.15`; pasiekia tikrus teikėjus, kainuoja kreditus; niekada neveikia CI; praleidžia švariai be vartų)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 HTTP scenarijai prieš tiesioginį `.15` serverį per paprastą mazgą ESM; reikia `ssh root@192.168.0.15`; creates/deletes tik `__live_test__*` derinius; pasiekia tikrus teikėjus; niekada neveikia CI)
- [ ] `npm run test:e2e` — leidimas (UI pakeitimai)
- [ ] `npm run test:protocols:e2e` — leidimas (MCP/A2A pakeitimai)
- [ ] `npm run test:ecosystem` — pass

### Kabliukai (patvirtinti Husky)

Husky kabliukai gyvena `.husky/` ir automatiškai paleidžiami atliekant git operacijas.

- **išankstinis įsipareigojimas:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **išankstinis paspaudimas:** greitieji deterministiniai vartai — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktyvuotas 2026-06-13). Tyčia neįtraukia `test:unit` (lėtas; apima CI `test-unit` užduotis).
  - Prieš stumdami atlaisvinimo šakas, paleiskite `npm run test:unit` rankiniu būdu.

Jei kabliukas nepavyksta: išspręskite pagrindinę problemą, neapeikite naudodami `--no-verify`.

### Įprasti įsipareigojimai

Visi su leidimu susiję įsipareigojimai turi atitikti `type(scope): subject` formatą.

**Tinkami tipai:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Galiojančios apimties:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `executors` `ci` `authz` `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `translator`, `domain`

Neveikiantys pakeitimai: po apimties pridėkite `BREAKING CHANGE:` poraštę arba `!` (pvz., `feat(api)!: drop /v0`).

### Dokumentacija

- [ ] `npm run check:docs-sync` leidimai (automatinis paleidimas iš anksto patvirtinus)
- [ ] `npm run check:docs-all` praeina. Jo patariamasis `check:deprecated-versions` žymi versijas, aiškiai priskirtas OmniRoute (3.6.x ir senesnėms), ir nepaiso datų.
- [ ] `npm run check:env-doc-sync` išeina 0 — kodas ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env sutartis nepažeista
- [ ] `npm run check:doc-links` išeina 0 — po restruktūrizavimo nėra sugadintų vidinių kainų mažinimo nuorodų
- [ ] `docs/architecture/ARCHITECTURE.md` įvertino storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` peržiūrėta dėl env var ir veiklos dreifo
- [ ] Jei `.env.example` pasikeitė: `docs/reference/ENVIRONMENT.md` atnaujinta
- [ ] Jei nauja funkcija turi UI: `docs/guides/USER_GUIDE.md` ją mini
- [ ] Jei naujoje funkcijoje yra API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` atnaujinta
- [ ] Jei nauja funkcija yra modulis: yra skirta `docs/<MODULE>.md`
- [ ] Jei pakeitimas sulaužomas: `docs/guides/TROUBLESHOOTING.md` turi perėjimo pastabą

### i18n

- [ ] `npm run i18n:check` išeina iš 0 — vertimo būsenos (`.i18n-state.json`) sinchronizuodamas su šaltinio dokumentais (griežtuoju režimu nėra nukrypusių šaltinių; įspėjimo režimo patarimas yra priimtinas, kai dokumentai pataisyti paskutinę minutę, tačiau prieš priskiriant žymą turi būti 0)
- [ ] `npm run i18n:check-ui-coverage` išeina iš 0 — kiekvienos UI lokalės 80 % aprėpties ribose arba virš jos
- [ ] `npm run i18n:sync-ui:dry` praneša apie 0 trūkstamų raktų visose 66 tikslinėse lokalėse (kiekvienoje lokalėje, išskyrus `en` šaltinį)
- [ ] Jei pasikeitė šaltinio anglų kalbos dokumentai, prieš pažymėdami paleiskite `npm run i18n:run` (reikia `OMNIROUTE_TRANSLATION_API_KEY` `.env`)
- [ ] Vertimo įnašas gali būti atidėtas kitam leidimui, jei jis yra nedidelis (kūrinys CHANGELOG)

### Duomenų bazių perkėlimas

- [ ] Jei `src/lib/db/migrations/` turi naujų failų:
  - [ ] Kiekviena migracija yra idempotenta (`CREATE TABLE IF NOT EXISTS` ir kt.)
  - [ ] Perkėlimai, susiję su sandoriais
  - [ ] Teisingai sunumeruota (nėra tarpų iš eilės)
- [ ] Išbandykite naują diegimą: ištrinkite `~/.omniroute/omniroute.db` ir paleiskite `npm run dev`
- [ ] Išbandykite esamą diegimą: sukurkite atsarginę kopiją DB, paleiskite perkėlimą, patikrinkite schemą
- [ ] WAL failai (`-wal`, `-shm`) tvarkomi teisingai , jei perkėlimas perrašo lenteles

### Teikėjų katalogas (patvirtinta Zod)

- [ ] `src/shared/constants/providers.ts` Zod schema galioja įkėlimo metu
  - [ ] Visi teikėjai turi privalomus laukus (`id`, `label`, `kind` ir kt.)
  - [ ] `freeNote` numatyta naujiems nemokamiems teikėjams
  - [ ] OAuth teikėjai turi `oauthConfig` registruotą `src/lib/oauth/constants/oauth.ts`
- [ ] Jei pridėtas naujas teikėjas: atitinkamas vykdytojas `open-sse/executors/`
- [ ] Jei ne OpenAI formatas: vertėjas `open-sse/translator/`
- [ ] Modeliai registruoti `open-sse/config/providerRegistry.ts`
- [ ] Vienetų testai `tests/unit/` apima teikėjų klasifikaciją ir maršrutą

### Stalinis kompiuteris (Electron)

Jei `electron/` pasikeitė:

- [ ] `npm run electron:smoke:packaged` praeina
- [ ] Konstrukcijos išbandytos bent vienam iš `:win`, `:mac`, `:linux`
- [ ] Kodo pasirašymo sertifikatų galiojimo laikas nepasibaigęs (jei pasirašoma)
- [ ] `electron/package.json` versija atitinka root `package.json`
- [ ] Automatinio atnaujinimo kanalo rodyklė atnaujinta, jei išleidžiama į `stable`

### Sukurti išdėstymą

Saugykla naudoja tris skirtingus išvesties katalogus — niekada jų nemaišykite:

| Katalogas | Tikslas                                                 | Stebimi?       |
| --------- | ------------------------------------------------------- | -------------- |
| `src/`    | Programos šaltinis (TypeScript / TSX)                   | Taip           |
| `.build/` | Sukurti tarpinius — `next build` išvestį (`distDir`)    | Ne (nepaisoma) |
| `dist/`   | Siunčiamas npm paketas — surinktas `assembleStandalone` | Ne (nepaisoma) |

> **Operatoriaus pastaba:** nuotolinis VPS vaizdų katalogas išlieka `/usr/lib/node_modules/omniroute/app/`. Tik** in-repo** kūrimo išvestis perkelta (`app/` → `dist/`). Diegdami įgūdžius rsync `dist/` turinį nuotoliniame `app/` dir — nereikia keisti VPS kelio.

**Vienos konstrukcijos srautas:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Ar NOT paleiskite `npm run build` o po to atskirą `npm run build:cli` skirtą — diegti, naudokite `npm run build:release` kuris atlieka švarų + sentinel atstatymą viena komanda.

### Artefaktų patvirtinimas

- [ ] `npm run build:release` pavyksta ir `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — be `app.__qa_backup`, `scripts/scratch`, `package-lock.json` ar kitų vietinių likučių
- [ ] `dist/server.js` egzistuoja po sukūrimo
- [ ] Pasirenkamas vietinis paketinis vykdymo laikas: `npm run dev:candidate -- validate` po to, kai `npm run dev:candidate -- build` paleidžia supakuotą tarballą izoliuotame `DATA_DIR` ir patikrina `/api/health` + `/v1/models` (žr. [indėlį Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Žymėjimas ir išleidimas

- [ ] Prieš sujungiant leidimą PR: kiekviena kojelė**Docker diegimo patvirtinimas** pavyko ant galvos. Uždarius PR atšaukiami paleidimai, kurie vis dar yra eilėje arba vykdomi
- [ ] Prieš žymą: `npm-publish.yml` repeticija (`dry_run=true`) yra žalia, kad būtų galima pažymėti ( [išsamiau](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Išleidimo PR galvoje `Lint`, `Build` ir `Unit Tests` darbai baigti kaip `success`. `Gate / CI` taip pat praeina, kai jie buvo praleisti
- [ ] Sujungę paleiskite `git fetch origin main` ir palyginkite failus: `git diff --name-only <release PR head> origin/main`. Nėra išvesties reiškia, kad `main` turi tuos pačius failus kaip ir PR. Prieš žymą palaukite kiekvieno `main` vykdymo užduoties, nes kai kurie paleidžiami tik ten, pvz., `Ecosystem E2E` ir `Electron Package Smoke`. Išimtys yra `Unit Tests`, kurios jau perdavė PR, ir darbai, kuriems jų reikia: `Coverage`, `SonarQube`, `Gate / CI` ir `CI Dashboard`. Perskaitykite juos, kai baigsis bėgimas. Raudonas darbas sustabdo žymą, kol kas nors ją perskaitys. Bet koks išėjimas reiškia laukti viso bėgimo. Bet kuriuo atveju reikia atlikti npm repeticiją ir aukščiau pateiktus Docker diegimus
- [ ] Vykdykite `/generate-release-cc` (Claude Code įgūdžius):
  - Sukuria žymą `vX.Y.Z`
  - Stumia žymą ir šaką
  - Atidaro GitHub leidimą su pakeitimų žurnalo korpusu
  - Pritvirtina Electron montuotojus (jei jie pastatyti)

Išleidimo statistika gaunama iš žymos `CHANGELOG.md`, todėl prieš žymėdami patikrinkite jos sumas. Institucija, sudaryta prieš paskutinį susitaikymą, gali turėti ir kitokią reikšmę. Pateikite abu failus kartu** po žymėjimo** ir sustabdyti, jei atvaizdavimas nepavyks. Visa knyga gali viršyti GitHub 125 000 simbolių teksto limitą, todėl ji įtraukiama į priedą, o turinys išsaugo kuruojamą juodraštį su pažymėta statistika.

- [ ] Arba rankiniu būdu:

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

Trečiasis argumentas yra kuruojamas Markdown juodraštis: atnaujinimo pastabos, akcentai ir kreditai. Be jo, turinys turi tik pažymėtą statistiką ir priedo rodyklę.

Naudokite naują išvesties katalogą. Juodraštyje turi būti viena `Release by the numbers` sekcija su abiem bendraautorių eilutėmis. Jei šalia jo yra `Entries by type` etiketė, po jos turi būti lentelė. Pateikėjas pakeičia sukurtas lenteles pažymėta versija ir išlaiko aplinkinius akcentus; ji niekada neskaito darbo medžio pakeitimų žurnalo ir neperskaičiuoja bendraautorių sumų. Prieš paskelbdami arba atnaujindami GitHub leidimą, patikrinkite pateiktą turinį ir išteklius. Neskelbti ankstesnio juodraščio.

### Dislokuoti

Naudodami lengvą rsync srautą naudokite įgūdžius — no `npm pack`, no `npm i -g`:

- [ ] Naudokite diegimo įgūdžius, atitinkančius tikslą:
  - `/deploy-vps-local-cc` — vietinis VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — abu
- [ ] Prieš įdiegdami, patvirtinkite `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Sukūrimas turi būti vykdomas ten, kur `node_modules` yra tikra (pagrindinis atsiskaitymas arba `npm ci`'d worktree — NOT simbolinis darbo medis)
- [ ] Dūmų bandymo įdiegtas pavyzdys:
  - Atidaryti `/dashboard/health` → patikrinti versijos eilutė atitinka leidimą
  - Vykdykite `/v1/chat/completions` užklausą prieš žinomą teikėją
  - Patikrinkite, ar `/api/monitoring/health` grąžina `CLOSED` grandinės pertraukiklius
  - Patvirtinkite MCP transports atsakymą (`/mcp` HTTP, `/mcp-sse` SSE)

### Po išleidimo

- [ ] Prieš atidarydami PR, kuris grąžina `main` į kitą leidimo šaką, paleiskite katalogo taisyklę, su kuria susidurs PR. Vykdykite jį pačioje PR šakoje (išleidimo šakoje jis spausdina `SKIP`), nustatydami `BASE_SHA` į išleidimo šakos galą: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, tada vėl su `--catalog=cli`. Atidarykite PR paruoštą peržiūrai, o ne kaip juodraštį
- [ ] Vykdykite `/capture-release-evidences-cc` (Claude Code įgūdžius)
  - Užfiksuoja WebP screenshots/recordings naujų funkcijų
  - Pridedama prie išleidimo pastabų / tinklaraščio įrašo
- [ ] Atnaujinkite GitHub Discussions / Discord su pranešimu apie išleidimą
- [ ] Atidarykite kitos versijos etapą
- [ ] Jei kritiška: prisegkite diskusiją arba įrašą `news.json` kad gautumėte reklamjuostę programoje

### Radaro viešojo paleidimo vartai

„Radaro“ pranešimas yra sąmoningai susijęs su `active: false`. Aktyvinimas yra atskiras pakeitimas po to, kai įrodomas kiekvienas toliau pateiktas elementas:

- [ ] Visi sukrauti radaro PRs yra sujungti, o atleidimo antgalis CI yra žalias
- [ ] Įdiekite ir patvirtinkite, kad radaro ekranai matomi pagal numatytuosius nustatymus, o sklaidos kanalo sinchronizavimas bus neaktyvus, kol neprisijungsite
- [ ] Rūkykite `GET /planos`, `/termos`, `/privacidade` ir `/reembolso` pavadintame radaro pagrindiniame kompiuteryje
- [ ] Įrašų operatorius identity/contact/address ir savininko patvirtinta teisinė peržiūra privačioje paslaugoje
- [ ] Atlikite pratimą „Stripe Checkout“ ir pasirašytą „Webhook“ tik bandomuoju režimu
- [ ] Atlikite vieną šifruotą operacijos el. pašto pristatymą naudodami patvirtintą sender/domain
- [ ] Įrodykite atsarginės kopijos atkūrimą ir vieną prižiūrimą, riboto biudžeto tyrimą
- [ ] Prieš priimdami donorystės įrodymus, patvirtinkite BRL/PIX peržiūros politiką
- [ ] Įgalinkite viešą patikrą tik po ankstesnių vartų, tada suaktyvinkite naująjį `news.json` ID
- [ ] Patikrinkite, ar pagrindiniame reklamjuostėse naudojama lokalizuota kopija ir, atmetus senesnį ID, vėl pasirodo naujas ID

## Įterptųjų paslaugų bazinis patikrinimas (v3.8.4+)

Prieš išleidžiant bet kurią versiją, kurioje yra įterptųjų paslaugų pakeitimų, patikrinkite:

### Paleidimas su nauja DB (aptinka migracijų konfliktus — pridėta po v3.8.4 skubaus pataisymo)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — palaukite 10 s, kol sistema bus paleista
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` grąžina `"9router"` (NE 404 ir NE 500). Tai patvirtina, kad migracija `071_services.sql` pritaikyta ir įrašas sukurtas.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` grąžina 3 eilutes.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` grąžina 2 eilutes (patvirtina, kad `070_webhooks_kind_metadata.sql` pritaikyta).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` sėkmingai įvykdomas — apsaugo nuo būsimų konfliktų.

### 9Router

- [ ] `POST /api/services/9router/install` per mažiau nei 2 min grąžina 200 su `installedVersion`
- [ ] `POST /api/services/9router/start` per mažiau nei 30 s grąžina 200 ir `state: "running"`
- [ ] `GET /api/services/9router/status` pateikia `health: "healthy"`
- [ ] `POST /v1/chat/completions` su `"model": "9router/auto/..."` grąžina 200 (visas maršruto parinkimas per 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` atvaizduoja savąją 9Router sąsają tarpinio serverio viduje (be tiesioginio `127.0.0.1:port` iframe)
- [ ] `POST /api/services/9router/rotate-key` grąžina `{ keyRotated: true }`, o paslauga švariai paleidžiama iš naujo
- [ ] `POST /api/services/9router/stop` grąžina 200 ir `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` grąžina SSE srautą su `snapshot` įvykiu, kuriame pateikiamos naujausios eilutės
- [ ] Diegiant aplinkoje, kurios PATH nėra `npm`, grąžinama 500 su aiškiu klaidos pranešimu (be dėklo sekimo informacijos)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` per mažiau nei 2 min grąžina 200
- [ ] `POST /api/services/cliproxy/start` per mažiau nei 30 s grąžina 200 ir `state: "running"`
- [ ] `GET /api/services/cliproxy/status` pateikia `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` grąžina 200 ir `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` grąžina SSE srautą

### Saugumo regresija

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` grąžina `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` grąžina `403 LOCAL_ONLY`
- [ ] Klaidų atsakymuose iš `/api/services/*` nėra `err.stack` ar absoliučių failų kelių

## v3.8.0 + patikrinimai

Prieš siųsdami bet kokį v3.8.x leidimą, patikrinkite šiuos papildomus elementus:

- [ ] `omniroute --tray` paleidžiama macOS (systray2 įdiegta į `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` boots ant Linux (reikia DISPLAY; grakšti klaida, jei nenustatyta)
- [ ] `omniroute --tray` boots on Windows (PowerShell NotifyIcon, be papildomų dvejetainių failų)
- [ ] `omniroute config tray enable` sukuria automatinio paleidimo įrašą; išjungti jį pašalina
- [ ] `npm install -g omniroute@<this-version>` veikia po įdiegimo be mirtino išėjimo
- [ ] Atnaujinimo kelyje išlaikomi pasirenkami deps: `omniroute update --apply` ir automatinis naujinimo įrankis veikia `npm install -g … --include=optional` todėl `optionalDependencies` (better-sqlite3, keytar ir llmlingua SLM stack: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) išgyvena atnaujinus. Ultra `modelPath` SLM pakopai taip pat reikia Tinybert modelio, kuris pirmą kartą naudojant automatiškai atsisiunčiamas į `${DATA_DIR}/models/llmlingua`. Po įdiegimo (`scripts/build/colocateOptionals.mjs`) tada kartu nustato SLM pasirenkamą uždarymą į `dist/node_modules`, kad darbuotojas išspręstų SINGLE `@huggingface/transformers` ^4.3.2 egzempliorių — atskiras sekimas sujungia tik transformatorius, o ne dinamiškai importuojamus pasirenkamus elementus, todėl be to darbuotojas įkeltų llmlingua-2 ir SLM-penqs transformatorius prieš šaknį.
- [ ] `omniroute status` veikia be `.env` (CLI prieigos rakto kelias, tik grįžtamasis ryšys)
- [ ] `curl http://localhost:20128/api/shutdown` grąžina 401 (visada apsaugotas maršrutas)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` grąžina 401 (atgalinis apsauga)
- [ ] SQLite vykdymo laikas pirmą kartą paleidžiamas į `bundled` (dvejetainis paketas galioja platformai)
- [ ] SQLite vykdymo laikas grįžta į `runtime` kai ištrinama `node_modules/better-sqlite3`
- [ ] Išmanusis MCP filtras suspaudžia tikrą `playwright-mcp browser_snapshot` išvestį (≥ sumažinimas 50%)
- [ ] Visi 10 `skills/omniroute*/SKILL.md` failų yra viešai gaunami naudojant neapdorotą GitHub URL
- [ ] Prisijungimo vedlys rodo naujos sąrankos pakopos apžvalgą „Kaip tai veikia“.
- [ ] Pagrindinis prietaisų skydelio lygio aprėpties valdiklis rodo configured/active skaičių

---

## 3.9.0 LTS pjūvis (repetuota 3.8.58)

Po v3.8.59 kita versija yra 3.9.0, o jos galas tampa dviem ilgalaikėmis šakomis: `stable/v3` (v3 LTS linija, npm `latest`) ir `develop` (v4, 4.0.0, npm `nightly`). branch/channel modelis, prievadas ir etiketės yra [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; planas yra [ROADMAP](../../ROADMAP.md) (3 fazė). Pjūvis vyksta vieną kartą; 3.8.58 repetuoja iki galo ant šakutės, o 3.8.59 užbaigia su [GO/NO-GO kontroliniu sąrašu](./LTS_GO_NO_GO.md).

### Sausas veikimas (tik skaitomas, saugus bet kuriuo metu)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` nieko nevykdo: nuskaito git ir `gh` ir spausdina visą seką — išankstinės sąlygos (šaltinis išsprendžia, šaltinio saugykla turi visą istoriją — seklus klonas negali stumti `stable/v3`, priimančioji pusė atmeta paketą pirmoje įskiepytoje pirminėje dalyje, todėl iškirpta iš ankstesnio klono arba `git fetch --unshallow origin` versija yra pirma — problema atidaryta, nėra atviros `release-freeze` problemos esamoje leidimo šakoje `package.json` filialas — kuris neegzistuoja, praneša `Release branch not green` `?`, niekada žalias — visa eilė nukreipia leidimą PRs (G11: `config/merge-queue/config.json` galioja, jos `bases` tvarko leidimo šaką, `mode` `live`, jos etiketė egzistuoja ir vis dar blokuoja `stable/v3`, ir panaikinimą). `release/*` dar neegzistuoja), du atšakos žingsniai, kurie neveikiančios darbo `if:` `develop` tampa teisingi (ir kurie lieka apriboti saugyklos kintamuoju arba prisegti prie kanoninės saugyklos), numatomos dist-žymos (`latest` → 3.9.0, `next` ir `nightly` tuščias) ir atšaukimas. Išeiti iš `0` = `RESULT: READY`, `1` = a blokavimo išankstinė sąlyga nepavyko (`✗`), `2` = naudojimo klaida. `--advisory <id,...>` pažemina čekį į įspėjimą (`!`) jo neslėpdamas.

Vykdykite tikrąjį pjūvio sausąjį paleidimą, kol 3.9.0 išleidimo užšaldymas vis dar atidarytas, — šakos sukuriamos po žymos ir prieš 12c etapui panaikinant užšalimą.

### 3.8.58 repeticija (tik šakutė)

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

Kūrimo įtaisas yra sukurtas naudojant git santechniką (nepaliečiamas joks darbinis medis) ir sujungiami tie patys penki failai, kaip ir ciklo atidarymas: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` ir `docs/openapi.yaml`. `[4.0.0]` CHANGELOG sekcija ir jos i18n veidrodžiai atidaromi `develop` vėliau, prieš pirmąjį PR. Scenarijus niekada —.

### PR peržiūros artefaktas (sukurti vieną kartą, reklamuoti tuos pačius baitus)

`.github/workflows/preview-artifact.yml` sukuria vieną gamybos tarballą iš PR galvutės ir patvirtina tą tikslią konstrukciją (#8084 skiltis (a)). Tik ta pati saugykla PRs ; nieko neskelbiama.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Vykdymas atlieka `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, supakuoja tarball, paleidžia `npm run check:pack-boot` (netikros paslaptys, trumpalaikių duomenų katalogas), iš naujo supakuoja ir nepavyksta, nebent santrauka yra identiška, tada įrašomas `artifact-identity.json` (head SHA, base SHA, no bundzq, arch, ABI, lockfile sukurti politiką — `scripts/release/artifact-identity.mjs`) ir patvirtina tarbalą atskirame darbe. Reklamuoti peržiūrą reiškia įdiegti tą tarbalą: niekada nekurkite iš šaltinio.

### Pjūvis (3.9.0, po GO)

1. GO įrašytas į [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` spausdina `RESULT: READY`.
3. Sukurkite `origin` šakas ranka naudodami komandas sausas paleidimas spausdina — scenarijus atsisako stumti į `origin`. Norėdami pakartotinai panaudoti peržiūrėtą kūrimo įsipareigojimą, pirmiausia paleiskite `--execute` repeticiją su 3.9.0 antgaliu; spausdina ir SHAs, ir tuos pačius įsipareigojimus galima nustumti:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Apsaugokite `stable/v3` ir `develop` (taisyklės + sujungimo eilė), kol pasirodys pirmasis PR.
5. Neveikiančios darbo eigos įsijungia pagal šakos egzistavimą: `forward-port.yml` (stumti į `stable/v3`), `validate-stable-pr.yml` (PRs į `stable/v3`) ir `nightly-v4-build.yml` (kuria `develop`). Prieš pradėdami naudoti, nustatykite `secrets.FORWARD_PORT_TOKEN` saugyklos paslaptį (taigi CI veikia per prievadą PRs); naktinis paskelbimas išjungiamas, kol savininkas nustato saugyklos kintamąjį `vars.NIGHTLY_PUBLISH` į `true` ir npm Patikima leidyba priima `nightly-v4-build.yml`. Kanalo skiriamoji geba yra `scripts/release/dist-tag.mjs`, tą patį `npm-publish.yml` naudoja.
6. Patikrinkite kanalus: `npm view omniroute dist-tags --json` rodo `latest` = 3.9.0 ir ne `next` / `nightly`, kol nebus paskelbta v4.
7. Atšaukimas, jei reikia: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` ir `npm dist-tag add omniroute@3.8.59 latest`.

---

## Grąžinimas į ankstesnę versiją

Jei leidime yra kritinė problema:

1. `gh release edit vX.Y.Z --prerelease` (pažymi kaip ne naujausią)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (tik jei naudotojai dar nepradėjo jo naudoti)
3. Arba: skubus pataisymas šakoje `release/vX.Y.0` → pataisos leidimas `vX.Y.(Z+1)`
4. Nedelsdami praneškite „GitHub Discussions“ ir „Discord“

## Griežtos taisyklės

- Niekada neįkelkite pakeitimų tiesiogiai į `main`
- Niekada nenaudokite `git push --force` šakai `main` ar `release/*` šakoms
- Niekada nepraleiskite „Husky“ kablių (`--no-verify`)
- Niekada neįtraukite paslapčių, prisijungimo duomenų ar `.env` failų
- Testų aprėptis turi išlikti ≥60/60/60/60 (teiginiai / eilutės / funkcijos / šakos)
- Keisdami produkcinį kodą kataloguose `src/`, `open-sse/`, `electron/` arba `bin/`, visada įtraukite arba atnaujinkite testus

## Automatinė sinchronizavimo patikra

Prieš atidarydami PR, vietoje paleiskite dokumentacijos sinchronizavimo apsaugą:

```bash
npm run check:docs-sync
```

CI taip pat vykdo šią patikrą faile `.github/workflows/ci.yml` (lint užduotyje).
