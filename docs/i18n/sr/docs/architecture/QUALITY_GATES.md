# Quality Gates Reference (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Овај документ је меродавна референца за све CI капије квалитета у OmniRoute-у.
Он описује сваку капију, шта она проверава, у оквиру ког CI посла се извршава, да ли користи
референтну основу са механизмом напретка или политику пролаза/пада и да ли блокира израду или је саветодавна.

За кратак резиме и политику листе дозвољених ставки погледајте одељак „Капије квалитета и механизми напретка“
у `AGENTS.md`. За критичку процену, класификацију зрелости и план репликације
истог система који не зависи од конкретних алата, погледајте
[Приручник за капије квалитета](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Инвентар капија и профили извршавања

### Пријем кандидата

CI и Quality Gates токови рада сваки емитују стабилну пресуду: `Gate / CI` и
`Gate / Quality`. Њихова верзионисана политика пријема набраја сваки upstream посао као обавезан или саветодаван. Примењив обавезан посао мора да успе: недостајући,
отказани, прескочени, нерешени и непознати резултати не могу да успоставе PASS. Важећа класификација само за документацију или само за каталог може да учини code lane непримењивим;
PR без кода тада уместо тога мора да испуни посао `test-doc-pinned` (услов `pr-without-code`);
draft PR није прихваћен кандидат. Ознака `hotfix` не ослобађа од достављања доказа.

Оба тока рада обухватају PR-ове ка main/release гранама, push-еве на
`main`, ручно покретање и merge-group догађаје. Push, dispatch и merge-group покрећу пуни избор. Push-еви на
`release/**` их не покрећу (2026-10-18): свака измена је већ покренула матрицу на свом PR-у,
а спојена комбинација је посао Release-Green-а (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Fork-ови и merge групе користе hosted runner-е за послове који би иначе изабрали self-hosted
runner-е; пре пуштања мора да се провери довољан капацитет hosted runner-а.

Обичан PR покреће брзи избор. `full-code` lane-ови политике пријема
(package artifact, Electron smoke, Bun SQLite, ecosystem и protocol clients) покрећу се само на Mergify queue draft-у или при пуном покретању:
`gh workflow run ci.yml --ref <branch>`. Интеграциони скуп (`test-integration`, два
shard-а) напустио је те lane-ове 2026-11-28 и покреће се на сваком code PR-у који је спреман: док се покретао само у omni-queue batch-у, PR који је покварио интеграциони тест био је зелен самостално, а црвен у batch-у.

Browser E2E (`test-e2e`, девет shard-ова, услов `e2e-surface`) напустио их је 2026-11-29 из
истог разлога: #21442 је променио modal контролнe табле, прескочио E2E у сопственом CI-ју и пао на спецификацији у omni-queue batch-у. Пуно покретање га и даље покреће за сваки diff са кодом који није само за тестове.
Спреман PR га покреће, а `Gate / CI` га захтева, када diff додирује E2E површину; остали
PR-ови га прескачу. Површина је један излаз класификатора, `e2eSurface`
(`touchesE2eSurface()` у `scripts/quality/classify-pr-changes.mjs`), који читају и `if` услов посла
и услов пријема. Он чита шта PR мења изнад врха base-а: датотеке merge commit-а који run checkout-ује, у односу на његовог првог родитеља
(`scripts/quality/pr-merge-files.mjs`, прослеђено са `--e2e-surface-from`). Остале заставице читају
`base.sha..head.sha`, а на PR-у који заостаје за base-ом тај diff такође наводи, обрнутим редоследом, шта је base променио од тачке гранања (#21344, 103 commit-а иза: 333 датотеке наспрам 8). Када листа merge commit-а не може да се прочита, `e2eSurface` је `true`. Површина обухвата:

- интерфејс: домен промена `ui` (`src/app/(dashboard)/**` и
  `src/shared/components/**`), остатак `src/app/**` без `src/app/api/**` и без обрађивача рута (странице изван контролне табле, layout-и, `globals.css`, странице са грешкама) и vendored kit `packages/ui-kit/**`, у сваком случају без њихових тестова и докумената;
- улазе кроз које пролази свака страница: `src/proxy.ts` и `src/server/authz/**` (authz
  pipeline одлучује о приступу свакој страници, укључујући и пут до `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (повећање верзије `next`, `react` или `@playwright/test`
  мења апликацију или сопствени runner скупа), `src/i18n/request.ts` и
  `src/i18n/routeNamespaces.generated.json`, без њихових тестова и докумената;
- сопствене датотеке скупа: `tests/e2e/**` без датотека `*.test.*` у њему (`ecosystem`,
  `protocol-clients` и `system-failover` припадају другим пословима; Playwright-ов `testMatch` је
  `**/*.spec.ts`, па се рачунају спецификације и модули поред њих које оне увозе),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` и `scripts/dev/run-next-playwright.mjs` (сервер који Playwright покреће).

Намерно су изостављени, па такав PR и даље прво испуњава E2E спецификације у omni-queue batch-у:

- само `package.json`: његове скрипте се често мењају и не мењају апликацију (повећање зависности
  такође мења `package-lock.json`, који се рачуна);
- `public/**`: статичке датотеке које сервер послужује без измена;
- `src/i18n/messages/**`: diff само за каталог није код, па се build који је E2E послу потребан
  не покреће за њега, а талас превођења припада издању;
- shared hooks и stores изван тих путања: ниједан префикс путање их не ограничава без графа увоза;
- backend код: `src/app/api/**` и сваки Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) на другом месту испод `src/app/**`, као што су
  `src/app/a2a/route.ts` и `src/app/healthz/route.ts`. Обрађивач испод `src/app/(dashboard)/**` остаје у домену `ui`.

PR-ови који од овог услова морају да покрену девет shard-ова пре `Gate / CI`, поред feature PR-ова на
површини:

- release PR ка `main`, чим изађе из draft статуса: његов merge commit садржи цео циклус;
- sync-back PR-ови (`main` у следећи `release/vX.Y.Z`) чији merge доноси датотеку интерфејса или један од горенаведених улаза;
- robot PR из `chore/derived-refresh` када мења `config/quality/e2e-timings.json`.

Сваки JSON пријем идентификује checkout-овани SHA, покретање тока рада и покушај.
CLI одбија неслагање checkout/event SHA вредности. Тестови токова рада повезују припадност политици са `needs` листом посла пресуде, тако да нови или уклоњени lane не може нечујно да нестане. Пријеми покривају сопствени ток рада, а не објављивање, деплојовање или интерне детаље постојећег саветодавног скенера. Активирање оба имена провера у правилима гране је засебна административна промена; додавање ових послова само по себи не штити грану.

### Ред за спајање

> **2026-11-19: Mergify ред за спајање је повучен** (одлука власника). `.mergify.yml` више
> не дефинише ред и одбија Mergify команде које спајају или преписују pull request.
> Release PR-ови се ручно спајају према скупу правила репозиторијума "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) док omni-queue не почне да ради у продукционом режиму, а
> након тога преко omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Обрада Mergify нацрта у
> workflow-у, описана у наставку, и даље се налази у `ci.yml` и `quality.yml`, али се Mergify нацрт више не отвара.

Ознака `queue` шаље PR у Mergify ред (`.mergify.yml`). Mergify отвара нацрт PR-а на
грани `mergify/merge-queue/`, CI тамо покреће комплетну селекцију, а оригинални PR се спаја
када прођу `Gate / CI`, `Gate / Quality` и `Merge integrity (changelog + generated skills)`.

Након уклањања из реда, слање измена не враћа увек PR у ред. Оставите коментар `@mergifyio queue` на њему.

### Измене наслова/тела PR-а и промена циљне гране

`ci.yml`, `quality.yml` и `api-route-typecheck.yml` слушају `pull_request` догађај `edited`,
који GitHub шаље за две различите ствари:

- **Промена основне гране** (преусмеравање, као током сваког замрзавања издања). Догађај садржи
  `changes.base`. Покретање проверава head на његовој новој основи потпуно исто као код догађаја
  `synchronize`, у дељеној групи конкурентности, тако да отказује застарело покретање на старој основи.
- **Измена наслова или тела** (`changes.title` или `changes.body`, без `changes.base`). Ботови праве
  неколико таквих измена по pull request-у: Mergify уписује резиме реда у своје нацрте, CodeRabbit свој
  резиме, а апликација Blacksmith свој подножје. Такво покретање добија сопствену групу конкурентности
  (`-metadata-edit-<run_id>`), па не може да откаже стварно покретање на истом head-у, а сваки
  job се прескаче, укључујући `Merge integrity`. Покретање се завршава статусом `skipped`.

Догађај `edited` који не наводи ниједну промену покреће све.

Прескочени job добија име на основу своје неевалуиране `name:` изразне вредности, па сваки job чију
проверу потрошач чита по имену (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) има изразно име. Прескочени job покретања измене тада никада не
добија захтевано име, а провера стварног покретања остаје најновија са тим именом за правила гране,
Mergify и omni-queue. Прескочена провера са захтеваним именом за правила гране би изгледала као
успешна, а за Mergify као неуспешна, што је довело до уклањања #18961 из реда једном приликом
(2026-11-04). omni-queue не дозвољава да покретање које се завршило статусом `skipped` замени стварна
покретања на том head-у ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Уговор је фиксиран тестовима `tests/unit/ci-mergify-candidate.test.mjs` и
`tests/unit/merge-queue/workflows.test.mjs`.

### Задржани докази у редуктору прихватања

`scripts/quality/validate-release-acceptance.mjs` редукује достављени план и његове
манифесте; не утврђује да план обухвата комплетан pipeline издања.
Његови извештаји изричито постављају `releaseAcceptance: false`, чак и када је тај план
`VERIFIED`. Workflow `release-acceptance.yml` и даље користи shadow фикстуре, а не стварне пријемнике
изградње, пакета, покретања или промоције.

CLI захтева `--evidence-root` за проверу задржаних доказа. Датотеке се разрешавају као
`<evidence-root>/<artifact_id>/<member>` и хеширају као SHA-256. PASS запис без доказа,
датотека која недостаје или је измењена, небезбедна путања или симболичка веза спречавају верификацију.
Датотеке које недостају нису исто што и празни успешни дневници. Постојеће провере SHA/run/attempt
остају независне: подударни бајтови не могу да спасу застарели пријемник. Интегритет датотеке није
доказ аутентичности извршавања нити промоције артефакта.

### Инвентар статичког скенирања

Верзионисани npm-alias инвентар и припадност статичком скенирању налазе се у
`config/quality/gate-manifest.json`. Покрените `npm run check:gate-manifest` да проверите називе
скрипти и тачне команде у односу на `package.json`; додавања, уклањања и одступања команди обарају
и локалну hook проверу и job-ове класификације измена у CI-ју.
Алијас није workflow job, инстанца матрице нити тестни случај: ови бројеви
не смеју се представљати као међусобно заменљиви.

Користите `npm run quality:scan -- --list` или `npm run quality:scan:fast -- --list`
да прегледате изабране алијасе без њиховог извршавања. Runner позива npm улазну тачку, па се његово
окружење за извршавање (укључујући Bun тамо где је подешен) задржава.
Манифест бележи алијасе изван тих профила као засебно позване, а команде за одржавање су забрањене
у профилима скенирања само за читање.

Ови профили покривају само статичко скенирање. Они не потврђују тестове производа,
покривеност, паковање, спољне провере нити потпуно прихватање кандидата за издање.
Пријем workflow-а користи повезане `config/quality/admission-policy.json` и
`scripts/quality/admission-verdict.mjs`. Профили release-observer-а остају одвојени;
њихове применљиве провере и пријемнике прегледајте независно. Комплетне статичке команде observer-а
декларисане су у `config/quality/release-green-static-profile.json`, укључујући
`audit:deps`, избор mutation-test-ова и провере превода. Учитавач проверава npm команде у односу на
package.json и моделоване CI/Quality декларације; одбацује одступања уместо да извршава shell токене
као аргументе. Захтевани излаз скенера SKIP/INCOMPLETE не може да успостави PASS. Профил бележи своја
спољна искључења и не замењује хостовану покривеност, тестне матрице, доказе о пакету или деплоју.
Инвентар у наставку је референца, а не доказ да је gate заиста покренут.

Скрипте се налазе у `scripts/check/` (policy gate-ови) и `scripts/quality/` (ratchet engine).
Извор истине за CI је `.github/workflows/ci.yml`.

### Убрзани пут за Release PR (`quality.yml`)

`.github/workflows/quality.yml` допуњује CI за PR-ове ка main/release гранама, push догађаје
ка `main`, dispatch и merge групе. PR-ови користе брзе провере филтриране према путањама. Трајно
онемогућена дупликатна изградња је уклоњена; стварне провере изградње/паковања/покретања остају у CI-ју.
Пакет unit тестова и vitest покрећу се само у CI-ју (`Unit Tests (N/16)` и `Vitest`).

| Посао                                            | Опсег                                                                                                                                                       | Блокирајуће             |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `Docs Gates (fast-path)`                         | PR-ови за документацију/код; референце API документације и docs-all                                                                                         | Да                      |
| `Fast Quality Gates`                             | PR-ови за код; статичке провере које не покреће ниједан посао у ci.yml, правила за нови код, TS7 правило, заборављени тестови сиблинг модула (информативно) | Да                      |
| `Impacted unit tests (TIA shadow)`               | PR-ови за код; unit тестови на које промена утиче, као доказ за #8084 (изван `Gate / Quality`)                                                              | Не                      |
| `Merge integrity (changelog + generated skills)` | PR-ови који нису у статусу draft; changelog и синхронизација генерисаних вештина                                                                            | Да, укључујући fork-ове |

#### Извештај о заборављеним тестовима сиблинг модула

`npm run check:forgotten-sibling-tests` се покреће као информативни корак посла `Fast Quality Gates` и поново користи
разрешивач импорта на коме се заснива мапа утицаја тестова.
За сваки измењени продукциони модул, он извештава о детерминистичким ланцима
`changed module/symbol -> static consumer -> candidate sibling test` када кандидатски
тест није присутан у diff-у pull request-а. Markdown сажетак и JSON резултат чувају се као
артефакт workflow-а `forgotten-sibling-tests` ради калибрације пре било каквог увођења блокирања.

Barrel реекспорти и динамички импорти представљају само дијагностику разрешавања; они никада не стварају
блокирајући налаз. Прегледани изузеци налазе се у
`config/quality/forgotten-sibling-allowlist.json`. Сваки унос мора да наведе потрошача и кандидатски
тест, да пружи конкретно образложење и да садржи везу ка GitHub issue-у или pull request-у. Неисправни уноси доводе до
затвореног неуспеха. Изузеци не могу да потисну обрисани кандидатски тест нити diff који додаје `.skip`/`.todo`;
слабљење тврдњи и друго прикривање остају у надлежности независно блокирајуће
провере `check:test-masking`.

### Посао: `lint`

Покреће се за промене кода у прихваћеним PR-овима ка грани `main` или гранама `release/**`. Блокира спајање у случају неуспеха.

| Скрипта (`npm run ...`)           | Проверава                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Блокирајуће                                 |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:node-runtime`              | Верзија Node.js-а је унутар подржаног опсега                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Да                                          |
| `check:cycles`                    | Циклични импорти кроз цео `src/` + `open-sse/` (засновано на AST-у, путање из tsconfig-а `paths` су разрешене). Bare излаз има код 1 кад год постоји било који циклус (fail-closed од #15281) и наводи SCC-ове. `check:cycles:ratchet` (оно што CI покреће) блокира када број премаши ограничење `metrics.cycles` у `quality-baseline.json` — тренутно 14, `direction: down`, па може само да се смањује (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Да (ratchet)                                |
| `check:boundary`                  | Повезаност `open-sse → src`: јединствени увози од датотеке до датотеке из engine-а у апликацију (`scripts/quality/measure-boundary.mjs`; листа веза представља заостатак послова на отклањању проблема са поделом језгра/модула v4). Bare = извештај са препорукама (исто што и `quality:boundary`). `check:boundary:ratchet` (оно што CI покреће, такође у ratchet петљи брзих капија у `quality.yml`) блокира када број премаши ограничење `metrics.boundaryOpenSseToSrc` у `quality-baseline.json` — постављено на измерених 771, `direction: down`; `--update` га само смањује; у PR-овима се користи релативно у односу на основу (`--base-ref`, видети испод)                                                                                                                                                                                                                                                                                                                                                        | Да (ratchet)                                |
| `check:route-validation:t06`      | Zod шеме су присутне на свим рутама (правила Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Да                                          |
| `check:any-budget:t11`            | Број `@ts-expect-error // any` не премашује буџет (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Да                                          |
| `check:provider-consistency`      | Сваки провајдер у `providers.ts` има одговарајући унос у `providerRegistry.ts` (и обрнуто, у оквиру листе дозвољених)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Да                                          |
| `check:model-lifecycle`           | Три ручно одржаване табеле рутирања остају усклађене са провереним снимком животног циклуса (#11503): `FITNESS_TABLE` (`taskFitness.ts`) не оцењује ниједан повучени идентификатор који `REGISTRY` може да рутира; сваки циљ у `BUILT_IN_ALIASES` присутан је у `REGISTRY` и одсутан из снимка повучених идентификатора; сваки повучени идентификатор који је и даље у `REGISTRY` прослеђује се или је наведен у `allowedRetiredInCatalog`; и ниједан извор или циљ у `DEFAULT_DEGRADATION_MAP` није означен као повучен у том снимку. Ово не доказује да модел тренутно опслужује активни upstream. Ради ван мреже — пореди са `config/quality/model-lifecycle.json`, који се ручно освежава командом `npm run quality:refresh-model-lifecycle` (мрежа; није повезано са CI-јем). `allowedRetiredInCatalog` је ратцхет за постепено уклањање: додајте унос само уз тикет за праћење.                                                                                                                                      | Да                                          |
| `check:fetch-targets`             | Сваки `fetch("/api/...")` у клијентском делу `src/` разрешава се на стварни `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Да                                          |
| `check:deps`                      | Све зависности које се могу инсталирати помоћу `npm install` кроз сваки `package.json` у репозиторијуму налазе се у `dependency-allowlist.json`; нови непиновани или slopsquatted пакети се означавају                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Да                                          |
| `audit:deps`                      | `npm audit` свих пет независних датотека закључаних зависности (коренска, Electron, OpenCode додаци v1/v2 и провајдер). Упозорења високог и критичног нивоа блокирају pull request који мења `package.json` или `package-lock.json` неког од тих коренова, као и свако покретање које није PR (ноћни Release-Green отвара base-red); остали pull request-ови добијају упозорење. Прегледани изузеци са роком важења у `config/quality/dependency-audit-exceptions.json` (заједнички са `check:vuln-ratchet`) могу покрити наведена упозорења која нису критична, а односе се на пакет који се користи само за развој; погледајте одељак „Изузеци за савете о зависностима“ у наставку. Недостајуће или неуспешне провере су НЕПОТПУНЕ и блокирају процес. Хешеви закључаних зависности и извештаји по опсегу се задржавају.                                                                                                                                                                                                | Да                                          |
| `check:lockfile`                  | Integritet datoteke `package-lock.json` — HTTPS registar, heševi integriteta, bez nadjačavanja hosta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Да                                          |
| `check:licenses`                  | SPDX lista dozvoljenih licenci za produkcione zavisnosti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Да                                          |
| `check:tracked-artifacts`         | Nema artefakata izgradnje ni simboličkih veza ka predatom `node_modules` (takođe se izvršava u husky `pre-commit`; `pre-push` je namerno ograničen — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Да                                          |
| `check:ai-attribution`            | Nema AI/bot `Co-Authored-By` završnog zapisa niti podnožja o AI-generisanju u commit-ovima, naslovu ili telu PR-a — Strogo pravilo #16 (u petlji brzih provera `quality.yml` za PR→`release/**` — čita sadržaj događaja, ne radi van PR-ova — i kao korak samo za PR u lint-u `ci.yml` za PR→`main`; takođe u husky `commit-msg` hook-u; ljudski koautori su dozvoljeni; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:vitest-exclusions`         | Svako Vitest izuzimanje navodi issue za praćenje i pojavljuje se u `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Да                                          |
| `check:file-size`                 | Izvorne datoteke (`.ts`/`.tsx` u `src/`, `open-sse/`, `electron/`, `bin/`) ostaju u okviru `cap`, a test datoteke (`*.test.ts(x)`) u okviru `testCap`; datoteke zamrznute u `file-size-baseline.json` (`frozen` / `testFrozen`) ne smeju prerasti zabeleženu veličinu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Да                                          |
| `check:error-helper`              | Одговори на грешке у извршиоцима/обрађивачима користе `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Да                                          |
| `check:migration-numbering`       | Имена датотека миграција: стара серија `001`–`241` је замрзнута, а нове датотеке су `YYYYMMDDHHMMSS_<description>.sql`. У односу на основу PR-а одбија уклоњену миграцију, преименовану миграцију без уноса о компатибилности, као и миграцију ван редоследа или измењену миграцију чија коначна шема није комутативна. Такође се покреће у husky pre-commit hook-у када commit припрема датотеку у оквиру `src/lib/db/migrations/` (само називи, дупликати и замрзнута серија; поређење са основом остаје у CI-ју — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `check:public-creds`              | Нема дословних OAuth `client_id`/`client_secret` или Firebase Web кључева ван `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Да                                          |
| `check:db-rules`                  | Нема сировог SQL-а ван модула у `src/lib/db/`; нема barrel-import-а из `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Да                                          |
| `check:known-symbols`             | Извршиоци добављача, стратегије рутирања и преводиоци регистровани у својим диспечерским табелама одговарају датотекама на диску — нема напуштених или недекларисаних симбола                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Да                                          |
| `check:route-guard-membership`    | Свака путања која покреће подређени процес класификована је помоћу `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Да                                          |
| `check:test-discovery`            | Свака датотека `*.test.ts` / `*.spec.ts` у репозиторијуму прикупља се помоћу најмање једног покретача тестова (ратчет: листа напуштених датотека у `test-discovery-baseline.json` може само да се смањује)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Да                                          |
| `check:test-tla-order`            | Ниједна датотека `node:test` у директоријуму `tests/unit` не региструје тест, не наилази на `await` на највишем нивоу, а затим не региструје додатне тестове (#18045; ратчет: `test-tla-order-allowlist.json` може само да се смањује)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Да                                          |
| `check:agent-skills-sync`         | Генерисани артефакти вештина агената подударају се са својим изворним каталогом (нема одступања). Режим издања проверава сваку вештину; PR за функционалност (режим `pr`) проверава само вештине чији генерисани текст мења — погледајте [Генерисане датотеке и изведене основне линије](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:provider-asset-provenance` | Логотипи/ресурси добављача имају забележен унос о пореклу                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `lint:json`                       | JSON конфигурационе датотеке се рашчлањују и испуњавају правила за проверу кода у репозиторијуму                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `typecheck:core`                  | TypeScript компилација без грешака (само упозорења су информативна)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Да                                          |
| `typecheck:noimplicit:core`       | Строги `noImplicitAny` — усмерено ка будућности; многим постојећим местима позива и даље су потребне анотације                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | **Саветодавно** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` ограничен на `src/app/(dashboard)/**` (#7033) — курирана листа дозвољених 27 датотека за `typecheck:core` не укључује ниједан dashboard TSX, а `next build` такође никада не проверава типове за њега (`next.config.mjs` поставља `ignoreBuildErrors: true`), па су регресије идентификатора без референце тамо (#6625/#6909) биле невидљиве CI-ју. Поређење са замрзнутом основном вредношћу броја по датотеци/TS коду (`config/quality/dashboard-typecheck-baseline.json`, исти образац застарелог спровођења као код `check:known-symbols`) — само НОВЕ грешке изнад броја у основној вредности обарају проверу; смањите број помоћу `--update` када се исправи постојећа грешка.                                                                                                                                                                                                                                                                                                                                 | Да                                          |
| `check:build-typecheck`           | Провера типова производне апликације у целини над `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), коју не покривају површина од 27 датотека дозвољених за `typecheck:core` нити провера dashboard-а. Поређење са `config/quality/build-typecheck-baseline.json`; нови или повећани број по пару (датотека, код) обара проверу, а мањи број од вас тражи да смањите основну вредност. `--update` одбија рад док извршавање садржи нови или повећани пар, осим ако није прослеђен `--force-regressions`, и одбија ново ућуткану датотеку осим ако није прослеђен `--force-nocheck`, тако да су проширивање основне вредности ради добијања успешне провере и давање трајног ућуткивања две одвојене, намерне радње. Самостални `--force` се одбија. Такође скенира опсег изградње на присуство `@ts-nocheck` у односу на `config/quality/ts-nocheck-baseline.json`, јер датотека која га користи не пријављује никакву дијагностику и иначе би била невидљива свакој провери. | Да                                          |

#### Два програма за проверу типова дају различите одговоре

`typecheck:core` и `check:build-typecheck` компајлирају различите програме под различитим
опцијама, а иста датотека може бити без грешака у једном и пуна грешака у другом.

`tsconfig.build.json` поставља `"strict": false`, па је `noImplicitAny` искључен. Основна
конфигурација компајлира курирану листу дозвољених 27 датотека са строжим опцијама и прати
граф увоза сваког уноса, тако да се тамо проверавају и датотеке које се никада не појављују
у програму изградње.

Последица је важна када процењујете да ли је датотека типизирана: **нула дијагностика
под `check:build-typecheck` не значи нула**. Уклањање `@ts-nocheck` из 26 датотека показало
је да је 23 од њих без грешака у програму изградње; код шеснаест од њих појавило се око
120 грешака имплицитног типа any у строгом програму. Проверите оба пре него што датотеку
прогласите чистом.

### Посао: `quality-gate`

Покреће се након `lint` (чита извештај ESLint-а из посла), паралелно са деловима јединичних тестова и
`test-coverage`: не чека покривеност. Блокира спајање у случају неуспеха.

| Скрипта                      | Проверава                                                                                                                                                                       | Блокирајућа               |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `quality:collect`            | Емитује `quality-metrics.json` (број упозорења/грешака ESLint-а из извештаја lint задатка, покривеност OpenAPI-ја и i18n UI-ја; у овом задатку нема извештаја о покривености)   | Да (узводно од ratchet-а) |
| `quality:ratchet`            | Ниједна метрика у `quality-baseline.json`, осим `coverage.*`, није назадовала (`--allow-missing --except coverage.`; број ESLint упозорења ≤ baseline)                          | Да                        |
| `check:duplication`          | Дуплирање кода (jscpd@4) не премашује baseline у `quality-baseline.json`                                                                                                        | Да                        |
| `check:complexity`           | Цикломатска сложеност на нивоу датотеке не премашује ограничење (основни ESLint `complexity` + `max-lines-per-function`)                                                        | Да                        |
| `check:cognitive-complexity` | Ratchet когнитивне сложености (`eslint-plugin-sonarjs`) — засебан ESLint пролаз; CI оба пролаза покреће обједињена као један корак `check:complexity-ratchets`                  | Да                        |
| `check:dead-code`            | Ratchet некоришћених извоза/датотека (knip) не назадова у односу на baseline                                                                                                    | Да                        |
| `check:compression-budget`   | Буџет за benchmark компресије — подови уштеде токена по engine-у не смеју назадовати                                                                                            | Да                        |
| `check:type-coverage`        | Ratchet процентуално типизираног кода (`type-coverage`) не назадова; у великој мери обухвата `typecheck:noimplicit:core`                                                        | Да                        |
| `check:codeql-ratchet`       | Број отворених CodeQL упозорења не назадује (чита се преко `gh api`; безбедно прескаче без токена) — учесталост освежавања и ручно покретање: погледајте „CodeQL ratchet“ испод | Да                        |
| `check:type-scale-ratchet`   | Скала типова Kit-а: величине испод 12 px и `font-bold` само у `src/` могу се само смањивати (`typeScaleSubFloorSizes`, `typeScaleFontBold`); такође је у pre-commit hook-у      | Да                        |

#### Ratchet покривености се покреће у `test-coverage`

Метрике `coverage.*` из `quality-baseline.json` не проверавају се у `quality-gate`. Задатак
`test-coverage` („Coverage“) их проверава самостално, одмах након корака који гради обједињени
извештај (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` задржава метрике чији назив почиње тим префиксом, а `--except <prefix>`
  задржава све остале метрике (`scripts/quality/lib/metric-filter.mjs`). Са `--only coverage.`
  collector чита сажетак покривености и ништа друго: нема проласка кроз ESLint и нема lint
  артефакта, па `test-coverage` не зависи од `lint`.
- Покретање у `test-coverage` је строго: нема `--allow-missing`, па метрика `coverage.*` из
  baseline-а коју извештај не садржи обара задатак. Филтер који не изабере ниједну baseline
  метрику (грешка у префиксу) излази са кодом 2 уместо да прође са нула метрика.
- Свака метрика baseline-а проверава се тачно у једном од два задатка;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` чита baseline и `ci.yml` и
  пада када се два скупа преклапају или када нека метрика остане изостављена.

Зашто је подела уведена: `quality-gate` је раније чекао `test-coverage` само да би прочитао сажетак
покривености, што је цео задатак постављало на крај критичне путање CI-ја, а његов `--allow-missing`
претварао је непостојећи извештај о покривености у прескочени ratchet покривености. Детерминистички
ratchet-и се сада покрећу без обзира на то шта се деси у unit shard-овима или у задатку за покривеност.
Регресија покривености обара задатак `test-coverage` (провера „Coverage“), а више не „Quality Ratchet“.

#### Покривеност unit тестова: обједињена по shard-у

Сваки `test-unit` shard обједињује сопствену raw V8 покривеност, а `test-coverage` обједињује 16
резултата у извештај на основу којег се доноси одлука. При сваком догађају (pull request, push, omni-queue
кандидат, `merge_group`, dispatch):

- сваки shard покреће suite са raw V8 покривеношћу, запечаћује је (`prepare-v8-coverage.mjs pack`),
  обједињује запечаћени артефакт у један делимични агрегат (`prepare-v8-coverage.mjs merge-shard`,
  уз admission, verification и fold које користи `prepare`) и отпрема га као
  `coverage-partial-<attempt>-<shard>`. Делимични артефакт садржи запечаћени raw манифест из којег
  је обједињен (`pack-manifest.json`, бајт по бајт). Успешан shard не отпрема ништа друго; неуспешан
  shard и даље отпрема своје raw датотеке као `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` бира producer-а сваког shard-а помоћу `select-v8-coverage.mjs <receipt> 16
partial` (најновији покушај shard-а, успешан, са завршеним корацима packaging-а, merge-а и upload-а:
  правило које су raw артефакти следили, у оквиру сопствене политике receipt-а
  `v8-shard-partial-provenance-v1`), преузима тих 16 делимичних артефаката према ID-ју артефакта,
  обједињује их (`prepare-v8-coverage.mjs combine`) и приказује c8 извештај са праговима и ratchet-ом
  покривености наведеним изнад.

Рад се прекида безбедно. `combine` зауставља посао пре него што се c8 покрене када парцијални фајл недостаје, припада другом покушају, покретању или кандидату, када је измењен (његов упаковани или сирови хеш), када је сирови артефакт под именом парцијалног фајла, када није онај који је изабрао пријемник, када је спојен под другим кореном радне копије у односу на остале, или када наводи сирове улазе, бајтове или изворе кандидата који нису део запечаћеног манифеста који садржи. `prepare` и `merge-shard` одбијају парцијални фајл под именом сировог артефакта, а сваки очекивани сегмент мора да донесе инструментализовану покривеност. Провера запечаћеног манифеста је декларативна: доказује да се парцијални фајл и манифест који он садржи слажу, а не да је парцијални фајл заиста склопљен из тих сирових датотека, па парцијални фајл који је фалсификован и поново запечаћен одговарајућим манифестом пролази, као што је и фалсификовани сирови артефакт раније пролазио. `tests/unit/build/v8-shard-partials.test.mjs` и
`tests/unit/build/v8-partial-selection.test.mjs` утврђују одбијања;
`tests/unit/build/ci-coverage-per-shard.test.mjs` утврђује ток рада и покреће његове кораке од почетка до краја.

Измерено на стварним покретањима (46251359087 и 46277472990): парцијални фајл заузима 25–29 MB, док је сирови артефакт сегмента заузимао 2.6–2.8 GB. Сегмент ради 40–70 s дуже: `merge-shard` траје
55–90 s, а сирово отпремање које замењује трајало је 15–26 s. Најспорији сегмент измерен са укљученим спајањем трајао је 27.8 минута, око 7 минута мање од ограничења од 35 минута за `test-unit` (на сваком догађају). Корак спајања има два ограничења, па заглављено спајање обара корак, а сегмент и даље задржава своје сирове датотеке: команда се покреће под `timeout --kill-after=30s 300` унутар љуске посла, а `timeout-minutes` од 6 минута за корак остаје резервно ограничење агента извршиоца. Само ограничење агента није се активирало када је сегмент 3 кандидата b156 заглавио (посао 142010779551, отказан на ограничењу посла 30 минута касније). Његова хипа износи 2048 MB по V8 изолату: главна нит и до 4 нити за проверу остају унутар 16 GB извршиоца, док је 8192 MB по нити омогућавало 40 GB. Време се надокнађује у `test-coverage`: он више не преузима сирове артефакте
(126–259 s; 211 MB парцијалних фајлова уместо 21.8 GB), више прво не ослобађа простор на диску извршиоца (52–147 s;
хостовани извршилац је имао 87 GB слободног простора пре покретања тог корака), и више не изводи сирово спајање, због ког су Merge + report + gate трајали 711–764 s; `combine` је трајао 26–29 s.

**Једна промена у бројевима.** Спајање по сегментима слаже се са потпуним спајањем сваког сировог улаза по броју извршавања на сваком помаку сваке функције (87,079 функција упоређено у том покретању, ниједна са другачијим бројем), а исто важи и за исказе, линије и функције, који су били идентични. Не слаже се у томе како су суседни опсези угнежђени: библиотека за спајање спаја суседне опсеге са једнаким бројем у сваком кораку, па угнежђивање зависи од редоследа којим се узорци сусрећу, а c8 броји једну грану по опсегу. У том покретању спајање по сегментима избројало је 1,360 више покривених грана и 1,359 више грана укупно: 84.86% је постало 84.93% (+0.07 поена). То је једнократни помак методе, а не шум: промена редоследа истих улаза потпуног спајања померила је број грана за највише 5 у 10,838 на узорку од 159 сирових датотека. Рачва покривености се због тога не помера:
`coverage.branches` (основна вредност 65.08, смер навише) пада само при смањењу, а `--require-tighten` је саветодаван док је `_policy.requireTighten` `false` (фаза брзине). Основну вредност поново мери издање, никада ова промена.

**Како је одлучено о преласку.** До преласка је спајање по сегментима радило у сенци на захтевима за спајање, поред потпуног спајања, а `scripts/ci/compare-v8-coverage-shadow.mjs` је упоређивао та два резултата (артефакт `coverage-shadow-compare`, чува се 14 дана). Његов услов `acceptable` такође је захтевао да укупни број грана остане унутар измереног шума редоследа (0.05% референтне вредности), што разлика у угнежђивању изнад превазилази по самој конструкцији, па је критеријум за прелазак `equivalent`: исти улази, скрипте, функције и мапе изворног кода, исти број на сваком помаку, а искази, линије и функције идентични. Потпуно спајање
(`prepare`, које `select-v8-coverage.mjs` и даље користи када није наведена врста) и поређење остају за локалну употребу: спојити исте запечаћене сирове артефакте на оба начина и упоредити резултате.

**Познато ограничење.** Парцијални фајл не садржи доказе о трансформацији, па `combine` не може да пројектује распоред једног сегмента за извор на други: унапред одбија парцијалне фајлове спојене под различитим коренима радне копије (`partial-checkout-roots-differ`). Хостовани извршиоци преузимају код под једном путањом, па се сегменти тамо никада не разликују. Променљива репозиторијума која тестне сегменте захтева за спајање усмерава на самостално хостоване слотове (искључена од 2026-10-28) покреће их под различитим путањама: када је укључена, посао Coverage сваког таквог захтева за спајање пада са тим одбијањем све док парцијални фајлови не буду носили те доказе (`docs/ops/RUNNER_BOX.md`).

Познат је један случај који мења бројеве извршавања: узорак на нивоу функције (без детаља блокова) који садржи број. V8 пријављује функције без детаља блокова само када се никада нису извршиле, а ниједна са бројем није се појавила у 171 хиљади стварних узорака функција; инкрементално спајање задржало би број прва два таква узорка, па би резултат зависио од тога који се узорци први сусретну.

### Посао: `quality-extended`

Мешовити посао, без `continue-on-error` на нивоу посла: корак који прослеђује `--ratchet` обара посао при измереној регресији у односу на `quality-baseline.json`. Само `check:circular-deps` и корак инсталације скенера су саветодавни (`continue-on-error: true` на нивоу корака). Спољни скенери се инсталирају преко `gh release download`; `check:secrets` се сам прескаче (излаз 0) када gitleaks није присутан, док `check:vuln-ratchet`, `check:workflows` и `check:openapi-breaking` прекидају рад када њихово мерење недостаје.

| Skripta                  | Proverava                                                                                                                                                                                                                                             | Blokiranje                                        |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `check:circular-deps`    | Ne postoje kružne zavisnosti (dpdm)                                                                                                                                                                                                                   | **Savetodavno**                                   |
| `check:bundle-size`      | Veličina paketa ne prelazi ograničenje; nemerljiva veličina takođe predstavlja neuspeh                                                                                                                                                                | **Blokiranje uz --ratchet**                       |
| `check:secrets`          | Skeniranje tajni (gitleaks) — preskače se ako binarna datoteka ne postoji                                                                                                                                                                             | **Blokiranje uz --ratchet**                       |
| `check:vuln-ratchet`     | Ranljivosti zavisnosti (osv-scanner) ne pogoršavaju se — `--ratchet` prijavljuje INCOMPLETE (izlaz 2) ako nema merenja                                                                                                                                | **Blokiranje uz --ratchet**                       |
| `check:workflows`        | Provera sintakse tokova rada (actionlint + zizmor); skeneri koji nedostaju ili su neispravni, nevažeći izveštaji ili nedostajuća osnovna vrednost za ratchet prijavljuju INCOMPLETE. Važeći nalazi prate izabranu strogu/savetodavnu/ratchet politiku | Obavezno izvršavanje; zizmor ratchet blokira u CI |
| `check:openapi-breaking` | Javni API ugovor u odnosu na zakačene event commit-e (osnovni commit PR merge-a, prethodni commit pri push-u, osnovni commit merge-group-a; zakazano/ručno preuzimanje prvog roditelja); obavezno merenje ne dozvoljava prolaz u slučaju greške       | **Blokiranje uz --ratchet**                       |

### Posao: `docs-sync-strict`

Pokreće se za izmene dokumentacije ili koda u prihvaćenim PR-ovima ka `main` ili `release/**`. Blokira spajanje u slučaju neuspeha.  
Posao `docs-gates` u `quality.yml` takođe pokreće `check:docs-all` za te izmene.

| Skripta                        | Proverava                                                                                                                                                                                          | Blokiranje                 |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | Meta-provera koja sekvencijalno pokreće 6 potprovera navedenih u nastavku                                                                                                                          | Da                         |
| ↳ `check:docs-sync`            | Usklađenost verzija CHANGELOG-a i OpenAPI-ja, stroga ogledala `llm.txt` kada PR menja koren, kao i potpune provere ogledala u režimu izdanja                                                       | Da                         |
| ↳ `check:docs-counts`          | Brojevi u proznom tekstu (broj provajdera, broj migracija itd.). Dva režima: `pr` za funkcionalne PR-ove, `release` u suprotnom — pogledajte „Izvedene vrednosti“ u nastavku                       | Da                         |
| ↳ `check:env-doc-sync`         | Svaka promenljiva okruženja u `.env.example` dokumentovana je u tabeli dokumentacije i obrnuto                                                                                                     | Da                         |
| ↳ `check:deprecated-versions`  | Obeležava verzije izričito pripisane projektu OmniRoute (3.6.x i starije). Zanemaruje datume.                                                                                                      | Samo uz `--strict`         |
| ↳ `check:doc-links`            | Interne markdown veze u dokumentaciji vode do stvarnih datoteka (`[text]`/`(path)` oblik)                                                                                                          | Da                         |
| ↳ `check:fabricated-docs`      | Rute, promenljive okruženja, CLI komande, nazivi hook-ova i putanje datoteka navedeni u dokumentaciji postoje u bazi koda. Stroga provera pomoću `--strict`; bez zastavice se neuspeh samo beleži. | Da (putem `--strict` u CI) |
| `check:cli-i18n`               | CLI `t()` ključevi postoje u `bin/cli/locales/en.json` (oba režima); podudarnost pt-BR / zh-CN / zh-TW sa `en.json` samo u režimu izdanja                                                          | Da                         |
| `check:openapi-coverage`       | OpenAPI specifikacija obuhvata najmanje utvrđeni prag stvarnih ruta                                                                                                                                | Da                         |
| `check:openapi-security-tiers` | Anotacije bezbednosnih nivoa u `openapi.yaml` usklađene su sa klasifikacijama u `routeGuard.ts`                                                                                                    | **Savetodavno**            |
| `check:openapi-routes`         | Svaka putanja u `openapi.yaml` razrešava se na stvarni `route.ts` (zaštita od halucinacija)                                                                                                        | Da                         |
| `check:docs-symbols`           | Svaka referenca `/api/...` u `docs/**/*.md` razrešava se na stvarni `route.ts` (zaštita od halucinacija)                                                                                           | Da                         |
| `i18n translation drift`       | Ogledala `docs/i18n/**` u odnosu na `.i18n-state.json` — savetodavno za PR-ove (ogledala osvežava talas prevođenja), strogo pri push-u i noćnom pokretanju                                         | **Savetodavno** za PR-ove  |

#### Ogledala prevoda su izvedene datoteke (režim PR-a naspram režima izdanja)

Талас превођења (`docs/i18n-*` / `chore/i18n-*`, укључујући заказани
`i18n-mirror-refresh.yml`) и освежавање издања поново уписују преведена огледала и `.i18n-state.json`.
PR-ови са функционалностима који мењају коренски `llm.txt` такође предају његове механичке копије. Провере огледала
разрешавају свој режим преко `scripts/check/lib/gateMode.mjs` овим редоследом: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, а затим догађај у Actions-у. Локална покретања подразумевано користе `release`.

- `check:docs-sync` покреће сваку проверу у режиму издања. PR режим проверава верзије у package.json/OpenAPI-ју, заглавља коренског CHANGELOG-а и застарелу документацију. Грана head декларисана као писац превода у `config/quality/derived-paths/*.json` покреће обе провере огледала у строгом режиму. PR који мења `llm.txt` или његове копије покреће строгу проверу за `llm.txt`, а PR који мења преведена огледала CHANGELOG-а покреће строгу проверу CHANGELOG-а. Оба посла за документацију користе првог родитеља merge commit-а PR-а у Actions-у као основу разлике. Када PR мења коренски `llm.txt`, покрените
  `node scripts/i18n/sync-llm-mirrors.mjs` и предајте његов излаз заједно са коренском изменом. За остале
  PR-ове, провера доследности толерише наслеђено одступање `llm.txt` када свако огледало постоји,
  задржава свој `---` сепаратор и садржи или тело из корена или тело које већина огледала дели.
- `check:pr-derived-paths` дозвољава ове механичке копије уз измену коренског `llm.txt` када се предате копије поклапају са излазом копирања из верзија основе, укључујући њихова заглавља локала. Остали преводи следе постојећа правила изведених фамилија.
- Pre-commit hook покреће `check-docs-sync.mjs --mode=pr` зато што обично локално покретање подразумевано користи
  режим издања, у којем би застарело огледало наслеђено из основе блокирало сваки наредни commit
  све док се не покрене талас превођења. Исто правило важи за сваки режимски зависан gate који покреће Husky
  hook, при чему hook прослеђује `--mode=pr`, а покретања у режиму издања дају строгу одлуку.
- Јединични тестови садржаја огледала (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — режим издања проверава сваки локал. PR режим проверава само огледала која су
  актуелна у односу на извор на енглеском, према `.i18n-state.json` (хеш целе датотеке или забележени
  хеш одељка који тест фиксира), а застарела прескаче уз образложење. Провере порекла `target_hash`
  покрећу се за сваки локал у оба режима. Актуелност је по одељку `## `, јединица `run-translation.mjs` хешира; дугачак одељак (инвентар gate-ова ове датотеке чини отприлике половину) значи да свака измена у њему оставља та огледала застарелим, а њихове PR-провере их прескачу до следећег таласа. Сидро које извор на енглеском више не садржи враћа се на поређење целе датотеке.
- `i18n translation drift` — информативан на PR-овима, строг при push-у, ноћу и приликом припреме издања, тако да застарело огледало не може да буде испоручено у издању.

`scripts/i18n/sync-llm-mirrors.mjs` (такође извезен као `syncLlmMirrors()`, са `--dry-run`)
поново уписује огледала `llm.txt` у PR-у који мења њихов извор. Освежавање издања, талас
превођења и заказани `i18n-mirror-refresh.yml` такође га покрећу. Заказано освежавање
открива наслеђено одступање пробним покретањем и синхронизује копије пре `check:docs-all`.

Дванаест SVG-ова README-а у `docs/diagrams/` се генерише (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` поново генерише све). Сваки има јединични тест за поређење бајтова
(`tests/unit/docs/readme-*-svg.test.ts`, посао `test-unit`) који пада када је предата датотека
застарела у режиму издања; у PR-у, `check:generated-artifacts` оцењује SVG који PR мења, а одступање
основе се препушта освежавању издања (погледајте [Генерисане датотеке и изведене основе написане приликом издања](#generated-files-and-derived-baselines-written-at-release)) — а `check:docs-counts` чита канонске бројеве из њихових `<text>` чворова — због чега корак за
конвертовање у контуре задржава сваки текст у контурама у датотеци као невидљиви `<text>`. Провера канонских бројева SVG-ова чита датотеке наведене у
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, као и `public/images/tier-flow-dark.svg` и `tier-flow-light.svg`; тврдње о
free-forever, catalog-entry, recurring-pool и scoring-factors такође читају
`promise-pillars.svg`, `free-tier-budget.svg` и `strategies-grid.svg`. Бројеви које ови
генератори исцртавају (укупан број провајдера, MCP алата, стратегија рутирања, провајдера са
free-forever понудом, …) потичу из снимка чињеница `docs/reference/derived-facts.json` преко
`scripts/docs/readmeFacts.mjs`, а не из литерала, па поновно генерисање дијаграма на било којој
грани производи исту предату датотеку. `free-tier-budget.svg` исцртава своје редове из истог снимка
(`code.freeTierBudget`, сажетак каталога који бележи проба чињеница), па измена у
`FREE_MODEL_BUDGETS` стиже до картице при следећем освежавању, уместо да CI пређе у црвено.

### Изведене вредности: режими gate-а `pr` и `release`

PR са функционалношћу никада не уписује вредност која зависи од стања своје основе: број провајдера,
миграција, MCP алата и стратегија, бројеве SVG-ова README-а, снимак чињеница. Један корак их све
поново израчунава, `npm run release:refresh-derived`, који покрећу издање и ноћни
PR за освежавање изведених вредности. Зато је **између издања основа намерно иза активног кода**,
а gate или тест који би поредио стабло са активним кодом био би црвен на сваком PR-у након што
сродни PR дода провајдера. Gate-ови који оцењују изведене вредности зато раде у једном од два
режима, разрешена преко `scripts/check/lib/gateMode.mjs` (прво поклапање има предност):

1. `--mode=pr|release` u komandnoj liniji;
2. promenljiva okruženja `OMNIROUTE_GATE_MODE` (`pr` ili `release`);
3. automatski, iz događaja GitHub Actions: `pull_request` čiji head nije `release/v*`,
   `merge_group` ili push na `omni-queue/**` → `pr`; sve ostalo (push, schedule,
   dispatch, release PR `release/v* → main`, bilo koje lokalno pokretanje) → `release`.

Šta `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) prijavljuje kao neuspeh u svakom režimu:

| Režim     | Neuspeh                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Zahteva aktuelne činjenice |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `release` | Svaka provera, strogo poređenje sa činjenicama prikupljenim iz stabla (ponašanje koje je provera uvek imala): zastareo broj, verzija, donja granica pokrivenosti ili broj u SVG-u predstavljaju STRICT odstupanje                                                                                                                                                                                                                                            | Da                         |
| `pr`      | Samo ono što je izmena uradila, upoređeno sa osnovom PR-a pomoću istih ekstraktora tvrdnji: (1) upravljana vrednost koja za tu proveru i datoteku nije postojala u osnovi ("PR edited a managed number — restore the line to the base text"); (2) obavezna tvrdnja koju je osnova sadržala, a head izgubio. Invarijante sadržaja za koje nisu potrebne činjenice izvršavaju se kao u režimu release; provere ograničene samo na release se navode i preskaču | Ne                         |

Datoteke sa uputstvima za agente ne sadrže nijedan izvedeni broj: `AGENTS.md`, `llm.txt` (i
njegove kopije `docs/i18n/*/llm.txt`), bs fork `AGENTS.md`, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` i svaki `skills/*/SKILL.md` upućuju
na izvor (na primer `ROUTING_STRATEGY_VALUES` u `src/shared/constants/routingStrategies.ts`)
i na `npm run facts`. Invarijanta „No derived counts (agent-instruction file …)“ prijavljuje broj
u obe režima (provajderi, migracije, MCP alati i opsezi, strategije rutiranja, faktori bodovanja,
paketi režima), tako da osvežavanje izdanja nikada ne mora da prepisuje datoteku sa uputstvima.

U režimu `pr` grane autora mogu da menjaju upravljane vrednosti: `chore/derived-*` (noćni PR za
osvežavanje), `release/v*` i talasi prevođenja `docs/i18n-*` i `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Paketne redove (`merge_group`, Mergify nacrti,
`omni-queue/**`) ne proverava se ponovo: oni sabiraju PR-ove koje je provera već pojedinačno
ocenila.

Izlazni kodovi: `0` čisto · `1` STRICT odstupanje (ili meko odstupanje sa `--strict`) ili kršenje
upravljane vrednosti · `2` infrastruktura — činjenice koda nije bilo moguće prikupiti (tsx proba
nije uspela ili je isteklo vreme; vremensko ograničenje je `OMNIROUTE_FACTS_TIMEOUT_MS`, podrazumevano
600000 ms) ili, u CI-ju, nije bilo moguće razrešiti osnovu razlike PR-a. Izlazni kod 2 nikada nije
odstupanje dokumentacije: ponovo pokrenite posao ili popravite okruženje.

Gde se svaki režim izvršava:

| Где                                                                                                       | Режим                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR функције — job `ci.yml` `docs-sync-strict`, корак "Docs accuracy" у `quality.yml`                      | `pr` (аутоматски); job прослеђује base као `BASE_SHA` и checkout-ује са `fetch-depth: 2`                                                                                                                               |
| `merge_group`, кандидати `omni-queue/**`, комплетна листа gate-ова merge train-а                          | `pr`                                                                                                                                                                                                                   |
| Release PR (`release/v* → main`), push-еви, заказана и ручна покретања                                    | `release`                                                                                                                                                                                                              |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                              | HARD ставке се покрећу са `OMNIROUTE_GATE_MODE=pr` („да ли је base направио проблем?“); DRIFT ставка `derived-refresh` покреће `npm run release:refresh-derived -- --check` (строги приказ, никада не отвара base-red) |
| Release (`/generate-release` фазе 0a и 1; повезивање skill-а је засебна промена коју је одобрио власник)  | `npm run release:refresh-derived` уписује изведене датотеке; сопствене провере release PR-а се затим покрећу у режиму `release`                                                                                        |
| `nightly-derived-refresh.yml` (свакодневно, највиши `release/vX.Y.Z`, прескаче се током release-freeze-а) | `npm run release:refresh-derived -- --profile=nightly`; при разлици оставља отворен ONE PR из `chore/derived-refresh`; никада не merge-ује                                                                             |

Команде које то покрећу:

- `npm run facts` исписује сваки изведени број као JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` исписује једну вредност, а `--snapshot` чита commit-овани snapshot уместо
  живог стабла. Излаз 2 када чињенице не могу да се прикупе.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) поново израчунава изведене
  датотеке у једном пролазу, овим редоследом (ID-јеви корака за `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (план преписивања за gate бројања примењен на документацију, а затим пренет у њихове
  `docs/i18n/` mirror-е), `readme-diagrams`, `skills` (генерисани `SKILL.md`), `e2e-timings` (прескаче се док стабло
  не испоручи `syncE2eTimings`), `ui-keys` (уклања кључеве које је `en.json` избацио и, са
  `--rewritten-since=<ref>` — подразумевано `origin/main` — поново ставља у ред енглеске вредности преписане
  од последњег release-а; вредности се преводе у истом покретању преко backend-а подешеног у
  окружењу или у `.env` (`OMNIROUTE_TRANSLATION_*`, читају се само ти кључеви) или преко
  Google механизма. Без backend-а никада не уписује ознаке `__MISSING__`: release профил
  не успева, nightly прескаче кључеве, а `--allow-untranslated` их намерно уписује), `llm-mirrors` и `verify-generated` (након уписа,
  `check:generated-artifacts` и `check:agent-skills-sync` у режиму release морају да прођу; прескачу се у `--check` и када их `--only`
  изостави; неуспех је излаз 2). Корак `changelog` је опциони (`--with-changelog`, само release профил). `--profile=nightly`
  никада не мења тврдњу о верзији. Са `-- --check` не уписује ништа и излази са 1 када би се било која датотека
  променила или када је потребно ручно изменити управљану вредност (наводи оба случаја); излаз 2 при
  инфраструктурном неуспеху. `--json` исписује резултат као JSON. Корак `docker-pulls` сабира
  бројеве преузимања за `diegosouzapw/omniroute` и `cheaperinference/omniroute` на Docker Hub-у и уписује
  форматирану значку у `docs/badges/docker-pulls.json`. Корак се прескаче у `--check`, а
  освежавање наставља са било којом постојећом датотеком значке ако Docker Hub захтев не успе.
- `docs/reference/derived-facts.json` је snapshot чињеница које је користило последње освежавање. Само
  освежавање га уписује. Генератори README SVG-а га читају, а unit тестови у време PR-а пореде
  commit-овану документацију и генерисане датотеке са њим — никада са живим кодом. Једино живо поређење
  у пакету је „release освежавање затвара циклус“ у
  `tests/unit/check-docs-counts-sync.test.ts`: са живим чињеницама, план преписивања освежавања
  примењен у меморији не оставља никакав STRICT drift који није пријављен, а ново планирање не мења ништа.

За локалну репродукцију (локално покретање подразумевано користи `release`):

```bash
npm run check:docs-counts                                       # release: строго, живе чињенице
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # оно на основу чега се оцењује PR функције
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # оно што би release преписао
```

Без разрешивог base-а (без `BASE_SHA`/`BASE_REF`, без локалног `origin/release/v<version>`) локално
`pr` покретање исписује упозорење и прескаче diff уместо да не успе.

### Job: `i18n-ui-coverage`

| Skripta                           | Proverava                                                                                                                                                                                     | Blokira                    |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check-ui-keys-coverage` (inline) | Pokrivenost UI i18n ključeva je ≥ 65%                                                                                                                                                         | Da (u oba režima)          |
| `check:ui-icu`                    | Svaka poruka svakog UI kataloga kompajlira se pomoću `IntlMessageFormat`                                                                                                                      | Da (u oba režima)          |
| `check-ui-value-drift` (inline)   | Prepisana engleska **vrednost** ne ostavlja za sobom zastareli prevod                                                                                                                         | Da (samo u release režimu) |
| `check-new-key-coverage` (inline) | **Novi** engleski ključ preveden je na svakom lokalitetu — marker `__MISSING__:` se odbija                                                                                                    | Da (samo u release režimu) |
| `check-key-completeness` (inline) | Svaki UI katalog (i, uz `--catalog=cli`, svaki CLI katalog) sadrži tačno skup ključeva svog `en.json`; u `pr` režimu, svaki katalog koji je PR izmenio u odnosu na merge bazu                 | Da (u oba režima)          |
| `check-translation-ratio`         | Odnos stvarnih prevoda po lokalitetu (identični engleskom / čuvar mesta / nedostajući, izuzeti iz allowliste) ne sme da premaši `config/quality/i18n-translation-baseline.json` + toleranciju | Da (samo u release režimu) |

Zahteva `fetch-depth: 0` — kontrola odstupanja vrednosti upoređuje `en.json` sa merge bazom.

**Dva režima (od 2026-11-13).** PR funkcionalnosti dodaje ili prepisuje ključeve u `en.json` (i
`bin/cli/locales/en.json`) i ne menja nijedan drugi lokalitet; `check:pr-derived-paths` (posao
`pr-test-policy`, familija `config/quality/derived-paths/translation.json`) obara PR funkcionalnosti koji to
uradi. Ostali lokaliteti se dopunjuju jednom po izdanju pomoću `release:refresh-derived`, koje poziva
`syncUiKeys()` u `scripts/i18n/sync-ui-keys.mjs` (dodaje ključeve koji nedostaju, uklanja odbačene, označava
prevode prepisanog engleskog sa `rewrittenSinceRef`, prevodi), ili tokom talasa prevođenja.
Kontrole čitaju režim iz `scripts/check/lib/gateMode.mjs`: u `pr` režimu (PR-ovi funkcionalnosti,
`merge_group`, `omni-queue/**`) gore navedene kontrole za release režim ispisuju `SKIP reason=pr-mode` i završavaju
sa 0; u `release` režimu (release PR, slanja na `main`, `workflow_dispatch`, lokalna pokretanja) ostaju
stroge kao ranije, a na release PR-u kontrole koje zavise od razlika dobijaju `BASE_REF=origin/main`, pa
procenjuju svaki ključ koji je ciklus dodao ili prepisao. Pregledajte lokalno ishod PR-a funkcionalnosti pomoću
`--mode=pr`.

PR koji i dalje menja kataloge lokaliteta u `pr` režimu (talas prevođenja, osvežavanje izdanja, ispravka
samo prevoda) ne preskače se: `check-key-completeness` proverava svaki katalog koji je izmenio u odnosu na
isti katalog u merge bazi (`scripts/i18n/lib/touched-catalogs.mjs`) i obara se zbog ključa koji je katalog
izgubio, ključa koji `en.json` nema, stvarnog prevoda pretvorenog u marker `__MISSING__:` ili u engleski tekst,
ili vrednosti koja više ne interpolira čuvare mesta/oznake engleskog niza koji PR nije dotakao. Katalog nov u
PR-u mora da sadrži ceo skup ključeva iz `en.json`. Time je za kataloge koje PR menja obuhvaćeno ono što bi
videle kontrole odnosa i pariteta sa CLI-jem.

Jedinični testovi pariteta lokaliteta (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) prate iste režime kroz `tests/_helpers/localeParityMode.ts`: u
`pr` režimu preskaču provere pariteta ključeva i prepuštaju osvežavanju izdanja paritet čuvara mesta
ključeva čiji se engleski promenio od merge baze (svaki ključ kada plitki checkout posla jediničnih testova
ne može da je pročita). Taj pomoćni element je **jedino** odobreno preskakanje uslovljeno režimom:
`check:test-masking` broji `.skip(` i `{ skip: true }`, ali ne i izračunato
`{ skip: "<reason>" }` koje vraća, pa `tests/unit/locale-parity-mode.test.ts` fiksira spisak
testova kojima je dozvoljeno da ga koriste — dodavanje novog testa predstavlja izmenu tog spiska koja podleže
pregledu.

#### `check-ui-value-drift` — kontrola zastarelih prevoda

Otkriva jedinu i18n regresiju koju ostale kontrole strukturno ne mogu da vide: engleska vrednost je
prepisana, a prevodi izvedeni iz _prethodnog_ engleskog ostaju nepromenjeni, pa korisnici koji ne koriste
engleski i dalje čitaju samouvereno sročen, sada netačan tekst.

Ovo je zaista pušteno u rad. `oauthModal.googleOAuthWarning` je prepisan kada je dodat pomoćni element za
Antigravity prijavljivanje (#5203); **39 od 43 lokaliteta** zadržalo je tekst koji operaterima govori da
„kopiraju ceo URL i nalepе ga ispod“ — tok koji se za tog pružaoca ne može završiti. To je ostalo
neprimećeno do #8463 zato što:

- `sync-ui-keys` dopunjava samo ključeve koji **nedostaju**, nikada one koji su **zastareli**;
- `check-ui-keys-coverage` broji _prisustvo_ ključa, pa se zastareli prevod računa kao pokriven;
- `check-translation-drift` prati dokumentacione odraze `docs/i18n/<locale>/**.md` —
  nikada ne čita `src/i18n/messages/*.json`. Pokreće se u poslu `docs-sync-strict`: savetodavno na PR-ovima,
  strogo pri slanju i noću; talas prevođenja osvežava odraze, a ne PR funkcionalnosti.

**Svestan razlika, bez oslanjanja na osnovu.** Upoređuje `en.json` na tački spajanja sa
radnim stablom; za svaki ključ čija se engleska vrednost promenila, svaki lokal koji i dalje
sadrži netaknut prevod je zastareo. Ovo namerno **zamrzava postojeći dug** — razlika ne može
da otkrije iz kog starog engleskog teksta potiče dugogodišnji prevod, pa provera ocenjuje samo
ono što trenutna izmena dotiče. Alternativa (osnovna vrednost heša po ključu) zahtevala bi
generisani fajl od ~600 KB, 3× veći od najveće postojeće osnove, koji bi se menjao pri svakom
i18n PR-u.

Dva načina da se ovo ispuni:

1. ažurirajte pogođene prevode, ili
2. postavite ih na `__MISSING__:<new english>` — runtime tada prikazuje ispravljeni engleski
   tekst (`src/i18n/request.ts::deepMergeFallback`, #7258), a ključ se stavlja u red za prevod.

Ako se **značenje** stringa promenilo, prednost dajte **preimenovanju ključa**: novi ključ ne
može da nasledi zastareli prevod. To je obrazac koji je koristio #8463.

```bash
npm run i18n:check-value-drift          # strogo (ono što CI pokreće)
npm run i18n:check-value-drift:warn     # samo prijavljuje
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Izlazi sa kodom 0 uz `SKIP reason=base-unresolved` kada osnovni katalog ne može da se pročita
(plitki klon bez osnovne reference), po ugledu na `check-openapi-breaking`. Samo režim izdanja:
feature PR prepisuje engleski tekst i tu se zaustavlja; osvežavanje izdanja označava prevode
koje je ostavio iza sebe (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, isti
`findStaleTranslations`).

### Posao: `i18n`

Potpuna matrica i18n provera (jedan posao po lokalu). Ceo posao je savetodavan.

| Skripta                         | Proverava                   | Blokira                                                  |
| ------------------------------- | --------------------------- | -------------------------------------------------------- |
| `validate_translation.py quick` | Potpunost prevoda po lokalu | **Savetodavno** (`continue-on-error: true` za ceo posao) |

### Posao: `pr-test-policy`

Pokreće se samo na zahtevima za spajanje.

| Skripta                | Proverava                                                                                                                                    | Blokira |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `check:pr-test-policy` | PR-ovi koji menjaju produkcioni kod u `src/`, `open-sse/`, `electron/` ili `bin/` moraju da sadrže ili ažuriraju testove (Strogo pravilo #8) | Da      |
| `check:test-masking`   | Izmenjeni test fajlovi ne smanjuju ukupan broj provera niti dodaju tautologije `assert.ok(true)`                                             | Da      |
| `check:pr-evidence`    | Telo PR-a navodi dokaze iz testova/VPS-a za izmenu (mehanizuje Strogo pravilo #18 pretragom teksta PR-a — krhko, pogledati Backlog)          | Da      |

### Posao: `test-vitest`

Pokreće se nakon `build`. Blokira spajanje u slučaju neuspeha.

| Paket            | Proverava                                              | Blokira                                                                                                                     |
| ---------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 alata), autoCombo, keš — vitest runner | Da                                                                                                                          |
| `test:vitest:ui` | Testove UI komponenti — vitest runner                  | **Blokira** — postojeći neuspešni testovi izričito su isključeni u `vitest.config.ts`; novi neuspešni testovi obaraju posao |

### Posao: `test-doc-pinned`

Pokreće se na zahtevu za spajanje bez koda koji menja dokumente ili kataloge poruka
(`code != 'true'` i `docs == 'true'` ili `i18n == 'true'`). Blokira spajanje u slučaju neuspeha
(uslov prihvatanja `pr-without-code`, koji odražava `if` uslov ovog posla).

Takav PR preskače jedinične, Vitest i integracione poslove, ali neki testovi čitaju dokument ili
katalog kao fajl (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Do 2026-11-28 pokretali su se samo u grupi omni-queue, gde je
docs PR koji bi pokvario jedan od njih obarao celu grupu.

| Skripta                                       | Radnja                                                                                                                                  |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Navodi praćene test fajlove koji imenuju promenjeni dokument ili katalog, ili direktorijum koji ga sadrži                               |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Pokreće tu listu komandama iz `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` i `test:vitest:ui`, učitanim iz `package.json` |

Promenjeni fajlovi čitaju se iz merge commita zahteva za spajanje, poređenjem prvog roditelja sa
merge commitom (`git diff --name-only --no-renames HEAD^1 HEAD`): ono što PR menja povrh osnovnog
vrha, sa obe putanje kod preimenovanja. Posao ne imenuje SHA događaja i ništa ne preuzima, a
neuspešan je ako checkout nije merge sa dva roditelja.

Test imenuje fajl literalom putanje, importom (relativnim ili kroz alijase `@/` i
`@omniroute/open-sse/`), ili šablonom sa interpolacijom čiji se statički direktorijum računa
(`docs/i18n/${locale}/...` imenuje `docs/i18n`). Prati se jedan nivo pomoćnih modula:
ne-testni modul unutar `tests/` ili `scripts/` koji imenuje promenjeni fajl vezuje svaki test
koji ga importuje ili imenuje njegovu putanju. Izbor je namerno skloniji pokretanju testa.
Fajl koji ne prikuplja nijedan paket ovog posla (e2e specifikacija, test podpaketa) navodi se u
sažetku posla i ne pokreće se.

Празан избор завршава посао пре било какве инсталације. Када се у разлици налази код, посао прескаче: послови unit, Vitest и integration покрећу сваки тест.

Оно што избор и даље не може да уочи, па се зато и даље покреће само у пакетном режиму:

- документ до ког се долази кроз два или више помоћних модула (помоћни модул помоћног модула);
- документ који чита скрипта коју тест покреће без навођења путање до скрипте као литерала,
  или модул унутар `src/` или `open-sse/` који тест увози.

### Ноћни токови рада (заказани, информативни)

Они се покрећу према cron распореду (и путем `workflow_dispatch`), никада на PR-овима. Сви су информативни.

| Ток рада               | Провера                                                                                                                                                             | Блокирање        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `nightly-property`     | property тестови fast-check-а са насумичним seed-ом + великим бројем покретања                                                                                      | **Информативно** |
| `nightly-resilience`   | провера раста heap-а, chaos убризгавање грешака, k6 оптерећење/тест издржљивости                                                                                    | **Информативно** |
| `nightly-llm-security` | promptfoo заштита од injection-а (block режим) + garak probe-ови (прескаче се без тајне провајдера)                                                                 | **Информативно** |
| `nightly-schemathesis` | fuzzing OpenAPI уговора (schemathesis) у односу на активни OmniRoute помоћу `docs/openapi.yaml` — открива кршења спецификације / необрађене грешке 500 (Фаза 8 B.4) | **Информативно** |
| `nightly-mutation`     | Stryker резултат mutation тестирања у брзој јединичној стази — преживели мутанти откривају слабе assert-ове                                                         | **Информативно** |
| `nightly-compat`       | матрица компатибилности Node engine-а кроз подржане опсеге `engines.node`                                                                                           | **Информативно** |

Основне вредности перформанси (heap, TTFB, време изградње) се бележе, али не постављају услов за пролаз: погледајте [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Фаза брзине (2026-08-30 → в4.0 LTS): свака основна линија олабављена за 20%

Одлука власника (2026-08-30): до модуларизације в4.0, брзина испоруке је важнија од задржавања линије дуга. Сваки** нумерички** базна линија рацхет је олабављена за 20% у једном пролазу који се може прегледати, а фаза је декларисана у `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Шта се променило                                                                                                                                                                       | Где                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — ниже је боље броји × 1.2, проценти већи је бољи ÷ 1.2 (задржан праг покривености 60, `eslintErrors` остаје 0, `eslintWarnings` 0 → 20% броја замрзнутих супресија) | `quality-baseline.json` (`_relax_velocity_2026_08_30` белешке се наводе сваки пре → после)             |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                       | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, свака `frozen[*]` / `testFrozen[*]` линија цап × 1.2                                                                                                                 | `file-size-baseline.json`                                                                              |
| по фајлу / по-ТС-коду броји × 1.2                                                                                                                                                      | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                    | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` постаје саветодавна док `_policy.requireTighten === false`                                                                                                         | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| ноћне `bank-ratchet-shrinks` паузе (то би смањило мерено смањење и поништило простор за главу)                                                                                         | `.github/workflows/nightly-release-green.yml`                                                          |

Листе дозвољених (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) су** не** буџета и нису дирали. капије политике Pass/fail (тајне, SQL правила, docs/env уговор, и18н паритет, јединични тестови) су непромењене — црвени тест је и даље црвени тест.

**Алати**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — једнократно опуштање (`scripts/quality/relax-baselines.mjs`); одбија да се кандидује два пута са истом нотом.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — мери сваку нумеричку капију на начин на који то ради CI и штампа преостали простор за главу по капији (`scripts/quality/baseline-headroom.mjs`). Ноћни `baseline-headroom` посао објављује табелу у резимеу покретања тока посла и отпрема свој JSON/Markdown извештај као `baseline-headroom-<run_id>`, који се чува 90 дана. Упозоравајући и критични редови идентификују капије унутар 10% њихове границе или већ изнад ње. Прегледајте ове извештаје као рано упозорење за буџете који се троше; прегледајте `_rebaseline_*` белешке увредљиве капије. Посао више не ствара или ажурира трајни проблем; #12149 чува ранију историју извештаја.

**Режим новог кода (Цлеан-ас-Иоу-Цоде) — од 2026-08-30, PR само брза путања**

На `pull_request` догађајима `quality.yml` преноси `--base-ref <PR base SHA>` на `check:file-size`, `check:complexity-ratchets` и `check:dead-code`. За `check:complexity-ratchets` и `check:dead-code` капија упоређује HEAD са базом спајања** ограничено на датотеке које је PR додирнуо** (`scripts/check/newCodeMode.mjs`: база спајања је материјализована у `git worktree` за одбацивање , ESLint/knip се покреће тамо и на HEAD, бројеви по датотеци се разликују):

- **блокирање** — PR додао кршења cyclomatic/cognitive или мртве извозе у датотеке које је променио (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` у дневнику);
- **саветодавни** — глобални тотал наспрам замрзнуте основне линије. Наслеђени дрифт никада не црвени невиног PR; дрифт се поново замрзава при усаглашавању ослобађања и прати га задатак за хлађење.

`check:file-size` користи основну референцу под сопственим условима (`scripts/check/check-file-size.mjs`, #8522): проверава сваки изворни и тестни фајл у стаблу, чита сваки број линија у PR бази помоћу `git show`, и не успева у фајлу само када пређе већи од свог основног плафона (`frozen` / `testFrozen`, или `cap` / `testCap` за основну величину датотеке). Фајл који је већ лебдио на бази стога никада не црвени невини PR.

`check:boundary:ratchet` примењује исто правило на свој појединачни број (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): на PR догађајима и `quality.yml` брза капија и `ci.yml` линт посао пролазе PR базу SHA, основно урезивање се мери из `git archive` експорта, а PR не успева само када његов `open-sse → src` број ивица премаши већи од `metrics.boundaryOpenSseToSrc` и броја на бази. Померање базе изнад плафона је пријављено (`base drift herdado`), али никада не црвени невини PR; пусх → маин задржава апсолутни плафон, а нерешива база SHA се враћа на њега са упозорењем. У случају релативног неуспеха, капија наводи до десет увозних ивица које су одсутне из базе као `[boundary] new edge: <from> → <to>` пре пресуде и извештава колико их је изостављено. У GitHub акцијама, свака наведена ивица такође производи напомену о грешци, повезану са датотеком за увоз када се њена путања уклапа у ограничење приказа од 200 знакова и не садржи застарели маркер наредбе `##[` тока посла.

Кандидат омни-реда (потисак на `omni-queue/**`, погледајте [OMNI_QUEUE.мд](../ops/OMNI_QUEUE.md) ) добија исти третман као захтев за повлачење: оба тока посла прослеђују базу кандидата (`needs.changes.outputs.candidateBase`) као `--base-ref`, а `check:ts7-diagnostics-ratchet` се такође покреће против ње. За две капије новог кода основа за поређење је да сам SHA, а не први родитељ врхунског урезивања спајања, тако да се оцењује сваки захтев за повлачење групе.

`workflow_dispatch` се покреће, зелено отпуштање и ноћни задатак за главу немају PR базу и задржавају апсолутно (глобално) поређење. Покривеност, дуплирање и покривеност типа за сада остају глобални (њихови алати не производе јефтино разлику по фајлу) — кандидати за исти третман.

**Затварање фазе на в4.0 (LTS = чвршће него раније, а не "вратак у нормалу")**

1. На чистом `release/v4.0.0` савету: `npm run quality:headroom --json` за запис, затим `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, зкф , `check:dead-code --update` `--update` сваке капије — проверу типа свака основна линија пада на измерену вредност.
2. Избришите `_policy` из `quality-baseline.json` (поновно активирајте `--require-tighten` и ноћно банкарство), вратите `THRESHOLD = 36` (или виши) у `check-openapi-coverage.mjs`.
3. Затегните преко мереног где се модуларизација исплатила: величина датотеке `cap` се враћа на 1000 (или 800), спратови покривености + 5, мртви извози 0 за модуларизоване пакете.

## Основна вредност ratchet-а (`quality-baseline.json`)

Механизам ratchet-а (`scripts/quality/check-quality-ratchet.mjs`) чита `quality-baseline.json`
и упоређује га са свеже прикупљеним `quality-metrics.json`. Свака метрика која назадује
више од свог епсилона доводи до неуспешне изградње. У `ci.yml` механизам се покреће два пута,
над међусобно неповезаним деловима основне вредности: `--only coverage.` у `test-coverage` и
`--except coverage.` у `quality-gate` (погледајте
[Провера ratchet-а покривености се покреће у `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Тренутно праћене метрике:

| Метрика               | Смер   | Значење                               |
| --------------------- | ------ | ------------------------------------- |
| `eslintWarnings`      | `down` | Број ESLint упозорења не сме да расте |
| `coverage.statements` | `up`   | Покривеност наредби не сме да опадне  |
| `coverage.lines`      | `up`   | Покривеност линија не сме да опадне   |
| `coverage.functions`  | `up`   | Покривеност функција не сме да опадне |
| `coverage.branches`   | `up`   | Покривеност грана не сме да опадне    |

Да бисте ажурирали основну вредност након стварног побољшања:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Опција `--update` уписује тренутно измерене вредности у `quality-baseline.json`.
Евидентирање побољшања је посао за издање или ноћно покретање, а не за функционални PR:
`--require-tighten` (Фаза 6A.5) доводи до неуспешне провере за неевидентирано побољшање само
у режиму издања (push, schedule, PR за издање, локална покретања). У функционалном PR-у
(режим капије `pr`) исписује побољшање као информацију и успешно пролази; назадовање доводи
до неуспешне провере у оба режима. Током фазе убрзања ово је свуда само саветодавно
(`_policy.requireTighten: false`). Погледајте
[Генерисане датотеке и изведене основне вредности уписане при издању](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: учесталост освежавања и ручно покретање

**Опсег.** На захтеву за повлачење (`CODEQL_RATCHET_SCOPE: auto` у `ci.yml` → `quality-gate` и
`quality.yml` → `lint-guard`) капија процењује шта PR уводи: отворена CodeQL упозорења из
сопствене анализе PR-а (`refs/pull/N/head`, на вршној ревизији) чији број упозорења није
отворен на основној грани. Провера није успешна само када PR уведе најмање једно упозорење
и када број на основи плус уведена упозорења пређе `metrics.codeqlAlerts.value`. Чека до
`CODEQL_RATCHET_WAIT_SECONDS` (900 у оба тока рада; `--wait` има предност над овом вредношћу),
проверавајући сваких 60 s да ли је анализа врха доступна. Грешка 5xx се поново покушава
једном. Ако анализа не постоји или дође до друге API грешке, прелази се на опсег издања
описан у наставку и то се наводи у дневнику. Када је број на основи већ изнад горње границе,
PR опсег исписује напомену `::warning` („release over the CodeQL ceiling: N > M“) на PR
провери, али не доводи до неуспеха PR-а. Процену PR-а можете локално поновити помоћу
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Где опсег издања блокира.** Опсег издања упоређује отворена упозорења подразумеване гране
са горњом границом. Блокира само слања на `main`: `ci.yml` и `quality.yml` се при слању
покрећу само за `main` и `omni-queue/**`, корак има `continue-on-error` за кандидата из
omni-queue-а, а Release-Green га бележи као ставку DRIFT, која никада не отвара base-red.
Зато пре гране `main` прекорачење горње границе у опсегу издања ништа не блокира: два PR-а
који сваки додају по једно упозорење на основу са 5 оба пролазе, а издање стиже до 7 без
црвене провере, само са напоменом `::warning` на каснијим PR-овима. Опциона команда
`validate-release-green.mjs --codeql-hard` (подразумевано искључена; одлука власника)
чини измерени број изнад горње границе тврдом грешком, па отвара проблем base-red који
задржава спајања. Прескочено мерење остаје DRIFT. Њено укључивање у
`nightly-release-green.yml` такође захтева `security-events: read` и `GH_TOKEN` у кораку
за валидацију. Без њих ratchet прескаче мерење, а ставка пријављује „not measured“.

Опсег издања чита **стање репозиторијума, освежено по распореду — не за сваки PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` пријављује
`state: configured`, `schedule: weekly`: GitHub-ово скенирање default-setup, а не анализа
при сваком слању. Последица: након спајања PR-а који **исправља** упозорења, опсег издања
наставља да чита стари, већи број све док се не покрене следеће планирано скенирање.
Отворени PR-ови се процењују у PR опсегу, па их застарели број издања више не доводи до
неуспеха.

**Ручно освежавање**: `gh workflow run codeql.yml --ref release/vX.Y.Z` поново покреће
анализу и објављује упозорења у року од неколико минута. Прво прочитајте
`.github/workflows/codeql.yml` — његово заглавље објашњава да је ограничен само на
`workflow_dispatch` **зато што је у сукобу са GitHub-овим „default setup“**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`).
Враћање окидача `push`/`pull_request`/`schedule` захтева **прву радњу власника**:
Settings → Code security → CodeQL: Default → Advanced. Немојте додавати окидач `schedule:`
без тог пребацивања — то ће само производити неуспешна покретања.

**Затегните основну вредност након смањења броја** — `node scripts/check/check-codeql-ratchet.mjs
--update` уписује нови измерени број у `quality-baseline.json` →
`metrics.codeqlAlerts.value`, тако да ratchet не дозволи нечујно назадовање на стару горњу
границу. Пример (2026-09-02/03): PR #12502 је исправио 7 стварних упозорења
(13 → 6 измерених отворених); PR #12530 је затегнуо замрзнуту основну вредност са 11 → 6
да би јој одговарала; преосталих 6 је затим одбачено уз образложење за свако упозорење,
све до 0 отворених.

**Одбацивање је одлука оператера (Строго правило #14)** — никада не одбацујте CodeQL
упозорење без бележења техничког образложења у коментару одбацивања: `won't fix` за захтев
узводног протокола, `used in tests` за тестну фикстуру, `false positive` за sanitizer који
CodeQL не може да види (пример: `docs/security/ERROR_SANITIZATION.md`).

---

## Правила поновног покретања тестова (WS5.4, v3.8.49)

Поновно покретање се одређује по покретачу, а не као глобално правило за све — глобално
поновно покретање претвара стварне регресије у невидљиве случајне грешке:

| Покретач         | Правила                                                                                                                                         | Зашто                                                                                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` само у CI-ју, са `trace: on-first-retry`                                                                                           | Тајминг прегледача/мреже је заиста недетерминистички; свако поновно покретање са трагом претвара случајну грешку у артефакт који се може дијагностиковати |
| Vitest           | БЕЗ глобалног поновног покретања. Доказано нестабилан тест добија експлицитно поновно покретање по тесту (видљиво у разлици, прегледано у PR-у) | Листа изолованих тестова остаје у репозиторијуму, никада није скривена                                                                                    |
| node:test (unit) | НИКАДА без поновног покретања                                                                                                                   | Нестабилан јединични тест је грешка у тесту — поправите га, немојте га поново покретати                                                                   |

Циљни SLO-ови када телеметрија случајних грешака буде доступна (WS5.2/5.3): <1% случајних грешака по тесту
(праг „поправити одмах“), ≥95% успешних пролаза по цевоводу. Референтне вредности из индустрије —
поново их калибришите на основу сопствених мерења.

## Одступање чегртаљке на нивоу издања (WS5.5, v3.8.49)

Када чегртаљка (величина датотеке, сложеност, eslint упозорења) назадује на ЧИСТОМ врху издања
— тј. КОМБИНАЦИЈА спајања изазива назадовање, а ниједан појединачни PR не репродукује
регресију на сопственој грани — исправка припада **капетану издања, једнократно, на
грани издања**: предност дати издвајању/рефакторисању; поновно постављање основне вредности дозволити само уз документовани
унос образложења. Никада не пребацујте комбиновано одступање на PR сарадника и никада
не постављајте основну вредност поново за сваки PR (то скрива стварне регресије). Прво утврдите разлику: репродукујте
неуспех на чистом врху у пробном радном стаблу пре него што претпоставите да га је ваш PR изазвао.

## Генерисане датотеке и изведене основне вредности (уписују се приликом објављивања)

План за 2026-11-13 („изведени бројеви и текстови решавају се само приликом објављивања“): PR са функцијом мења
**извор** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, каталог вештина,
каталог бесплатног нивоа, нову e2e спецификацију. Он не регенерише датотеке израчунате из тог
извора и не уписује измерено побољшање у основну вредност. Те датотеке се преписују једном, помоћу
освежавања објављивања (`release:refresh-derived`) или ноћног PR-а за освежавање. Пре овога, сваки
PR који је био у истој групи носио је сопствену регенерисану копију и долазило је до конфликта при
следећем спајању (2026-11-13: 30 од 321 отвореног PR-а преписало је
`PROVIDER_REFERENCE.md`, а 26–28 их је преписало дијаграме у README-у).

**Заштита.** `check:pr-derived-paths` (посао `pr-test-policy`) обара PR са функцијом који додирује
датотеку из породице наведене у `config/quality/derived-paths/`:

| Породица    | Датотеке                                                                                                                                                                                                                                                           | Преписује их                                                                                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; дванаест генерисаних SVG-ова README-а; `skills/*/references/**`; датотеке `SKILL.md` које немају прилагођени блок | `release:refresh-derived` (чињенице, docker-pulls), `node scripts/release/reach-facts.mjs` (ноћно), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                  | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                      |

Аутори (`release/v*`, `chore/derived-*` и `chore/bank-ratchet-*` за основне вредности) су изузети; изузет је и
PR који мења само једну породицу и њене пратеће датотеке (за `generated`: скрипте генератора, њихове
тестове, улазе за вештине агента — `src/shared/constants/agentSkills.ts`, ручно написану документацију у
`skills/**`, `docs/openapi.yaml` — и `changelog.d/**`), нпр. промена распореда hero секције са њеним регенерисаним SVG-ом,
или исправка вештине чији тест чита регенерисане датотеке `SKILL.md`. `SKILL.md` са
ручнo написаним блоком `<!-- skill:custom-start -->` није део породице: његов прилагођени блок остаје
изменљив поред функције.

Чишћење сирочади се такође не процењује по породицама: PR може да обрише `docs/i18n/<locale>/<doc>`
када је основа за спајање имала тај одраз, а `<doc>` више не постоји у глави PR-а, и може да измени
`.i18n-state.json` само да би уклонио такве документе из `sources`. Заштита наводи те датотеке под
`orphan-cleanup`. Брисање одраза документа који и даље постоји остаје прекршај: ниједан други
процес не прати то стање, а одрази `llm.txt` и `CHANGELOG.md` имају сопствене ауторе.

**Провере, по режиму капије** (`scripts/check/lib/gateMode.mjs`; помоћни модул
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                                                  | `pr` (feature PR, queue batch)                                                                                                                                                                      |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | свака вештина мора да буде једнака излазу генератора                                                           | само вештине чији генерисани текст (изван прилагођеног блока) или `references/` PR мењају; у супротном `SKIP reason=pr-mode`                                                                        |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | сваки SVG мора да буде једнак оном који генерише генератор; свака спецификација мора да има ставку са мерењима | само артефакти које PR мења; остали `SKIP reason=pr-mode`; без основне ревизије → сваки артефакт се процењује (безбедно при отказу)                                                                 |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | сваки SVG                                                                                                      | само SVG који PR мења, када је основа разрешива; `test-unit`-ов плитки PR checkout нема основу, па тест тамо прескаче уз `SKIP reason=base-unresolved`, а `check:generated-artifacts` врши поређење |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | свака спецификација мора да има ставку                                                                         | исто правило као за SVG тестове (нова спецификација се покреће са средњом тежином)                                                                                                                  |
| `check-quality-ratchet.mjs --require-tighten`                               | непохрањено побољшање доводи до неуспеха (осим ако је `_policy`)                                               | побољшање се пријављује, али никада не доводи до неуспеха; регресија и даље доводи до неуспеха                                                                                                      |

Режим објављивања задржава резултате, излазне кодове и поруке које су ове провере имале пре раздвајања; додаје се највише један ред са навођењем разрешеног режима (`[agent-skills-sync] mode=release (auto: local run)`). Тестови се прескачу преко опције `{ skip: releaseOnlyUnlessTouched(...) }` за node:test, коју `check:test-masking` наводи у блоку само за извештавање (она није ни `.skip(` ни `{ skip: true }`, па се не рачуна као строго прескакање). `check:generated-artifacts` се покреће тамо где је основа разрешива: у послу `lint` (`fetch-depth: 0`), одмах након `check:agent-skills-sync`. Локално, `npm run check:generated-artifacts -- --mode=pr` приказује шта тај корак процењује у PR-у. Унакрсна провера укупног броја добављача у оквиру `check:docs-counts` („Provider reference total (doc vs live modules)“) део је провере бројева и прати сопствене режиме те провере.

Намерно нису део ниједне групе: датотеке смерница о којима одлучују људи (`gate-manifest.json`, спискови дозвољених ставки, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) и горње границе које PR за функционалност можда мора да мења заједно са кодом (ставке метрика у `quality-baseline.json`, основне вредности за проверу типова, величину датотека и сложеност, `eslint-suppressions.json` — које се скраћују покретањем ESLint-а у pre-commit фази када PR исправи замрзнуту повреду). `src/i18n/routeNamespaces.generated.json` је такође генерисана датотека, али остаје у PR-овима за функционалности: апликација је увози током извршавања, па не може да чека освежавање.

## Бележење смањења чегртаљке — смер наниже (#8584)

Чегртаљка је само напола аутоматска, и то погрешна половина. **Повећање** ограничења је
ручна измена JSON-а која траје десет секунди и најбржи је начин да се одблокира неуспели PR.
**Смањење** захтева да неко покрене `--update` и комитује резултат — а док
задатак `bank-ratchet-shrinks` није уведен, ниједан ток рада га није покретао. Измерена последица
(2026-07-25): 18 замрзнутих датотека већ је било на ограничењу од 800 редова за нове датотеке или испод њега, а најгори
случај био је 132× (`src/shared/validation/schemas.ts`, 19 редова са ограничењем од 2,523);
горња граница сложености порасла је `1794 → 2169` кроз ~37 напомена о поновном постављању основне вредности, уз тачно једно
смањење (−1); а „пооштрити помоћу `--update` у следећем циклусу“ написано је 31 пут и испоштовано
једном. Ограничење које надживи кôд због којег је уведено неприметно претвара свако завршено
разлагање у дозволу за раст ономе ко следећи буде уређивао датотеку.

`nightly-release-green.yml` → задатак **`bank-ratchet-shrinks`** затвара ту петљу:

|               |                                                                                                                  |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| Покреће се на | `schedule` (3×/дан) + `workflow_dispatch` — намерно **не** на `push`                                             |
| Мери          | највиши `release/vX.Y.Z`, са истим разрешавањем + заштитом од убацивања као `release-green`                      |
| Уписује       | `check:file-size --update` и `check:complexity-ratchets --update` (оба по конструкцији дозвољавају само смањење) |
| Проверава     | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                         |
| Испоручује    | један увек ажуран PR према грани издања — принудно ажуриран, без стварања нежељене буке                          |

Бележење се обавља групно, уместо при сваком слању измена, јер нема захтев у погледу кашњења (смањење
забележено у року од 8 сати је прихватљиво), док би покретање при сваком спајању више пута поново изградило PR грану
током кампања спајања и сваки пут платило цену потпуног ESLint пролаза. Откривање остаје при
слању измена (`release-green`); само се бележење обавља групно.

### Безбедносни проверивач

Задатак без надзора уписује у основне вредности, па `verify-ratchet-bank.mjs` то чини
прихватљивим. Он пореди стабло после `--update` са `HEAD` и **прекида задатак
пре него што било који комит постоји** — без отварања PR-а — осим ако је свака измена једна од следећих:

- нумерички унос `frozen` / `testFrozen` је **смањен** или **уклоњен**
- `complexity-baseline.json` → `count` је **смањен**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` је **смањен**

Све остало доводи до неуспеха: повећање броја, додавање уноса, мењање `cap`/`testCap` или
брисање/преписивање напомене `_rebaseline_*` (те напомене су ревизијски траг који објашњава зашто свака
горња граница постоји и чувају се унутар истог објекта `frozen` као и уноси датотека).
Бот који би могао да повећа ограничење био би строго гори од постојећег стања. Заштита од регресије:
`tests/unit/verify-ratchet-bank.test.ts`.

Задатак никада не шаље измене у `release/*` — човек спаја PR, тако да погрешно мерење
не може бити прихваћено без прегледа.

## Политика листе дозвољених

Свака капија која не може да пропадне на већ постојећим кршењима користи замрзнуту листу дозвољених (нпр. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Политика је:

**Поправите основни узрок; користите листу дозвољених само када је кршење већ постојеће и не може се поправити у истом PR.**

Када додајете унос на листу дозвољених:

1. Укључите коментар са образложењем.
2. Наведите проблем праћења (нпр. `// #3498 — Phase 2 feature, not yet implemented`).
3. Уклоните унос у истом PR у који поправља кршење — Застарели унос који више не потискује активно кршење је сам по себи дефект (6А.3 застарела примена ће пропасти капију на напуштеном уносу листе дозвољених када се једном имплементира).

Уради** не** додајте уносе на листи дозвољених да би тестови прошли брже. Зелена капија са растућом листом дозвољених је лажан осећај квалитета.

### Када капија пропадне на твојој PR

1. **Пажљиво прочитајте излаз капије** — вам говори тачно која датотека или симбол је прекршио правило.
2. **Исправите кршење** — већина капија су детерминистичке провере система датотека које пролазе чим је код тачан.
3. **Ако је повреда већ постојећа** (тј. нисте га увели, али га капија сада покрива): додајте унос на листи дозвољених са коментаром оправдања и проблемом праћења.
4. **Ако је капија чегртаљка** (покривеност, ESLint упозорења, дуплирање, сложеност): ваша промена је погоршала метрику. Решите основни проблем или (ретко) покрените `npm run quality:ratchet -- --update` ако је промена намерна и деградација метрике је прихватљива — али документирајте зашто у опису PR.
5. **Саветодавне капије** (`continue-on-error: true`) су информативни — они не блокирају спајање већ се појављују у CI резимеу. Свеједно их поправи.

---

## Додавање нове контроле

1. Направите `scripts/check/check-<name>.mjs` (или `.ts`). Контроле политика завршавају се кодом 0/1.
   Запорне контроле уписују метрику у `quality-metrics.json` преко `collect-metrics.mjs`.
2. Додајте `"check:<name>": "node scripts/check/check-<name>.mjs"` у `package.json`.
3. Повежите је у `.github/workflows/ci.yml` у оквиру одговарајућег посла
   (политика → `lint` или `docs-sync-strict`; запорна контрола → `quality-gate`).
4. Ако има листу дозвољених изузетака, примените `reportStaleEntries()` из
   `scripts/check/lib/allowlist.mjs` како би се застареле ставке аутоматски откривале.
5. Напишите тест у `tests/unit/build/` који покрива логику откривања те контроле.
6. Ажурирајте овај документ (додајте ред у одговарајућу табелу послова).

---

## Алатке за агенте: LSP-in-the-loop (опционо)

Поред CI контрола, OmniRoute испоручује **опциони** `agent-lsp` оквир
(пројектни `.mcp.json`, Фаза 7, задатак 15). Направите `.mcp.json`
како бисте агентима за програмирање изложили TypeScript језички сервер, тако да разреше симболе /
дијагностику **пре** писања кода — пратећи механизам за компајлирање пре изношења тврдњи уз
`typecheck:core`, који отклања грешке „измишљених симбола“ на самом извору. Намерно се
не учитава аутоматски (ви бирате и проверавате MCP↔LSP мост); неисправна ставка само бележи
грешку при повезивању и никада не прекида сесије.

---

## Беклог рационализације (ROI преглед — Фаза 9 Талас 3)

Овај инвентар је усаглашен са `ci.yml` 2026-06-17. Претходна верзија је изостављала
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`. ROI преглед усаглашеног скупа
идентификовао је следеће кандидате за рационализацију. **Спајања су механичке CI
измене; прекидања/уклањања су одлуке о политици резервисане за оператера.** Ништа од
наведеног још није примењено.

**Такође недокументовано изнад** (саветодавно, слаб сигнал): посао `docs-lint`
(markdownlint + Vale, цео посао има `continue-on-error`) и самостални токови рада скенера
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` се налази у
`quality-baseline.json`, али није повезан са блокирајућим ратцхетом у `ci.yml` — метрика
је тренутно напуштена.

### Спајање / уклањање дупликата (механичко, мањи ризик)

Сваки кандидат је проверен у односу на живо стање гејта 2026-06-17 (веруј, али провери);
испоставило се да неколико „очигледних“ спајања прикрива дуг и да **нису** чисте замене
без додатних измена.

- **`check:docs-sync` се покреће два пута** — самостално у послу `lint`, а затим поново унутар `check:docs-all` (`docs-sync-strict`) и husky pre-commit hook-а. ✅ **ЗАВРШЕНО** — самостално позивање из `lint` уклоњено.
- **Скенирање CVE-ова** — ❌ **НИЈЕ чисто спајање.** `audit:deps` блокира савете високог и критичног нивоа (у покретањима која нису PR и у pull request-овима који мењају манифест зависности) и непотпуне ревизије кроз свих пет lockfile-ова. `check:vuln-ratchet` (osv) пада на _регресији_ у односу на baseline у репозиторијуму и одбија мерења која недостају када су обавезна. Задржати оба како би се очували фиксни npm праг озбиљности, независне потврде ревизије пакета и OSV провера baseline-а.

### Изузеци за савете о зависностима

`config/quality/dependency-audit-exceptions.json` садржи савете које `audit:deps` и
`check:vuln-ratchet` изузимају док исправка не може да буде испоручена
(`scripts/lib/dependency-audit-exceptions.mjs`).
Ставка наводи један пакет испод једне верзије, GHSA идентификаторе које покрива, dev родитеље
којима је дозвољено да га захтевају, `expiresAt`, тикет за праћење и разлог. Ставка се примењује само док:

- свака копија пакета испод исправке у том lockfile-у има `dev: true` и захтевају је само
  наведени dev родитељи (production путања доводи до пада гејта);
- савет је наведен и није критичан (нови или критични савет и даље блокира);
- није истекла, а најновија издања у `retireWhenLatest` још увек не зависе од
  исправљене главне верзије.

Додавање или проширивање ставке је одлука власника. Тренутна ставка: `tar` испод 8.0.0 (#21921).

- **Откривање циклуса** — ✅ **ЗАВРШЕНО** (#15159 G-01/G-02). Стари текст овде је називао `check:cycles` „зеленим, курираним“ гејтом и оправдавао његово задржавање као блокирајућег зато што је `check:circular-deps` (dpdm) пријављивао 91 циклус. Та зелена боја била је **лажно позитивна**: `check:cycles` је скенирао 5 поддиректоријума (450 датотека), препознавао само статичке `import|export … from` конструкције и изостављао сваки `@/` и `@omniroute/open-sse/` спецификатор, па није могао да види циклусе са динамичким увозом и alias-има који су доминирали у репозиторијуму. Исправљено: гејт сада пролази кроз `src` + `open-sse` (5023 датотеке), прикупља спецификаторе из TypeScript AST-а (тако да се `import("…")` рачуна, а `typeof import("…")` на позицији типа не рачуна) и разрешава `paths` из tsconfig-а. Проналази **14** циклуса, а не 0. Пошто 14 постојећих циклуса не може да се поправи у PR-у за гејт, `check:cycles` је сада **ратцхет** (`--ratchet`, горња граница `metrics.cycles.value = 14` у `quality-baseline.json`, `direction: down`) — блокира сваку _регресију_, а број може само да се смањује. CI покреће `npm run check:cycles:ratchet`. Смањивање броја циклуса иде заједно са **A-01**. `check:circular-deps` (dpdm) остаје саветодавно као шири други увид.
- **Сложеност** — ✅ **ЗАВРШЕНО** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): један ESLint пролаз, бројање по ruleId-у тако да цикломатски и max-lines baseline-и остану независни; појединачни `check:complexity` / `check:cognitive-complexity` остају за локално `--update`.
- **`/api` спречавање халуцинација** — ✅ **ЗАВРШЕНО** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): један FS инвентар директоријума `src/app/api`, openapi-routes + docs-symbols и даље извештавају независно; појединачне провере остају за локална покретања.
- **`check:node-runtime` се покреће у 11 послова** — ⚠️ **низак ROI.** Сваки је засебан runner, а провера траје краће од 1 s; укупна уштеда је око 10 s, уз губитак јефтине заштите по послу. Није вредно промена.
- **`typecheck:noimplicit:core` у CI lint-у** — ✅ **уклоњено из посла lint** (било је саветодавно са `continue-on-error`); блокирајућу површину типова чине `typecheck:core` + `check:type-coverage`. Локална скрипта је задржана.

### Прекинути / одлучити (политика оператера)

- `check:openapi-security-tiers` (саветодавно) — ❌ **Не може се чисто активирати као блокирајуће.** Завршава се са 0, али упозорава да неколико `traffic-inspector` рута под `LOCAL_ONLY_API_PREFIXES` немају напомену `x-loopback-only: true`. Спровођење захтева да се те напомене прво додају у `openapi.yaml`.
- `typecheck:noimplicit:core` (саветодавно) — у великој мери га обухвата блокирајући `check:type-coverage` ratchet. Претворити га у ratchet или уклонити други, редундантни `tsc` пролаз.
- `test:vitest:ui` (сада **блокирајуће**) — постојећи падови су изричито изузети у `vitest.config.ts` коментарима за праћење `// #8618`; нови падови обарају посао.
- `check:secrets` (gitleaks, блокирајући ratchet замрзнут на 3 документована лажно позитивна резултата) — додати 3 у allowlist да би се број свео на 0 или га деградирати у саветодавну проверу. Преклапа се са GitHub изворним скенирањем тајни + `check:public-creds`.
- `check:pr-evidence` (блокирајуће, претражује текст PR тела) — висок ризик од лажно позитивних резултата; његово уклањање слаби спровођење Тврдог правила #18, па је ово стварна одлука о политици.
- `semgrep` (самостално саветодавно) — преклапа се са CodeQL-ом за OWASP фамилије; повезати његов baseline са ratchet-ом или га уклонити.

## Повезана документација

- Ланац снабдевања (провенијенција, SBOM, Триви, Сцорецард): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — капија паритета скупа кључева

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, посао `i18n-ui-coverage`). Упоређује скуп кључева листа за сваки `src/i18n/messages/<locale>.json` са `en.json` и не успева на било ком одсутном или додатном листу, без обзира на то када је кључ додат. `__MISSING__:` чувари места се рачунају као присутни (њихов садржај је посао капије за однос). То је апсолутна допуна две diff-based/percentage капије: `check-ui-keys-coverage` намеће 80% под по локалу (43 одсутна кључа од ~ 13,000 и даље читају 99,7%) и `check-new-key-coverage` процењује само кључеве које PR додаје у `en.json`. Група локализације се генерише из `en.json` -а дана када је његова грана пресечена и преводи се данима док база наставља да додаје кључеве; сама група PR не додаје никакав кључ, тако да су оба брата и сестре остала нечујна када је група 1 (#13044) имала 43 кратког кључа у девет локала, а група 2 (#13660) 10 кључева кратко у осам (2026-09-15). Поправи црвено са `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra` лист значи да га је извор испустио — `sync-ui-keys` га испушта (`--prune-extra`, подразумевано). `--warn` извештава без грешке. `--catalog=cli` изводи исто поређење преко `bin/cli/locales` (`npm run i18n:check-keys:cli`); оба корака живе у послу `i18n-ui-coverage`. Апсолутна провера је само режим ослобађања: функција PR види `SKIP reason=pr-mode` и поправка се покреће у освежавању издања или таласу превођења, никада у функцији PR; PR који мења каталоге локала има сваки од њих оцењен у односу на базу спајања (погледајте „Два режима“ под задатком `i18n-ui-coverage`).

#### `check-new-key-coverage` — новог кључа и18н

Брат `check-ui-value-drift`. Тај хвата енглеску вредност која је била** преписана** док су њени преводи остали иза; овај хвата енглески кључ који је био** додао је** док га неки локали никада нису примили.

`check-ui-keys-coverage` не може да види ову класу: намеће праг процента по локалу, а једанаест одсутних кључева од ~ 13,000 оставља покривеност на 99,9%. Проценат по језику не може да изрази „ова функција је испоручена непреведена“ — цела функција може да се нађе на новом локалитету без текста и никада не помера број.

Инцидент који кодира: Фаза 3 Оркестрационог платна је превела својих једанаест кључева на 42 локала који су постојали у то време. Неколико сати касније, група на језику ЕУ (#13044) однела је репо на 51 локал, а девет новопридошлих (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) их никада није примило. `deepMergeFallback` замењује енглески за одсутан кључ, тако да је режим неуспеха био непреведен UI уместо празан UI — реал, и нечујан по конструкцији.

Као и његов брат** дифф-аваре** , упоређујући енглески на бази спајања са радним стаблом, тако да већ постојеће празнине остају замрзнуте и капији није потребна миграција да би се укључила.

**`__MISSING__:<english>` маркер га не задовољава (од 2026-09-17).** Некада је то било документовано одлагање — време извођења се враћа на исправан енглески — све док осам функција PRs на 2026-09-16 није додало 61 кључ и утиснуло маркер у свих 65 локала уместо превода: ова капија је прихватала све, ништа није блокирало PRs, а однос блокирања га реал-пт отпуштање за сваки превод није успео ( 3,2 % > 2,5 % + 0,5). Ознака се сада оцењује као одсутан превод. Режим отпуштања само од 2026-11-13: функција PR види `SKIP reason=pr-mode`, а на ослобађању PR (`BASE_REF=origin/main`) капија процењује сваки тастер који је додао циклус. Поправите црвену боју у освежавању издања или талас превода са `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, или све локације паралелно са `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, одвојено-безбедно, одбија да се покрене без `OMNIROUTE_TRANSLATION_*` енв). Кључ који мора остати енглески (закачено product/engine/flag име) припада `scripts/i18n/untranslatable-keys.json`, никада иза маркера. `vi` потпуно забрањује маркере (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — паркинг-тест капија

Датотека на `vitest.config.ts`-овој `exclude` листи је тест који се не покреће и изгледа као покривеност ономе ко чита стабло. Иза коментара `// #8618 — pre-existing failure; remove this exclusion when fixed` накупила су се 62 фајла. Издање #8618 је затворено 11.08.2026, док је листа коју је пратила порасла са 45 уноса на 62, а сваки нови је наследио коментар који указује на мртво питање. Када је листа коначно измерена фајл по фајл (#13204),** 51 од 62 прошло је против тренутног стабла без промене извора** .

Капија захтева свако изузимање које се решава у праву датотеку да (а) именује проблем праћења и (б) да се појави у `config/quality/vitest-exclusions.json` са својим измереним статусом, тако да додавање једног представља преглед разлике у наменској датотеци, а не још једног реда у низу од 60 уноса. Намерно не покреће поново искључене тестове — који коштају ~ 10 минута и припада периодичном послу; инвентар бележи када је сваки последњи пут измерен.
