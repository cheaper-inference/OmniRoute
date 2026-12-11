# Self-Hosted Runner Box Operations (.113 pool) (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RUNNER_BOX.md) · 🇪🇹 [am](../../../am/docs/ops/RUNNER_BOX.md) · 🇸🇦 [ar](../../../ar/docs/ops/RUNNER_BOX.md) · 🇦🇿 [az](../../../az/docs/ops/RUNNER_BOX.md) · 🇧🇬 [bg](../../../bg/docs/ops/RUNNER_BOX.md) · 🇧🇩 [bn](../../../bn/docs/ops/RUNNER_BOX.md) · 🇧🇦 [bs](../../../bs/docs/ops/RUNNER_BOX.md) · 🇨🇿 [cs](../../../cs/docs/ops/RUNNER_BOX.md) · 🇩🇰 [da](../../../da/docs/ops/RUNNER_BOX.md) · 🇩🇪 [de](../../../de/docs/ops/RUNNER_BOX.md) · 🇬🇷 [el](../../../el/docs/ops/RUNNER_BOX.md) · 🇪🇸 [es](../../../es/docs/ops/RUNNER_BOX.md) · 🇪🇪 [et](../../../et/docs/ops/RUNNER_BOX.md) · 🇮🇷 [fa](../../../fa/docs/ops/RUNNER_BOX.md) · 🇫🇮 [fi](../../../fi/docs/ops/RUNNER_BOX.md) · 🇫🇷 [fr](../../../fr/docs/ops/RUNNER_BOX.md) · 🇮🇪 [ga](../../../ga/docs/ops/RUNNER_BOX.md) · 🇮🇳 [gu](../../../gu/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ha](../../../ha/docs/ops/RUNNER_BOX.md) · 🇮🇱 [he](../../../he/docs/ops/RUNNER_BOX.md) · 🇮🇳 [hi](../../../hi/docs/ops/RUNNER_BOX.md) · 🇭🇷 [hr](../../../hr/docs/ops/RUNNER_BOX.md) · 🇦🇲 [hy](../../../hy/docs/ops/RUNNER_BOX.md) · 🇮🇩 [id](../../../id/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ig](../../../ig/docs/ops/RUNNER_BOX.md) · 🇮🇹 [it](../../../it/docs/ops/RUNNER_BOX.md) · 🇯🇵 [ja](../../../ja/docs/ops/RUNNER_BOX.md) · 🇬🇪 [ka](../../../ka/docs/ops/RUNNER_BOX.md) · 🇰🇭 [km](../../../km/docs/ops/RUNNER_BOX.md) · 🇮🇳 [kn](../../../kn/docs/ops/RUNNER_BOX.md) · 🇰🇷 [ko](../../../ko/docs/ops/RUNNER_BOX.md) · 🇱🇹 [lt](../../../lt/docs/ops/RUNNER_BOX.md) · 🇱🇻 [lv](../../../lv/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ml](../../../ml/docs/ops/RUNNER_BOX.md) · 🇮🇳 [mr](../../../mr/docs/ops/RUNNER_BOX.md) · 🇲🇾 [ms](../../../ms/docs/ops/RUNNER_BOX.md) · 🇲🇹 [mt](../../../mt/docs/ops/RUNNER_BOX.md) · 🇲🇲 [my](../../../my/docs/ops/RUNNER_BOX.md) · 🇳🇵 [ne](../../../ne/docs/ops/RUNNER_BOX.md) · 🇳🇱 [nl](../../../nl/docs/ops/RUNNER_BOX.md) · 🇳🇴 [no](../../../no/docs/ops/RUNNER_BOX.md) · 🇮🇳 [or](../../../or/docs/ops/RUNNER_BOX.md) · 🇮🇳 [pa](../../../pa/docs/ops/RUNNER_BOX.md) · 🇵🇭 [phi](../../../phi/docs/ops/RUNNER_BOX.md) · 🇵🇱 [pl](../../../pl/docs/ops/RUNNER_BOX.md) · 🇵🇹 [pt](../../../pt/docs/ops/RUNNER_BOX.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RUNNER_BOX.md) · 🇷🇴 [ro](../../../ro/docs/ops/RUNNER_BOX.md) · 🇷🇺 [ru](../../../ru/docs/ops/RUNNER_BOX.md) · 🇱🇰 [si](../../../si/docs/ops/RUNNER_BOX.md) · 🇸🇰 [sk](../../../sk/docs/ops/RUNNER_BOX.md) · 🇸🇮 [sl](../../../sl/docs/ops/RUNNER_BOX.md) · 🇷🇸 [sr](../../../sr/docs/ops/RUNNER_BOX.md) · 🇸🇪 [sv](../../../sv/docs/ops/RUNNER_BOX.md) · 🇰🇪 [sw](../../../sw/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ta](../../../ta/docs/ops/RUNNER_BOX.md) · 🇮🇳 [te](../../../te/docs/ops/RUNNER_BOX.md) · 🇹🇭 [th](../../../th/docs/ops/RUNNER_BOX.md) · 🇹🇷 [tr](../../../tr/docs/ops/RUNNER_BOX.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RUNNER_BOX.md) · 🇵🇰 [ur](../../../ur/docs/ops/RUNNER_BOX.md) · 🇺🇿 [uz](../../../uz/docs/ops/RUNNER_BOX.md) · 🇻🇳 [vi](../../../vi/docs/ops/RUNNER_BOX.md) · 🇳🇬 [yo](../../../yo/docs/ops/RUNNER_BOX.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RUNNER_BOX.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RUNNER_BOX.md)

---

Az önálló medence a** .113** doboz (`tomni-proxmox-113`). 2026-10-18 óta minden OmniRoute futó rendelkezik** egy szerepet** , egy címkét és egy memory/CPU költségvetést, amelynek mérete megfelel a munkaterhelésének. A Turbopack slot azt kapja, amire a buildnek szüksége van; a többi rés a mért csúcsukra van méretezve. A doboz csak akkor lép túl, ha a Turbopack összeállítás egybeesik egy Release-Green webpack összeállítással és egy szöszmunkával; A gazdagépcsere (16 GB) elnyeli ezt, és mivel a pull-request Build-ek hosztolva futnak, a Turbopack slot az idő nagy részében tétlen:

| futó                 | címke          | szerep                                                                                                                                              | `MemoryHigh` / `MemoryMax` | `CPUQuota`     |
| -------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | -------------- |
| `omniroute-113-5`    | `omni-build`   | Turbopack buildek: `ci.yml` `Build` (csak push/dispatch ), Docker amd64, `npm-publish`, `nightly-v4-build`, `preview-artifact`, éjszakai a11y build | 56 GB / 60 GB (csere 0)    | 1600 %         |
| `omniroute-113-6`    | `omni-release` | Release-Green (`release-green` + `main-green`), webpack összeállítás                                                                                | 20 GB / 24 GB (csere 4 GB) | 800 %          |
| `omniroute-113-2`    | `omni-light`   | éjszakai lapok (Schemathesis, promptfoo, garak, k6)                                                                                                 | 12 GB / 16 GB (4 GB csere) | 600 %          |
| `omniroute-113`      | `omni-light`   | ugyanaz a medence, mint fent                                                                                                                        | 8 GB / 12 GB               | 400 %          |
| OmniHeuris, OmniMind | (a repóik)     | Csak Dependabot (csúcs 155 MB egyenként, 2026-10-18)                                                                                                | 4 GB / 6 GB                | 200% mindegyik |

2026-10-18-án mérve:

| forrás    | érték                               | mit jelent az ütemezés szempontjából                                                                                                                                                                                                                                                                                                                                   |
| --------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RAM / CPU | **78 GB / 32 mag**                  | egy Turbopack gyártási build 49 GB uncapped (`tests/unit/ci-build-bundler-webpack.test.ts`) csúcsot ért el; Következő 16.3.8-án a fordítási fázis önmagában ~ 40 GB (36 GB RSS `next-build` ban plusz 17 rakodómunkás 3 GB nél, mérve 2026-10-18); webpack build a ~ 14–16 GB. Egy Turbopack + egy webpack összeállítás illeszkedik egymáshoz; két Turbopack build nem |
| csere     | 16 GB                               | `omniroute-113-5` a swap off (`MemorySwapMax=0`) funkcióval fut , így az elszabadult buildet a kupaknál levágják a doboz cseréje helyett                                                                                                                                                                                                                               |
| `/tmp`    | **12 GB tmpfs = RAM**               | bármi, ami ott parkolt, emlék; a maradékot 3 óra múlva seperjük                                                                                                                                                                                                                                                                                                        |
| CPU       | 60 terhelés figyelhető meg 32 magon | a kvóták előtt egy Turbopack build (~ 1166 % CPU) és egy coverage program ugyanazon a dobozon kiéheztette a többi hallgató szívverését (`The self-hosted runner lost communication`, #16853)                                                                                                                                                                           |
| futók     | **7 hallgató** (2026-10-28)         | 5 OmniRoute + OmniHeuris + OmniMind; `omniroute-113-7` `omni-build` is hordozza; `omniroute-113-3/-4/-8` törölve a repóból (2026-10-28)                                                                                                                                                                                                                                |

A határértékek az egyes egységek `/etc/systemd/system/actions.runner.<…>.service.d/override.conf` -jában élnek (a korábbi értékek `override.conf.bak-20261018`-ként voltak megtartva), és élőben alkalmazták `systemctl set-property --runtime … MemoryHigh=… MemoryMax=… CPUQuota=…` — újraindítás nélkül, így egyetlen futó feladat sem érintett. A címkék a API (`gh api -X DELETE repos/<repo>/actions/runners/<id>/labels/<label>` / `gh api -X POST repos/<repo>/actions/runners/<id>/labels -f 'labels[]=<label>'`) futókon keresztül változnak, élőben is.

## A takarító telepítése (egyszeri alkalommal, a gépen)

```bash
scp scripts/ops/runner-janitor.sh root@192.168.0.113:/opt/omniroute-ops/runner-janitor.sh
ssh root@192.168.0.113 'chmod +x /opt/omniroute-ops/runner-janitor.sh; apt-get install -y lsof'
# cron (root): 30 percenként, naplózás a /var/log/runner-janitor.log fájlba
*/30 * * * * MAX_ACTIVE_RUNNERS=8 /opt/omniroute-ops/runner-janitor.sh >> /var/log/runner-janitor.log 2>&1
```

Az `lsof` kötelező: a takarító a megnyitott fájlok egyetlen pillanatfelvételével
ellenőrzi, hogy egy elérési út nincs használatban, mielőtt eltávolítaná; az eszköz
nélkül semmit sem távolít el, és ezt jelzi is (exit 1). Minden módosítást először
a `--dry-run` kapcsolóval próbálj ki — pontosan kiírja, mit tenne, és semmihez sem nyúl.

Minden futáskor a következőket végzi el: eltakarítja a saját maradványainkat
(`runner-*`, `omniroute-*`, `next-build*`, `e2e-build.tar.gz`) **3 óra után tmpfs-en**,
illetve 24 óra után a lemezen lévő `_work/_temp` könyvtárból; leállítja a 75 percnél
régebbi `next-build` folyamatokat (egyetlen feladat sem fut ennyi ideig — 2026-08-27-én
az egyik 70 percig futott azután, hogy a GitHub már elveszettnek nyilvánította a
feladatát); eltávolítja azoknak a futtatóknak a 48 óránál régebbi munkapéldányait,
amelyek egysége **le van állítva**; riaszt, ha a lemezhasználat ≥ 85%, a memória PSI
`full/avg60` értéke ≥ 10%, vagy a figyelők száma meghaladja a `MAX_ACTIVE_RUNNERS`
értékét (omniroute/egyéb bontásban). Exit 1 = beavatkozás szükséges; olvasd el a naplót.

A 75 perces szabály nem észleli azt a buildet, amelynek feladatáról a GitHub már
lemondott. Ha a `Runner.Listener` nem tudja megújítani a feladatát, a
`_diag/Runner_*.log` fájlban ez jelenik meg:
`POST request to …/renewjob timed out after 100 seconds`; az API az utolsó sikeres
megújítás után körülbelül tíz perccel `completed` (failure) állapotúnak jelenti a
feladatot, a `next-build` pedig hozzárendelt feladat nélkül tovább fut
(2026-10-18: a #17066 buildje 19:43-kor sikertelen lett, de a buildje öt perccel
később még mindig 40 GB-ot foglalt). Ellenőrizd a refet a legújabb
`_diag/Worker_*.log` fájlban, majd PID alapján csak a build folyamatfájának küldj
SIGTERM jelzést — a `next-build`, az `npm run build`, a `build-next-isolated.mjs`
és a `_work` workerfolyamatok számára. Soha ne nyúlj a `Runner.Listener`,
`RunnerService.js` vagy `Runner.Worker` folyamatokhoz: a worker megszakítottként
jelenti a feladatot, a listener pedig magától újra online állapotba kerül.

## Futtatóegységek: KillMode

A futtató alapértelmezett `KillMode=process` beállítása életben hagyja a
`Runner.Worker → npm → next-build` folyamatláncot az egység leállításakor vagy
újraindításakor — egy árva build hozzárendelt feladat nélkül tovább fogyasztja a
RAM-ot és a CPU-t. Minden OmniRoute-egységhez tartozik egy felülbíráló konfiguráció
(`/etc/systemd/system/actions.runner.diegosouzapw-OmniRoute.<name>.service.d/10-killmode.conf`)
`KillMode=mixed` beállítással: először SIGTERM jelzést küld a listenernek, majd a
`TimeoutStop` elérésekor SIGKILL jelzést küld a teljes cgroupnak. A beállítás az
egység következő újraindításakor lép életbe — egyszerre **csak egy futtatót indíts
újra, kizárólag akkor, amikor tétlen**, és a tétlenség ellenőrzését, valamint az
újraindítást ugyanabban a parancsban végezd el.

## Működési szabályok

- **Egyszerre egy Turbopack build — kényszeríti ki a címke.** Minden feladat, amely egy teljes Turbopack `next build` futtat, csak `[self-hosted, omni-build]` célozza meg**`omniroute-113-5`** ezt a címkét hordozza: `ci.yml` `Build`, `npm-publish.yml` `publish`, `nightly-v4-build`, `preview-artifact`, az éjszakai a11y build (#16853) és `docker-publish.yml`** amd64** ( BuildKit — ben lévő webcsomag Turbopack ott pánikolt, futtassa a 33253576569-et). A kar64 Docker láb a `ubuntu-24.04-arm` en marad. `docker-publish` amd64 megosztja a `heavy-build-main` párhuzamossági csoportot a `ci.yml` `Build` (`cancel-in-progress: false`). Docker A motornak `omniroute-113-5` n kell lennie. A második Turbopack foglalatba nem fér bele a 78 GB (2 × 33–37 GB plusz a doboz többi része); egy második slot csak webpack összeállításokhoz biztonságos.
- **Lekérhető Build futtatása házigazdaként (2026-10-18).** `ci.yml` `Build` csak `push` és `workflow_dispatch` esetén éri el `omni-build` ; minden `pull_request` (saját eredetű vagy fork) és `merge_group` Build `ubuntu-latest` fut webpackokkal. Minden saját eredetű PR a slothoz irányítva egy Turbopack Build 29–58 percig tartott, 18 Build 18 óráig állt sorban, és a kiadási vonal saját push Buildje 40 munkából egyszer kapta meg a slotot. Hostolt, ugyanaz a PR Build 8–12 percet vesz igénybe a PR többi feladata mellett. Turbopack, a `npm-publish` kötegelő, az alapértelmezett ág éjszakai a11y buildje (04:41 UTC), minden, a slotot elérő Build push vagy dispatch, és maga `npm-publish` gyakorlása a kiadási vonalon marad. `tests/unit/build/heavy-build-queue.test.ts` kitűzi a négytagú kaput.
- **Soha ne méretezze a Turbopack nyílást a mért szükséglet alá.** 2026-10-18-án 18:06-kor a nyílást 56G/60G ről 40G/44G -re csökkentették, hogy helyet csináljanak `omni-release` nek. A fordítási fázis a teljes futtatás során a `MemoryHigh` n volt (memória PSI `full` 30–43%), és a ccsoporton osztozó `Runner.Listener` nem tudta megújítani a munkáját. A tulajdonos 2026-10-17 56G/60G még aznap helyreállították. Ez alatt az érték alatt a build nem sikerül; összetörik, és az állás elveszik.
- **A Release-Green saját slottal rendelkezik (2026-10-18).** Addig mindkét Release-Green érvényesítés futott `omni-build`-n: minden lenyomásnál (~10/hour, 100 push-futásból 97 törölt munka közben, egy nap alatt) és napi három ~ 2 órás teljes söprés (a 05:29-es sweep 6 órát várt a saját előfizetéses —, és több alkalommal is meghaladta a saját előfizetést). PR Builds órákat várt. `release-green` és `main-green` most `omni-release` (csak `omniroute-113-6` ) célozza meg `OMNIROUTE_USE_TURBOPACK=0`-val, és a megkezdett futtatást már nem törli egy újabb push (a függőben lévő slot továbbra is összeomolja a vihart). `tests/unit/build/runner-capacity-routing.test.ts` rögzíti az útválasztást, a webpack kapcsolót és azt, hogy `omni-release` en semmi sem épül Turbopack-nel.
- **Könnyű medence: `omni-light`.** `omniroute-113` és `omniroute-113-2` olyan éjszakai lapokat futtat, amelyekhez csak háttérben használható `next build` (~ 5–6 GB; webpack) kell. `omniroute-113` volt `MemoryHigh=4G` 2026-10-18-ig. — a promptfoo build visszaszerezte az utat 54 percen keresztül; 8 GB eltávolítja a fojtást.
- **Szándékosan kevesebb hallgató.** Négy OmniRoute egységet letiltottunk 2026-08-29 — -n, minden további figyelő egy másik bérlő a fenti memória-költségvetéshez. A portás mennyezete 8 (`MAX_ACTIVE_RUNNERS=8` cron): minden `Runner.Listener` számol a dobozon, és OmniHeuris + OmniMind kettőt ad hozzá az öthöz.
- **Az egység és Vitest állások házigazdája marad.** `ci.yml` az egységszilánkjait és a Vitest feladatot csak akkor küldi el `[self-hosted, omni-ci]`, ha a `vars.USE_VPS_TEST_RUNNER` lerakatváltozó `true`, és akkor is csak az azonos tárolóhelyen futó `pull_request` esetén; a villák, `merge_group` és a lökések `ubuntu-latest` (`tests/unit/vps-runner-variable-scope.test.ts`) maradnak. A változó a `false`. 2026. 10. 28-án három 4 magos `omni-ci` figyelő 250–270 s-ot vett igénybe `npm ci` hez, és minden egységszilánk elérte a 30 perces munkakorlátot, míg ~ 634 s egy hosztolt szilánknál, a doboz 17–24-es terhelés mellett. A hallgatókat törölték. Ne kapcsolja vissza a változót egységszilánkra méretezett hallgatók nélkül.
- **Az egységlefedettséghez minden szilánkra szüksége van egy fizetési útvonalon.** Minden egységszilánk összevonja saját V8-as lefedettségét részlegessé, és a `Coverage` feladat összehajtja a 16 részt (`docs/architecture/QUALITY_GATES.md`, "Egységlefedettség: szilánkonként egyesítve"). A részleges nem hordoz transzformációs bizonyítékot, így `prepare-v8-coverage.mjs combine` elutasítja a különböző kijelentkezési gyökök (`partial-checkout-roots-differ`) alatt egyesített részeket. Ha a változó be van kapcsolva, az azonos tárolóhelyű lekérési kérés szilánkjai a saját `_work` útvonalaik alatt futnak, és minden ilyen lekérési kérelem `Coverage` ellenőrzése meghiúsul ezzel az elutasítással. A változó bekapcsolása előtt vagy módosítsa `ci.yml`, hogy az egységszilánkok hosztolt maradjanak (a változó a Vitest feladatot is mozgatja), vagy állítsa be a részlegeseket, hogy hordozzák a transzformációs bizonyítékot, amelyre `combine` szüksége van ahhoz, hogy az egyik elrendezést a másikra vetítse.
- **Soha ne tisztítsa `/tmp` vagy `_work` kézzel, amíg bármelyik futó elfoglalt.** Az ellenőrzés, majd törlés, a kettő közötti hézaggal, hogyan veszítette el az élő Build munka `_work` 2026. augusztus 27-én. A házmester egy lépésben elvégzi az ellenőrzést és az eltávolítást; hagyd.
- Egy futó munka közbeni leállítása törli a feladatot (élőben megfigyelve): `systemctl stop` csak akkor, ha a hallgatójának nincs `Runner.Worker` gyermeke —, és ezt egyetlen paranccsal hajtsa végre.
- A munkafolyamatok nem parkolhatnak le műtermékeket `/tmp` (ez RAM). Letöltés `$RUNNER_TEMP` -re (lemezre, futónként) — az 1.3 GB `next-build` műtermék 27–32 perc alatt landolt a tmpfs-ben, és 2 perc alatt feltöltődött a lemezről.
- A `.15` VPS csak homologizációra vonatkozik. — soha nem futtat CI futókat.

## Hosted lane (GitHub által hosztolt futók)

Az adattár a `cheaper-inference` szervezethez tartozik, a** Csapat** terv:** 60 párhuzamosan tárolt állás** , amelyet a szervezet minden tárolója megoszt, minden PR ellenőrzés, minden push-triggerelt munkafolyamat és CodeQL alapértelmezett beállítása. Az alábbi számadatokat a** Pro** terv (40 egyidejű hostolt állás). 2026-10-18-án mérve egy összevonási kampány során (~ 10 merges/hour a `release/v3.8.52`):** 2500 munkafolyamat fut 24 óra alatt** , 44 lökés az ágra 6 óra alatt,** 106 tárolt állás van sorban** míg PR csekkek órákat vártak, PRs pedig nélkülük egyesítették. Kilenc munkafolyamat indult el minden, az ágra történő nyomáskor:

| per push `release/v*`-ra                     | fogadott állások | végeredmény a vihar alatt                                            | 2026-10-18 óta                                                                |
| -------------------------------------------- | ---------------: | -------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `ci.yml` (teljes mátrix)                     |            30-ig | törölve a következő lökéssel, 24/24 egy nap alatt                    | nem indult `release/**` push-okon (PR run + Release-Green)                    |
| `quality.yml`                                |               ~6 | törölve, 23/23                                                       | nem indult `release/**` lökéseken                                             |
| `Release-Green` `--quick`                    |                0 | `omni-build`-n futott, 100-ból 97 törölt                             | `omni-release` slot, soha nem törölték, függőben lévő futás összeomlik        |
| `Lock released branch`, `OpenSSF Scorecard`  |                2 | lökésenként egy sorban állás                                         | egy futás refinként (`tests/unit/build/hosted-lane-concurrency.test.ts`)      |
| `Release acceptance` (árnyékjelentés)        |                1 | egy `npm ci` hostolt lenyomásonként, soha nem törölték               | változatlan — jelölt a `paths:` szűrőhöz                                      |
| `Publish to Docker Hub` → `Deploy to VPS`    |                2 | push-onként törölve; Az amd64 leg `omni-build`-n versenyez           | változatlan — tulajdonos telepítési csatornája                                |
| CodeQL alapértelmezett beállítás (`dynamic`) |                4 | `javascript-typescript`, `actions`, `c-cpp`, `python` lenyomásonként | változatlan — Beállítások → Kódbiztonság; `c-cpp`/`python` nem vizsgál semmit |

`main` `tests/unit/build/push-storm-diet.test.ts` rögzíti a `ci.yml` és `quality.yml` -only nyomógombját. Mellékhatás: A Codecov már nem kap alapfeltöltést kiadásonként (a lépés tájékoztató jellegű és `continue-on-error`); az in-repo fedezeti kapura és PR megjegyzésre nincs hatással.

**A több saját hosztolt kapacitás nem javítja ki a hosztolt sort.** A devbox (`devbox-vm-06-dev002`, 24 vCPU / 54 GB) fogadhat egy futót, de az ügynök munkamenetek már 20–26 között tartják a terhelést, az ügynöktárolóban nincs Docker démon, és a telített sáv a hosztolt. A `.113` dobozban 71 GB volt szabad és 5-8 terhelés ugyanabban a pillanatban; a megszorítása a fenti hallgatónkénti memóriaköltségvetés (a plafon 6 hallgató), nem pedig CPU. A fennmaradó kapcsolók folyamatok: a kampány PRs átadása a Mergify sorban (`label=queue`, a kötegek egy `merge_group` CI futást osztanak meg PR egy futás helyett plusz egy lenyomásonként), vágja le a CodeQL alapértelmezett beállítási nyelveit, és szűrje le `release-acceptance.yml` az olvasott fájlok alapján.

> **2026-11-19: Az összevonási sor megszűnt** (tulajdonos döntése). `.mergify.yml` már nem definiál sort, és visszautasítja az összevonási parancsokat, amelyek összevonják vagy átírják a lekérést. PRs kiadásokat kézzel egyesítik a „Zöld kapuk megkövetelése az aktív kiadáson” (`Gate / CI` + `Gate / Quality`) lerakatszabályzat szerint, amíg az omni-queue élő módban nem fut, majd az omni-queue-n keresztül ( [OMNI_QUEUE.md](./OMNI_QUEUE.md) ). A fenti Mergify kar már nem létezik.
