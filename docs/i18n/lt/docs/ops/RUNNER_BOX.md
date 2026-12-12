# Self-Hosted Runner Box Operations (.113 pool) (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RUNNER_BOX.md) · 🇪🇹 [am](../../../am/docs/ops/RUNNER_BOX.md) · 🇸🇦 [ar](../../../ar/docs/ops/RUNNER_BOX.md) · 🇦🇿 [az](../../../az/docs/ops/RUNNER_BOX.md) · 🇧🇬 [bg](../../../bg/docs/ops/RUNNER_BOX.md) · 🇧🇩 [bn](../../../bn/docs/ops/RUNNER_BOX.md) · 🇧🇦 [bs](../../../bs/docs/ops/RUNNER_BOX.md) · 🇨🇿 [cs](../../../cs/docs/ops/RUNNER_BOX.md) · 🇩🇰 [da](../../../da/docs/ops/RUNNER_BOX.md) · 🇩🇪 [de](../../../de/docs/ops/RUNNER_BOX.md) · 🇬🇷 [el](../../../el/docs/ops/RUNNER_BOX.md) · 🇪🇸 [es](../../../es/docs/ops/RUNNER_BOX.md) · 🇪🇪 [et](../../../et/docs/ops/RUNNER_BOX.md) · 🇮🇷 [fa](../../../fa/docs/ops/RUNNER_BOX.md) · 🇫🇮 [fi](../../../fi/docs/ops/RUNNER_BOX.md) · 🇫🇷 [fr](../../../fr/docs/ops/RUNNER_BOX.md) · 🇮🇪 [ga](../../../ga/docs/ops/RUNNER_BOX.md) · 🇮🇳 [gu](../../../gu/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ha](../../../ha/docs/ops/RUNNER_BOX.md) · 🇮🇱 [he](../../../he/docs/ops/RUNNER_BOX.md) · 🇮🇳 [hi](../../../hi/docs/ops/RUNNER_BOX.md) · 🇭🇷 [hr](../../../hr/docs/ops/RUNNER_BOX.md) · 🇭🇺 [hu](../../../hu/docs/ops/RUNNER_BOX.md) · 🇦🇲 [hy](../../../hy/docs/ops/RUNNER_BOX.md) · 🇮🇩 [id](../../../id/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ig](../../../ig/docs/ops/RUNNER_BOX.md) · 🇮🇹 [it](../../../it/docs/ops/RUNNER_BOX.md) · 🇯🇵 [ja](../../../ja/docs/ops/RUNNER_BOX.md) · 🇬🇪 [ka](../../../ka/docs/ops/RUNNER_BOX.md) · 🇰🇭 [km](../../../km/docs/ops/RUNNER_BOX.md) · 🇮🇳 [kn](../../../kn/docs/ops/RUNNER_BOX.md) · 🇰🇷 [ko](../../../ko/docs/ops/RUNNER_BOX.md) · 🇱🇻 [lv](../../../lv/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ml](../../../ml/docs/ops/RUNNER_BOX.md) · 🇮🇳 [mr](../../../mr/docs/ops/RUNNER_BOX.md) · 🇲🇾 [ms](../../../ms/docs/ops/RUNNER_BOX.md) · 🇲🇹 [mt](../../../mt/docs/ops/RUNNER_BOX.md) · 🇲🇲 [my](../../../my/docs/ops/RUNNER_BOX.md) · 🇳🇵 [ne](../../../ne/docs/ops/RUNNER_BOX.md) · 🇳🇱 [nl](../../../nl/docs/ops/RUNNER_BOX.md) · 🇳🇴 [no](../../../no/docs/ops/RUNNER_BOX.md) · 🇮🇳 [or](../../../or/docs/ops/RUNNER_BOX.md) · 🇮🇳 [pa](../../../pa/docs/ops/RUNNER_BOX.md) · 🇵🇭 [phi](../../../phi/docs/ops/RUNNER_BOX.md) · 🇵🇱 [pl](../../../pl/docs/ops/RUNNER_BOX.md) · 🇵🇹 [pt](../../../pt/docs/ops/RUNNER_BOX.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RUNNER_BOX.md) · 🇷🇴 [ro](../../../ro/docs/ops/RUNNER_BOX.md) · 🇷🇺 [ru](../../../ru/docs/ops/RUNNER_BOX.md) · 🇱🇰 [si](../../../si/docs/ops/RUNNER_BOX.md) · 🇸🇰 [sk](../../../sk/docs/ops/RUNNER_BOX.md) · 🇸🇮 [sl](../../../sl/docs/ops/RUNNER_BOX.md) · 🇷🇸 [sr](../../../sr/docs/ops/RUNNER_BOX.md) · 🇸🇪 [sv](../../../sv/docs/ops/RUNNER_BOX.md) · 🇰🇪 [sw](../../../sw/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ta](../../../ta/docs/ops/RUNNER_BOX.md) · 🇮🇳 [te](../../../te/docs/ops/RUNNER_BOX.md) · 🇹🇭 [th](../../../th/docs/ops/RUNNER_BOX.md) · 🇹🇷 [tr](../../../tr/docs/ops/RUNNER_BOX.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RUNNER_BOX.md) · 🇵🇰 [ur](../../../ur/docs/ops/RUNNER_BOX.md) · 🇺🇿 [uz](../../../uz/docs/ops/RUNNER_BOX.md) · 🇻🇳 [vi](../../../vi/docs/ops/RUNNER_BOX.md) · 🇳🇬 [yo](../../../yo/docs/ops/RUNNER_BOX.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RUNNER_BOX.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RUNNER_BOX.md)

---

Savarankiškai įrengtas baseinas veikia** .113** dėžutė (`tomni-proxmox-113`). Nuo 2026-10-18 kiekvienas OmniRoute bėgikas turi** vienas vaidmuo** , viena etiketė ir memory/CPU biudžetas, kurio dydis atitinka jo darbo krūvį. Turbopack lizdas gauna tai, ko reikia kūrimui; kitų lizdų dydis atitinka išmatuotas smailes. Dėžutė įveikiama tik tada, kai Turbopack kūrimas sutampa su „Release-Green“ žiniatinklio paketo kūrimu ir pūkelių darbu; Prieglobos keitimas (16 GB) sugeria tai, o kadangi ištraukimo užklausos versijos veikia priegloboje, Turbopack lizdas didžiąją laiko dalį neveikia:

| bėgikas              | etiketė                  | vaidmenį                                                                                                                                              | `MemoryHigh` / `MemoryMax`    | `CPUQuota`  |
| -------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ----------- |
| `omniroute-113-5`    | `omni-build`             | Turbopack versijos: `ci.yml` `Build` (tik push/dispatch ), Docker amd64, `npm-publish`, `nightly-v4-build`, `preview-artifact`, naktinis a11y kūrimas | 56 GB / 60 GB (pakeisti 0)    | 1600 %      |
| `omniroute-113-6`    | `omni-release`           | Release-Green (`release-green` + `main-green`), internetinio paketo kūrimas                                                                           | 20 GB / 24 GB (keiskite 4 GB) | 800 %       |
| `omniroute-113-2`    | `omni-light`             | naktiniai drabužiai (schemathesis, promptfoo, garak, k6)                                                                                              | 12 GB / 16 GB (keiskite 4 GB) | 600 %       |
| `omniroute-113`      | `omni-light`             | tas pats baseinas kaip ir aukščiau                                                                                                                    | 8 GB / 12 GB                  | 400 %       |
| OmniHeuris, OmniMind | (jų atpirkimo sandoriai) | Tik „Dependabot“ (piktas po 155 MB, 2026-10-18)                                                                                                       | 4 GB / 6 GB                   | po 200 proc |

Išmatuota 2026-10-18:

| išteklių   | vertė                           | ką tai reiškia planuojant                                                                                                                                                                                                                                                                                                                                                                          |
| ---------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RAM / CPU  | **78 GB / 32 branduoliai**      | Turbopack gamybos versija pasiekė aukščiausią tašką – 49 GB neapribota (`tests/unit/ci-build-bundler-webpack.test.ts`); Kitą 16.3.8 d. vien kompiliavimo fazėje yra ~ 40 GB (36 GB RSS `next-build` plius 17 krautuvų darbuotojų prie 3 GB, išmatuota 2026-10-18); žiniatinklio paketas, sukurtas ~ 14–16 GB. Vienas Turbopack + vienas žiniatinklio paketas dera kartu; du Turbopack statiniai ne |
| apsikeisti | 16 GB                           | `omniroute-113-5` veikia su swap off (`MemorySwapMax=0`) , todėl pabėgusi konstrukcija nupjaunama ties dangteliu , o ne keičiama dėžė                                                                                                                                                                                                                                                              |
| `/tmp`     | **12 GB tmpfs = RAM**           | viskas, kas ten stovi, yra atmintis; likučiai iššluojami po 3 val                                                                                                                                                                                                                                                                                                                                  |
| CPU        | pastebėta 60 apkrova 32 šerdims | prieš kvotas vienas Turbopack pastatymas (~ 1166 % CPU) ir aprėpties rinkinys toje pačioje dėžutėje išalino kitų klausytojų širdies plakimus (`The self-hosted runner lost communication`, #16853)                                                                                                                                                                                                 |
| bėgikai    | **7 klausytojai** (2026-10-28)  | 5 OmniRoute + OmniHeuris + OmniMind; `omniroute-113-7` taip pat neša `omni-build`; `omniroute-113-3/-4/-8` buvo ištrinti iš atpirkimo (2026-10-28)                                                                                                                                                                                                                                                 |

Ribos yra kiekvieno įrenginio `/etc/systemd/system/actions.runner.<…>.service.d/override.conf` (ankstesnės vertės laikomos `override.conf.bak-20261018`) ir buvo taikomos tiesiogiai, kai `systemctl set-property --runtime … MemoryHigh=… MemoryMax=… CPUQuota=…` — nebuvo paleista iš naujo, todėl nebuvo paliesta jokia vykdoma užduotis. Etiketės keičiamos per bėgikus API (`gh api -X DELETE repos/<repo>/actions/runners/<id>/labels/<label>` / `gh api -X POST repos/<repo>/actions/runners/<id>/labels -f 'labels[]=<label>'`), taip pat tiesiogiai.

## Įdiekite valymo priemonę (vieną kartą serveryje)

```bash
scp scripts/ops/runner-janitor.sh root@192.168.0.113:/opt/omniroute-ops/runner-janitor.sh
ssh root@192.168.0.113 'chmod +x /opt/omniroute-ops/runner-janitor.sh; apt-get install -y lsof'
# cron (root): kas 30 min., žurnalą rašyti į /var/log/runner-janitor.log
*/30 * * * * MAX_ACTIVE_RUNNERS=8 /opt/omniroute-ops/runner-janitor.sh >> /var/log/runner-janitor.log 2>&1
```

`lsof` yra būtinas: prieš pašalindama kelią valymo priemonė patvirtina, kad jis
nenaudojamas, padarydama vieną atidarytų failų momentinę kopiją, o be šio įrankio
ji nieko nepašalina ir apie tai praneša (exit 1). Bet kokį pakeitimą pirmiausia
išbandykite su `--dry-run` — bus tiksliai parodyta, kas būtų atlikta, nieko
nekeičiant.

Kas atliekama kiekvieno paleidimo metu: išvalomi mūsų pačių likučiai (`runner-*`,
`omniroute-*`, `next-build*`, `e2e-build.tar.gz`), senesni nei **3 val. tmpfs
sistemoje** ir 24 val. disko kataloge `_work/_temp`; nutraukiamas senesnis nei
75 min. `next-build` procesas (jokia užduotis netrunka taip ilgai — 2026-08-27
viena jų veikė 70 min. po to, kai GitHub paskelbė užduotį prarasta); pašalinamos
48 val. senumo vykdyklių, kurių vienetas yra **sustabdytas**, darbinės kopijos;
įspėjama, kai disko naudojimas ≥ 85 %, atminties PSI `full/avg60` ≥ 10 % arba
klausytojų yra daugiau nei `MAX_ACTIVE_RUNNERS` (atskirai nurodant omniroute ir
kitus). Exit 1 = reikia dėmesio; skaitykite žurnalą.

75 minučių taisyklė neaptinka komponavimo proceso, kurio užduoties GitHub jau
atsisakė. Kai `Runner.Listener` negali atnaujinti savo užduoties,
`_diag/Runner_*.log` rodo `POST request to …/renewjob timed out after 100 seconds`,
API maždaug po dešimties minučių nuo paskutinio sėkmingo atnaujinimo praneša, kad
užduotis yra `completed` (nesėkminga), o `next-build` toliau veikia be susietos
užduoties (2026-10-18: #17066 komponavimo užduotis buvo pažymėta kaip nesėkminga
19:43, o jos komponavimo procesas po penkių minučių vis dar naudojo 40 GB).
Patvirtinkite ref naujausiame `_diag/Worker_*.log`, tada pagal PID išsiųskite
SIGTERM tik komponavimo procesų medžiui — `next-build`, `npm run build`,
`build-next-isolated.mjs` ir `_work` darbininkams. Niekada nelieskite
`Runner.Listener`, `RunnerService.js` ar `Runner.Worker`: darbininkas praneša, kad
užduotis atšaukta, o klausytojas pats vėl prisijungia.

## Vykdyklių vienetai: KillMode

Numatytasis vykdyklės `KillMode=process` palieka
`Runner.Worker → npm → next-build` veikti, kai vienetas sustabdomas arba
paleidžiamas iš naujo — našlaičiu likęs komponavimo procesas toliau naudoja RAM ir
CPU, nors su juo nesusieta jokia užduotis. Kiekvienas OmniRoute vienetas turi
papildomą konfigūraciją
(`/etc/systemd/system/actions.runner.diegosouzapw-OmniRoute.<name>.service.d/10-killmode.conf`)
su `KillMode=mixed`: pirmiausia klausytojui siunčiamas SIGTERM, o pasiekus
`TimeoutStop` visai cgroup siunčiamas SIGKILL. Ji įsigalioja kitą kartą paleidus
vienetą iš naujo — iš naujo paleiskite **po vieną vykdyklę, tik kai ji
nenaudojama**, o nenaudojimo patikrą ir paleidimą iš naujo atlikite ta pačia
komanda.

## Veiklos taisyklės

- **Po vieną Turbopack kūrimą — užtikrina etiketė.** Kiekvienas darbas, kuriame vykdomas visas Turbopack `next build`, taikomas tik `[self-hosted, omni-build]`**`omniroute-113-5`** turi tą etiketę: `ci.yml` `Build`, `npm-publish.yml` `publish`, `nightly-v4-build`, `preview-artifact`, naktinis a11y build (#16853) ir `docker-publish.yml`** amd64** (žiniatinklio paketas viduje BuildKit — Turbopack ten panikavo, paleiskite 33253576569). Ranka64 Docker koja lieka ant `ubuntu-24.04-arm`. `docker-publish` amd64 dalijasi `heavy-build-main` lygiagrečių grupe su `ci.yml` `Build` (`cancel-in-progress: false`). Docker Variklis turi būti įjungtas `omniroute-113-5`. Antras Turbopack lizdas netelpa 78 GB (2 × 33–37 GB plius likusi dėžutė); antrasis lizdas yra saugus tik kuriant žiniatinklio paketus.
- **„Ištraukimo užklausos“ versijų vykdymas priglobtas (2026-10-18).** `ci.yml` `Build` pasiekia `omni-build` tik `push` ir `workflow_dispatch`; kiekvienas `pull_request` (savo kilmės arba šakutė) ir `merge_group` Build veikia `ubuntu-latest` su žiniatinklio paketu. Kai kiekvienas savo kilmės PR buvo nukreiptas į lizdą, Turbopack Build jį išlaikė 29–58 min., 18 versijų eilėje stovėjo iki 18 val., o pačios išleidimo linijos „push Build“ gavo lizdą kartą per 40 darbų. Priglobtas tas pats PR Build“ užtrunka 8–12 min. šalia kitų PR“ užduočių. Turbopack, siųstuvas `npm-publish`, lieka naudojamas išleidimo linijoje, kai kasnaktinė numatytosios šakos a11y versija (04:41 UTC), kiekvieną kartą paspaudžiant ar išsiuntant „Build“, pasiekiantį lizdą, ir pačiam `npm-publish`. `tests/unit/build/heavy-build-queue.test.ts` prismeigia keturių išlygų vartus.
- **Niekada nenustatykite Turbopack lizdo dydžio, mažesnio už išmatuotą poreikį.** 2026-10-18 18:06 lizdas buvo sumažintas iš 56G/60G į 40G/44G, kad būtų vietos `omni-release`. Kompiliavimo fazė visą savo eigą buvo ties `MemoryHigh` (atmintis PSI `full` 30–43 %), o `Runner.Listener`, kuri dalijasi cgrupe, negalėjo atnaujinti savo darbo. Tą pačią dieną atstatytas savininko 2026-10-17 56G/60G. Žemiau šios vertės kūrimas nenutrūksta; tai daužosi, ir darbas prarandamas.
- **„Release-Green“ turi savo lizdą (2026-10-18).** Iki tol abu Release-Green patvirtinimai buvo vykdomi naudojant `omni-build`: kiekvieną kartą paspaudus (~10/hour, 97 iš 100 stūmimų buvo atšaukti įpusėjus darbui per vieną dieną) ir trys ~ 2 h pilni šlavimai per dieną (05:29 valymas laukė 6 valandas — vieną prenumeruojamą lizdą ir kelis kartus viršijo savo prenumeratos lizdą). PR Builds laukė valandų valandas. `release-green` ir `main-green` dabar nukreipia į `omni-release` (tik `omniroute-113-6` ) su `OMNIROUTE_USE_TURBOPACK=0`, o pradėtas paleidimas nebeatšaukiamas naujesniu paspaudimu (laukiama vieta vis tiek sugriauna audrą). `tests/unit/build/runner-capacity-routing.test.ts` prisega maršrutą, žiniatinklio paketo jungiklį ir nieko `omni-release` nekuria naudojant Turbopack.
- **Lengvas baseinas: `omni-light`.** `omniroute-113` ir `omniroute-113-2` paleidžia naktinius laikraščius, kuriems reikia tik backend `next build` (~ 5–6 GB; webpack). `omniroute-113` turėjo `MemoryHigh=4G` iki 2026-10-18 — „promptfoo build“ atgavo savo kelią per 54 minutes; 8 GB pašalina droselį.
- **Tyčia mažiau klausytojų.** Keturi OmniRoute vienetai buvo išjungti 2026-08-29 — kiekvienas papildomas klausytojas yra kitas pirmiau nurodyto atminties biudžeto nuomininkas. Prižiūrėtojo lubos yra 8 (`MAX_ACTIVE_RUNNERS=8` kronomis): ji skaičiuoja kiekvieną `Runner.Listener` ant dėžutės, o OmniHeuris + OmniMind prideda du prie mūsų penkių.
- **Skyriaus ir Vitest darbo vietos lieka priglobtos.** `ci.yml` siunčia savo vieneto skeveldras ir Vitest užduotį į `[self-hosted, omni-ci]` tik tada, kai saugyklos kintamasis `vars.USE_VPS_TEST_RUNNER` yra `true`, o tada tik tos pačios saugyklos `pull_request` veikia; šakės, `merge_group` ir stūmimai lieka ant `ubuntu-latest` (`tests/unit/vps-runner-variable-scope.test.ts`). Kintamasis yra `false`. 2026-10-28 trys 4 branduolių `omni-ci` klausytojai užtruko 250–270 s `npm ci` ir kiekviena vieneto skeveldra pasiekė 30 minučių darbo ribą, o ~ 634 s priglobtam fragmentui, kai dėžutė buvo įkelta 17–24. Klausytojai buvo ištrinti. Neįjunkite kintamojo atgal be klausytojų, pritaikytų vieneto skeveldrai.
- **Vieneto aprėpčiai reikia kiekvienos šukės viename atsiskaitymo kelyje.** Kiekviena vieneto skeveldra sujungia savo V8 aprėptį į dalį, o `Coverage` užduotis sulanksto 16 dalių (`docs/architecture/QUALITY_GATES.md`, „Vieno aprėptis: sujungta per skeveldrą“). Dalyje nėra transformacijos įrodymų, todėl `prepare-v8-coverage.mjs combine` atsisako dalinių dalių, sujungtų pagal skirtingas atsiskaitymo šaknis (`partial-checkout-roots-differ`). Įjungus kintamąjį, tos pačios saugyklos ištraukimo užklausos skeveldros paleidžiamos savarankiškai priglobtuose lizduose pagal savo `_work` kelius, o kiekvienos tokios ištraukimo užklausos `Coverage` patikra nepavyksta atmetus. Prieš įjungdami kintamąjį, arba pakeiskite `ci.yml`, kad vieneto skeveldros liktų priglobtos (kintamasis taip pat perkelia Vitest užduotį), arba nustatykite, kad dalinės dalys pateiktų transformacijos įrodymus, `combine` reikia projektuoti vieną išdėstymą į kitą.
- **Niekada nevalykite `/tmp` ar `_work` rankomis, kai bėgikas yra užsiėmęs.** „Patikrinti, tada ištrinkite“ su atotrūkiu tarp šių dviejų dalykų rodo, kaip 2026-08-27 gyvas „Build“ darbas prarado `_work`. Prižiūrėtojas atlieka patikrinimą ir pašalinimą vienu žingsniu; tegul.
- Sustabdžius bėgiką darbo viduryje, darbas atšaukiamas (stebimas gyvai): `systemctl stop` tik tada, kai jo klausytojas neturi `Runner.Worker` vaiko — ir atlieka tai viena komanda.
- Darbo eigos neturi saugoti artefaktų `/tmp` (tai yra RAM). Atsisiuntimas į `$RUNNER_TEMP` (diske, vienam bėgikui) — 1,3 GB `next-build` artefaktas nusileido tmpfs faile per 27–32 minutes, o įkėlimas iš disko – per 2 minutes.
- `.15` VPS yra tik homologacija. — niekada nepaleidžia CI bėgikų.

## Priglobta juosta („GitHub“ priglobti bėgikai)

Saugykla priklauso `cheaper-inference` organizacijai** Komanda** planas:** 60 vienu metu priglobtų darbų** , kuria naudojasi kiekviena organizacijos saugykla, kiekvienas PR patikrinimas, kiekviena iš karto suaktyvinta darbo eiga ir numatytoji CodeQL sąranka. Žemiau pateikti skaičiai buvo išmatuoti** Pro** planą (40 vienu metu teikiamų prieglobos darbų). Išmatuota 2026-10-18 per sujungimo kampaniją (~ 10 merges/hour on `release/v3.8.52`):** Per 24 valandas sukurta 2500 darbo eigos** , 44 pastūmimai prie šakos per 6 val.** Eilėje stovėjo 106 priglobti darbai** PR čekiai laukė valandų valandas, o PRs buvo sujungti be jų. Devynios darbo eigos suaktyvinamos kiekvieną kartą paspaudus šaką:

| per stūmimą į `release/v*`                  | priimamų darbų | rezultatas po audros                                                | nuo 2026-10-18                                                                 |
| ------------------------------------------- | -------------: | ------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `ci.yml` (visa matrica)                     |         iki 30 | atšaukta kitą kartą, 24 iš 24 per dieną                             | nepaleistas naudojant `release/**` stūmimus (PR run + Release-Green)           |
| `quality.yml`                               |             ~6 | atšauktas, 23 iš 23                                                 | nepradėjo `release/**` stūmimų                                                 |
| `Release-Green` `--quick`                   |              0 | važiavo `omni-build`, atšaukė 97 iš 100                             | `omni-release` lizdas, niekada neatšauktas, laukiantis paleidimas žlunga       |
| `Lock released branch`, `OpenSSF Scorecard` |              2 | vienas bėgimas eilėje per stūmimą                                   | vienas bėgimas už nuorodą (`tests/unit/build/hosted-lane-concurrency.test.ts`) |
| `Release acceptance` (šešėlinė ataskaita)   |              1 | vienas priglobtas `npm ci` per paspaudimą, niekada nebuvo atšauktas | nepakitęs — kandidatas į `paths:` filtrą                                       |
| `Publish to Docker Hub` → `Deploy to VPS`   |              2 | atšauktas per stūmimą; amd64 koja varžosi su `omni-build`           | nepakitęs — savininko diegimo kanalas                                          |
| CodeQL numatytoji sąranka (`dynamic`)       |              4 | `javascript-typescript`, `actions`, `c-cpp`, `python` per stūmimą   | nepakeistas — Nustatymai → Kodo apsauga; `c-cpp`/`python` čia nieko nenuskaito |

`tests/unit/build/push-storm-diet.test.ts` prisega `main` -only stūmimo gaiduką `ci.yml` ir `quality.yml`. Šalutinis poveikis: „Codecov“ nebegauna bazinio įkėlimo per vieną leidimą (veiksmas yra informacinis ir `continue-on-error`); atpirkimo aprėpties vartai ir PR komentaras neturi įtakos.

**Didesnis savarankiško prieglobos pajėgumas nepataiso prieglobos eilės.** Devbox (`devbox-vm-06-dev002`, 24 vCPU / 54 GB) gali talpinti bėgiką, tačiau agento seansai jau palaiko 20–26 apkrovą, agento konteineris neturi Docker demono, o prisotinta juosta yra priglobta. `.113` dėžėje tuo pačiu momentu buvo 71 GB laisva ir 5–8 apkrova; jo apribojimas yra aukščiau nurodytas vienam klausytojui skirtas atminties biudžetas (6 klausytojų lubos), o ne CPU. Likę svertai yra proceso svertai: nukreipkite kampaniją PRs per sujungimo eilę (`label=queue`, paketai dalijasi vienu `merge_group` CI paleidimu, o ne po vieną paleidimą per PR plius vienas per paspaudimą), apkarpykite CodeQL numatytosios sąrankos kalbas ir filtruokite `release-acceptance.yml` pagal skaitomus failus.

> **2026-11-19: sujungimo eilė panaikinta** (savininko sprendimas). `.mergify.yml` nebeapibrėžia eilės ir atmeta sujungimo komandas, kurios sujungia arba perrašo ištraukimo užklausą. Leidimas PRs yra sujungiamas rankomis pagal saugyklos taisyklių rinkinį „Reikalauti žaliųjų vartų aktyviam leidimui“ (`Gate / CI` + `Gate / Quality`), kol visa eilė paleidžiama tiesioginiu režimu, o po to per visą eilę ( [OMNI_QUEUE.md](./OMNI_QUEUE.md) ). Aukščiau esančios sujungimo svirties nebėra.
