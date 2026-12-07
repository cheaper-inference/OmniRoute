# Quality Gates Reference (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Този документ е авторитетният справочник за всички контроли за качество в CI на OmniRoute.
Той описва всяка контрола, какво валидира, в коя CI задача се изпълнява, дали използва
базова линия с храпов механизъм или политика за успешно/неуспешно преминаване и дали блокира компилацията, или е само препоръчителна.

За кратко обобщение и политиката за списъка с разрешения вижте раздела „Quality Gates & Ratchets“
в `AGENTS.md`. За критичната оценка, класификацията на зрелостта и независимия от конкретни инструменти
план за възпроизвеждане на същата система вижте
[Наръчника за контроли за качество](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Инвентар на гейтовете и профили за изпълнение

### Приемане на кандидати

Работните потоци CI и Quality Gates издават стабилна оценка: `Gate / CI` и
`Gate / Quality`. Тяхната версионирана политика за приемане изброява всяка upstream задача
като задължителна или препоръчителна. Приложима задължителна задача трябва да завърши успешно:
липсващи, отменени, пропуснати, чакащи и неизвестни резултати не могат да установят PASS. Валидна
класификация само за документация или само за каталог може да направи кодовата лента неприложима;
тогава PR без код трябва да изпълни задачата `test-doc-pinned` (условие `pr-without-code`) вместо нея;
черновата PR не е приет кандидат. Етикетът `hotfix` не отменя изискването за доказателства.

И двата работни потока обхващат PR-и към клоновете main/release, push-ове към
`main`, ръчно стартиране и събития merge-group. Push, dispatch и merge-group изпълняват пълния избор.
Push-овете към `release/**` не ги стартират (2026-10-18): всяка промяна вече е изпълнила матрицата в
своя PR, а обединената комбинация е задача на Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Fork-овете и merge групите използват хоствани runner-и за задачи, които иначе избират self-hosted
runner-и; преди внедряването трябва да се потвърди достатъчен хостван капацитет.

Обикновен PR изпълнява бързия избор. Лентите `full-code` от политиката за приемане
(package artifact, Electron smoke, Bun SQLite, ecosystem и protocol clients) се изпълняват само
в чернова на Mergify queue или при пълно изпълнение:
`gh workflow run ci.yml --ref <branch>`. Интеграционният пакет (`test-integration`, два
shard-а) напусна тези ленти на 2026-11-28 и се изпълнява за всеки готов PR с код: докато се
изпълняваше само в пакетната задача omni-queue, PR, който нарушаваше интеграционен тест, беше
зелен самостоятелно и червен в пакета.

Browser E2E (`test-e2e`, девет shard-а, условие `e2e-surface`) ги напусна на 2026-11-29 по
същата причина: #21442 промени модален прозорец на таблото, пропусна E2E в своя CI и не издържа
спецификацията в пакетната задача omni-queue. Пълното изпълнение все още го стартира за всяка
разлика с код, която не е само тестове.
Готов PR го изпълнява и `Gate / CI` го изисква, когато разликата засяга E2E повърхността; останалите
PR-и го пропускат. Повърхността е един изход от класификатора, `e2eSurface`
(`touchesE2eSurface()` в `scripts/quality/classify-pr-changes.mjs`), прочетен както от
`if` на задачата, така и от условието за приемане. Той прочита какво променя PR-ът върху върха
на базата: файловете на merge commit-а, който изпълнението извлича, спрямо първия му родител
(`scripts/quality/pr-merge-files.mjs`, подаден с `--e2e-surface-from`). Другите флагове прочитат
`base.sha..head.sha`, а при PR, изостанал спрямо базата си, тази разлика също изброява, в обратен
ред, какво е променила базата след точката на разклоняване (#21344, 103 комита назад: 333 файла
срещу 8). Когато списъкът на merge commit-а не може да бъде прочетен, `e2eSurface` е `true`.
Повърхността е:

- интерфейсът: домейнът на промени `ui` (`src/app/(dashboard)/**` и
  `src/shared/components/**`), останалата част от `src/app/**` без `src/app/api/**` и без
  route handler-ите (страниците извън таблото, layout-ите, `globals.css`, страниците за грешки)
  и доставеният kit `packages/ui-kit/**`, във всеки случай без техните тестове и документи;
- входните точки, през които преминава всяка страница: `src/proxy.ts` и `src/server/authz/**`
  (pipeline-ът authz решава достъпа до всяка страница, включително пътя към `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (обновяване на `next`, `react` или `@playwright/test`
  променя приложението или собствения runner на пакета), `src/i18n/request.ts` и
  `src/i18n/routeNamespaces.generated.json`, без техните тестове и документи;
- собствените файлове на пакета: `tests/e2e/**` без файловете `*.test.*` в него (`ecosystem`,
  `protocol-clients` и `system-failover` принадлежат на други задачи; `testMatch` на Playwright е
  `**/*.spec.ts`, така че се броят спецификациите и модулите до тях, които те импортират),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` и `scripts/dev/run-next-playwright.mjs` (сървърът,
  който Playwright стартира).

Умишлено изключени, така че такъв PR все пак първо да изпълни E2E спецификациите в пакетната
задача omni-queue:

- само `package.json`: неговите скриптове се променят често и не променят приложението (обновяването
  на зависимост също променя `package-lock.json`, което се брои);
- `public/**`: статични файлове, които сървърът обслужва без промяна;
- `src/i18n/messages/**`: разлика само в каталога не е код, така че необходимата за E2E задачата
  компилация не се изпълнява за нея, а преводаческият цикъл принадлежи на изданието;
- споделени hooks и stores извън тези пътища: без граф на импортиранията няма префикс на пътя,
  който да ги ограничи;
- backend код: `src/app/api/**` и всеки Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) на друго място под `src/app/**`, например `src/app/a2a/route.ts`
  и `src/app/healthz/route.ts`. Handler под `src/app/(dashboard)/**` остава в домейна `ui`.

PR-ите, които дължат деветте shard-а преди `Gate / CI` заради това условие, освен feature PR-ите
върху повърхността:

- PR-ът за изданието към `main`, след като излезе от чернова: неговият merge commit съдържа целия цикъл;
- PR-ите за синхронизиране обратно (`main` към следващия `release/vX.Y.Z`), чието обединяване
  внася интерфейсен файл или един от горепосочените входове;
- robot PR-ът от `chore/derived-refresh`, когато променя `config/quality/e2e-timings.json`.

Всяка JSON разписка идентифицира извлечения SHA, изпълнението на работния поток и опита.
CLI отхвърля несъответствие между SHA на извличането и събитието. Тестовете на работния поток
обвързват членството в политиката със списъка `needs` на задачата за оценка, така че нова или
премахната лента да не може тихомълком да изчезне. Разписките обхващат собствения си работен поток,
но не и публикуването, внедряването или вътрешната реализация на съществуващ препоръчителен
скенер. Активирането и на двете имена на проверки в правилата за клоновете е отделна
административна промяна; добавянето на тези задачи само по себе си не защитава клон.

### Опашка за обединяване

> **2026-11-19: опашката за сливане на Mergify е изведена от употреба** (решение на собственика). `.mergify.yml` вече
> не дефинира опашка и отказва командите на Mergify, които сливат или пренаписват pull request.
> Release PR-ите се сливат ръчно съгласно набора от правила на хранилището „Require green gates on the active
> release“ (`Gate / CI` + `Gate / Quality`), докато omni-queue не започне работа в live режим, а след това чрез
> omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Обработката от workflow-ите на черновите на Mergify,
> описана по-долу, все още се намира в `ci.yml` и `quality.yml`, но повече не се отваря чернова на Mergify.

Етикетът `queue` изпраща PR към опашката на Mergify (`.mergify.yml`). Mergify отваря чернова на PR в
клон `mergify/merge-queue/`, CI изпълнява пълния подбор там, а оригиналният PR се слива,
когато `Gate / CI`, `Gate / Quality` и `Merge integrity (changelog + generated skills)` преминат успешно.

След изваждане от опашката едно изпращане не винаги добавя PR отново в опашката. Публикувайте коментара
`@mergifyio queue` в него.

### Редактиране на заглавие/тяло на PR и промяна на целта

`ci.yml`, `quality.yml` и `api-route-typecheck.yml` слушат за събитието `pull_request` `edited`,
което GitHub изпраща за две различни неща:

- **Промяна на базата** (пренасочване, както при всяко замразяване на release). Събитието съдържа
  `changes.base`. Изпълнението валидира head-а върху новата му база точно както при `synchronize`, в
  споделената група за конкурентност, така че отменя остарялото изпълнение върху старата база.
- **Редактиране на заглавието или тялото** (`changes.title` или `changes.body`, без `changes.base`). Ботовете правят
  по няколко такива за всеки pull request: Mergify записва обобщението на опашката си в своите чернови,
  CodeRabbit записва обобщението си, а приложението Blacksmith добавя своя footer. Такова изпълнение използва
  собствена група за конкурентност (`-metadata-edit-<run_id>`), така че не може да отмени реалното изпълнение върху същия head,
  а всяка задача се пропуска, включително `Merge integrity`. Изпълнението завършва със състояние
  `skipped`.

Събитие `edited`, което не посочва нито една от промените, изпълнява всичко.

Пропуснатата задача получава име от своя неоценен израз `name:`, така че всяка задача, чиято проверка
потребителят чете по име (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`), има израз за име. Тогава пропуснатата задача на изпълнение за редактиране
никога не приема необходимото име, а проверката на реалното изпълнение остава най-новата с това име за
клона, правилата на клона, Mergify и omni-queue. Пропусната проверка с необходимото име би се прочела като
преминала от правилата на клона и като неуспешна от Mergify, което извади #18961 от опашката на една дата
(2026-11-04). omni-queue не позволява изпълнение, завършило със състояние `skipped`, да замести реалните изпълнения
върху този head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Договорът е фиксиран от `tests/unit/ci-mergify-candidate.test.mjs` и
`tests/unit/merge-queue/workflows.test.mjs`.

### Съхранени доказателства в редуктора за приемане

`scripts/quality/validate-release-acceptance.mjs` редуцира предоставен план и неговите
манифести; той не установява, че планът обхваща целия release pipeline.
Неговите отчети изрично задават `releaseAcceptance: false`, дори когато този план е
`VERIFIED`. Workflow-ът `release-acceptance.yml` все още използва shadow fixtures, а не реални разписки за build,
package, boot или promotion.

CLI изисква `--evidence-root`, за да провери съхранените доказателства. Файловете се разрешават като `<evidence-root>/<artifact_id>/<member>` и се
хешират като SHA-256. Запис PASS без доказателства, липсващ или променен файл, несигурен път или
символна връзка възпрепятстват проверката. Липсващите файлове не са еквивалентни на празни успешни логове. Съществуващите
проверки за SHA/run/attempt остават независими: съвпадащите байтове не могат да компенсират остаряла разписка. Целостта на файла
не е доказателство за автентичността на изпълнението или за промотирането на артефакта.

### Инвентар на статичното сканиране

Версионираният инвентар на npm alias-ите и членството в статичното сканиране се намират в
`config/quality/gate-manifest.json`. Изпълнете `npm run check:gate-manifest`, за да валидирате имената на
скриптовете и точните команди спрямо `package.json`; добавяния, премахвания и отклонения в командите провалят както локалния
hook, така и задачите за класификация на промените в CI.
Alias не е задача на workflow, екземпляр на matrix или тестов случай: тези бройки
не трябва да се представят като взаимозаменяеми.

Използвайте `npm run quality:scan -- --list` или `npm run quality:scan:fast -- --list`,
за да прегледате избраните alias-и, без да ги изпълнявате. Runner-ът извиква npm entrypoint-а, така че неговата среда за изпълнение
(включително Bun, когато е конфигуриран) се запазва.
Манифестът записва alias-ите извън тези профили като извиквани отделно, а командите за поддръжка са забранени в профилите за сканиране само за четене.

Тези профили обхващат само статичното сканиране. Те не удостоверяват продуктовите тестове,
покритието, пакетирането, външните проверки или пълното приемане на release на даден кандидат.
Допускането в workflow използва свързаните `config/quality/admission-policy.json` и
`scripts/quality/admission-verdict.mjs`. Профилите на Release-observer остават отделни;
проверявайте приложимите им проверки и разписки независимо. Пълните статични команди на observer-а са декларирани в
`config/quality/release-green-static-profile.json`, включително `audit:deps`, избора на mutation-test и проверките за превод. Loader-ът валидира npm
командите спрямо package.json и моделираните декларации на CI/Quality; той отхвърля отклоненията,
вместо да изпълнява shell токени като аргументи. Изискваният изход SKIP/INCOMPLETE на скенера не може да установи PASS.
Профилът записва своите външни изключения и не замества хостваното покритие, тестовите матрици, доказателствата за пакет или deployment.
Инвентарът в прозата по-долу е справочен и не доказва, че даден gate действително е изпълнен.

Скриптовете се намират в `scripts/check/` (policy gates) и `scripts/quality/` (ratchet engine).
Източникът на истината за CI е `.github/workflows/ci.yml`.

### Бърз път за Release PR (`quality.yml`)

`.github/workflows/quality.yml` допълва CI за PR-ове към main/release, push събития
към `main`, dispatch и merge groups. PR-овете използват бързи проверки с филтриране по път.
Постоянно деактивираната дублираща компилация беше премахната; реалните проверки за
компилация/пакетиране/стартиране остават в CI. Наборът от unit тестове и vitest се изпълняват
само в CI (`Unit Tests (N/16)` и `Vitest`).

| Задача                                           | Обхват                                                                                                                                                                          | Блокираща                   |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `Docs Gates (fast-path)`                         | PR-ове за документация/код; препратки към API документация и docs-all                                                                                                           | Да                          |
| `Fast Quality Gates`                             | PR-ове за код; статичните проверки, които не изпълнява нито една задача от ci.yml, ратифициране на новия код, ратифициране на TS7, забравени sibling тестове (само за сведение) | Да                          |
| `Impacted unit tests (TIA shadow)`               | PR-ове за код; unit тестовете, върху които промяната оказва влияние, като доказателство за #8084 (извън `Gate / Quality`)                                                       | Не                          |
| `Merge integrity (changelog + generated skills)` | PR-ове, които не са чернови; changelog и синхронизация на генерираните умения                                                                                                   | Да, включително за fork-ове |

#### Отчет за забравени sibling тестове

`npm run check:forgotten-sibling-tests` се изпълнява като незадължителна стъпка на `Fast Quality Gates` и повторно използва
резолвера за импорти зад картата на влиянието върху тестовете.
За всеки променен production модул той отчита детерминирани вериги от вида
`changed module/symbol -> static consumer -> candidate sibling test`, когато кандидат-тестът
липсва в diff-а на pull request-а. Обобщението в Markdown и резултатът във формат JSON се запазват като
артефакт на workflow-а `forgotten-sibling-tests` за калибриране преди евентуално блокиращо внедряване.

Barrel реекспортирането и динамичните импорти са само диагностични инструменти за резолюция; те никога не създават
блокиращо нарушение. Прегледаните изключения се намират в
`config/quality/forgotten-sibling-allowlist.json`. Всеки запис трябва да посочва consumer-а и кандидат-теста,
да съдържа конкретна обосновка и да препраща към GitHub issue или pull request. Невалидните записи водят до
отказ по подразбиране. Изключенията не могат да потиснат изтрит кандидат-тест или diff, който добавя `.skip`/`.todo`;
отслабването на assertions и другото маскиране се управляват от независимо блокиращия gate
`check:test-masking`.

### Задача: `lint`

Изпълнява се при промени в кода в допуснати PR-ове към `main` или `release/**`. При неуспех блокира сливането.

| Скрипт (`npm run ...`)            | Валидира                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Блокиращо                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `check:node-runtime`              | Версията на Node.js е в рамките на поддържания диапазон                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Да                                             |
| `check:cycles`                    | Циклични импортирания в целия `src/` + `open-sse/` (на базата на AST, с разрешени `paths` от tsconfig). Bare винаги завършва с код 1, когато съществува цикъл (fail-closed след #15281), и извежда SCC-тата. `check:cycles:ratchet` (изпълнява се от CI) блокира, когато броят надвиши ограничението `metrics.cycles` в `quality-baseline.json` — в момента 14, `direction: down`, така че може само да намалява (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Да (ratchet)                                   |
| `check:boundary`                  | Свързаност `open-sse → src`: уникални импортирания файл-към-файл от енджина към приложението (`scripts/quality/measure-boundary.mjs`; списъкът с връзките е изоставането по корекциите за разделяне на v4 core/module). Bare = информативен отчет (същото като `quality:boundary`). `check:boundary:ratchet` (изпълнява се от CI, също и в ratchet цикъла на бързите проверки в `quality.yml`) блокира, когато броят надвиши ограничението `metrics.boundaryOpenSseToSrc` в `quality-baseline.json` — зададено първоначално на измерените 771, `direction: down`; `--update` може само да го намалява; относително към базата при PR (`--base-ref`, вижте по-долу)                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Да (ratchet)                                   |
| `check:route-validation:t06`      | Zod схемите са налични за всички маршрути (политика от ниво 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Да                                             |
| `check:any-budget:t11`            | Броят на `@ts-expect-error // any` не надвишава бюджета (катрака от ниво 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Да                                             |
| `check:provider-consistency`      | Всеки доставчик в `providers.ts` има съответстващ запис в `providerRegistry.ts` (и обратно, в рамките на списъка с разрешени)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Да                                             |
| `check:model-lifecycle`           | Трите ръчно поддържани таблици за маршрутизиране остават съгласувани с наличната снимка на жизнения цикъл (#11503): `FITNESS_TABLE` (`taskFitness.ts`) не оценява оттеглен идентификатор, към който `REGISTRY` може да маршрутизира; всяка цел на `BUILT_IN_ALIASES` присъства в `REGISTRY` и отсъства от снимката на оттеглените идентификатори; всеки оттеглен идентификатор, който все още е в `REGISTRY`, се препраща или е посочен в `allowedRetiredInCatalog`; и нито един източник или цел на `DEFAULT_DEGRADATION_MAP` не е отбелязан като оттеглен в тази снимка. Това не доказва, че даден модел в момента се обслужва от действащ външен доставчик. Офлайн — сравнява с `config/quality/model-lifecycle.json`, обновяван ръчно с `npm run quality:refresh-model-lifecycle` (мрежа; не е свързано с CI). `allowedRetiredInCatalog` е ратчет за постепенно намаляване на натрупаното: добавяйте запис само с проследяващ issue.                                                                                                                                                                                              | Да                                             |
| `check:fetch-targets`             | Всеки `fetch("/api/...")` в клиентския `src/` се разрешава до реален `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Да                                             |
| `check:deps`                      | Всички зависимости, които могат да бъдат инсталирани с `npm install`, във всеки `package.json` в хранилището присъстват в `dependency-allowlist.json`; новите непиннати или slopsquatted пакети се отбелязват                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Да                                             |
| `audit:deps`                      | npm одитът на всичките пет независими lock файла (основния, Electron, OpenCode plugins v1/v2 и provider). Препоръките с висока и критична степен блокират pull request, който променя `package.json` или `package-lock.json` на тези корени, както и всяко изпълнение извън pull request (нощният Release-Green отваря base-red); на останалите pull request-и се показва предупреждение. Прегледаните изключения с изтичане на срока в `config/quality/dependency-audit-exceptions.json` (споделени с `check:vuln-ratchet`) могат да обхващат изброени некритични препоръки за пакет, използван само за разработка; вижте „Изключения за препоръки относно зависимости“ по-долу. Липсващите или неуспешните одити са НЕПЪЛНИ и блокират. Хешовете на lock файловете и отчетите за всеки обхват се запазват.                                                                                                                                                                                                                                                                                                                          | Да                                             |
| `check:lockfile`                  | Целостност на `package-lock.json` — https регистър, хешове за целостност, без замествания на хостове                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Да                                             |
| `check:licenses`                  | SPDX списък с разрешени лицензи за производствени зависимости                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Да                                             |
| `check:tracked-artifacts`         | Без артефакти от компилация / комитнати символни връзки към `node_modules` (изпълнява се и в husky pre-commit; pre-push умишлено е олекотен — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Да                                             |
| `check:ai-attribution`            | Без AI/bot трейлър `Co-Authored-By` или долен колонтитул за генериране от AI в комитите, заглавието или тялото на PR — Твърдо правило #16 (в цикъла за бързи проверки на `quality.yml` за PR→`release/**` — прочита данните за събитието, не прави нищо извън PR — и стъпка само за PR в lint проверката на `ci.yml` за PR→`main`; също и в husky hook-а `commit-msg`; човешки съавтори са разрешени; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `check:vitest-exclusions`         | Всяко изключение на Vitest посочва issue за проследяване и присъства в `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Да                                             |
| `check:file-size`                 | Изходните файлове (`.ts`/`.tsx` в `src/`, `open-sse/`, `electron/`, `bin/`) остават в рамките на `cap`, а тестовите файлове (`*.test.ts(x)`) — в рамките на `testCap`; файловете, замразени във `file-size-baseline.json` (`frozen` / `testFrozen`), не трябва да надхвърлят записания си размер                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Да                                             |
| `check:error-helper`              | Отговорите за грешки в изпълнителите/обработващите модули използват `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Да                                             |
| `check:migration-numbering`       | Имена на файловете за миграции: старата серия `001`–`241` е замразена, а новите файлове са `YYYYMMDDHHMMSS_<description>.sql`. Спрямо базовата версия на PR отхвърля премахната миграция, преименувана миграция без запис за съвместимост, както и миграция извън реда или редактирана миграция, чиято крайна схема не е комутативна. Изпълнява се и в husky pre-commit hook, когато commit-ът добавя към staging файл под `src/lib/db/migrations/` (само имена, дубликати и замразената серия; сравнението с базовата версия остава в CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `check:public-creds`              | Няма литерални OAuth `client_id`/`client_secret` или Firebase Web ключове извън `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Да                                             |
| `check:db-rules`                  | Няма необработен SQL извън модулите в `src/lib/db/`; няма barrel импортирания от `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Да                                             |
| `check:known-symbols`             | Изпълнителите на доставчици, стратегиите за маршрутизиране и преводачите, регистрирани в таблиците за диспечиране, съответстват на файловете на диска — няма осиротели или недекларирани символи                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Да                                             |
| `check:route-guard-membership`    | Всеки маршрут, който стартира дъщерен процес, е класифициран чрез `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Да                                             |
| `check:test-discovery`            | Всеки файл `*.test.ts` / `*.spec.ts` в хранилището се събира от поне един тестов runner (ratchet: списъкът с осиротели файлове в `test-discovery-baseline.json` може само да се свива)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Да                                             |
| `check:test-tla-order`            | Никой файл на `node:test` под `tests/unit` не регистрира тест, не достига до `await` на най-високо ниво и след това не регистрира още тестове (#18045; ratchet: `test-tla-order-allowlist.json` може само да се свива)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Да                                             |
| `check:agent-skills-sync`         | Генерираните артефакти за уменията на агента съвпадат с техния изходен каталог (няма разминаване). Режимът за издаване проверява всяко умение; PR за функционалност (режим `pr`) проверява само уменията, чийто генериран текст е редактиран — вижте [Генерирани файлове и производни базови стойности](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:provider-asset-provenance` | Логотипите/ресурсите на доставчиците имат запис за произход                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `lint:json`                       | JSON конфигурационните файлове се анализират успешно и отговарят на правилата за lint на хранилището                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `typecheck:core`                  | Компилация на TypeScript без грешки (само предупредителни съобщения)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Да                                             |
| `typecheck:noimplicit:core`       | Строг `noImplicitAny` — насочен към бъдещето; много от съществуващите места на извикване все още се нуждаят от анотации                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **Препоръчителен** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, ограничен до `src/app/(dashboard)/**` (#7033) — курираният списък от 27 файла на `typecheck:core` не включва нито един dashboard TSX файл, а `next build` също никога не извършва проверка на типовете (`next.config.mjs` задава `ignoreBuildErrors: true`), така че регресиите с осиротели идентификатори там (#6625/#6909) оставаха невидими за CI. Сравнява резултатите със замразена базова линия за всеки файл и TS код (`config/quality/dashboard-typecheck-baseline.json`, същият модел на остаряло налагане като при `check:known-symbols`) — само НОВИ грешки над базовия брой провалят проверката; намалете базовата линия с `--update`, когато съществуваща грешка бъде отстранена.                                                                                                                                                                                                                                                                                                                                                                                                                                 | Да                                             |
| `check:build-typecheck`           | Проверка на типовете за цялото приложение в продукционен режим чрез `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), която не е обхваната от повърхността на списъка от 27 файла на `typecheck:core` и от проверката на dashboard. Сравнява резултатите с `config/quality/build-typecheck-baseline.json`; нов или увеличен брой за дадена двойка (файл, код) проваля проверката, а по-нисък брой ви подканва да намалите базовата линия. `--update` отказва да продължи, когато изпълнението съдържа нова или увеличена двойка, освен ако не е подаден `--force-regressions`, и отказва нов файл да бъде заглушен, освен ако не е подаден `--force-nocheck`, така че разширяването на базовата линия за получаване на успешен резултат и предоставянето на постоянно заглушаване са две отделни преднамерени действия. Самостоятелен `--force` се отхвърля. Освен това сканира обхвата на компилацията за `@ts-nocheck` спрямо `config/quality/ts-nocheck-baseline.json`, тъй като файл, който го използва, не отчита никакви диагностики и иначе би останал невидим за всяка проверка. | Да                                             |

#### Двете програми за проверка на типовете дават различни отговори

`typecheck:core` и `check:build-typecheck` компилират различни програми с различни
опции и един и същ файл може да е чист в едната и да е пълен с грешки в другата.

`tsconfig.build.json` задава `"strict": false`, така че `noImplicitAny` е изключен. Основната
конфигурация компилира куриран списък от 27 файла с по-строги опции и следва графа
на импортиранията за всеки запис, така че файлове, които никога не се появяват в
програмата за компилация, все пак се проверяват там.

Последицата е важна, когато преценявате дали даден файл е типизиран: **нула диагностики
при `check:build-typecheck` не означава нула**. Премахването на `@ts-nocheck` от 26
файла показа, че 23 от тях са чисти в програмата за компилация; шестнадесет от тях
обаче показаха около 120 грешки за implicit-any в строгата програма. Проверявайте и
двете, преди да определите даден файл като чист.

### Задача: `quality-gate`

Изпълнява се след `lint` (чете ESLint отчета от задачата за lint), паралелно с отделните части на unit тестовете и
`test-coverage`: не изчаква покритието. Блокира сливането при неуспех.

| Скрипт                       | Проверява                                                                                                                                                                                                | Блокиращ               |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `quality:collect`            | Генерира `quality-metrics.json` (брой предупреждения/грешки от отчета на задачата за lint, покритие на OpenAPI и i18n UI; в тази задача няма отчет за покритие)                                          | Да (предхожда ratchet) |
| `quality:ratchet`            | Всеки показател в `quality-baseline.json`, с изключение на `coverage.*`, не се е влошил (`--allow-missing --except coverage.`; предупрежденията на ESLint ≤ базовата стойност)                           | Да                     |
| `check:duplication`          | Дублирането на код (jscpd@4) не надвишава базовата стойност в `quality-baseline.json`                                                                                                                    | Да                     |
| `check:complexity`           | Цикломатичната сложност на ниво файл не надвишава лимита (ядрото на ESLint `complexity` + `max-lines-per-function`)                                                                                      | Да                     |
| `check:cognitive-complexity` | Ratchet за когнитивната сложност (`eslint-plugin-sonarjs`) — отделно изпълнение на ESLint; CI изпълнява и двете, обединени в една стъпка `check:complexity-ratchets`                                     | Да                     |
| `check:dead-code`            | Ratchet за неизползвани експорти / файлове (knip) не се влошава спрямо базовата стойност                                                                                                                 | Да                     |
| `check:compression-budget`   | Бюджет за бенчмарка на компресията — минималните спестявания на токени за всеки енджин не трябва да се влошават                                                                                          | Да                     |
| `check:type-coverage`        | Ratchet за процента типизиран код (`type-coverage`) не се влошава; до голяма степен включва `typecheck:noimplicit:core`                                                                                  | Да                     |
| `check:codeql-ratchet`       | Броят на отворените предупреждения на CodeQL не се влошава (чете чрез `gh api`; пропуска без грешка, ако няма токен) — периодичността на обновяване и ръчното стартиране: вижте „CodeQL ratchet“ по-долу | Да                     |
| `check:type-scale-ratchet`   | Мащабът на типовете в Kit: размерите под 12 px и `font-bold` само в `src/` намаляват или остават същите (`typeScaleSubFloorSizes`, `typeScaleFontBold`); също и в hook-а за pre-commit                   | Да                     |

#### Ratchet-ът за покритието се изпълнява в `test-coverage`

Показателите `coverage.*` в `quality-baseline.json` не се оценяват в `quality-gate`. Задачата
`test-coverage` („Покритие“) ги оценява сама, непосредствено след стъпката, която изгражда обединения
отчет (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` запазва показателите, чието име започва с префикса, а `--except <prefix>`
  запазва всеки друг показател (`scripts/quality/lib/metric-filter.mjs`). С `--only coverage.`
  колекторът чете обобщението за покритието и нищо друго: няма обхождане на ESLint и няма lint
  артефакт, така че `test-coverage` не зависи от `lint`.
- Изпълнението в `test-coverage` е строго: няма `--allow-missing`, затова показател от
  базовата стойност `coverage.*`, който липсва в отчета, проваля задачата. Филтър, който не избира
  нито един показател от базовата стойност (грешка в префикса), завършва с код 2, вместо да премине
  с нула показатели.
- Всеки показател от базовата стойност се оценява точно от една от двете задачи;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` прочита базовата стойност и `ci.yml` и
  се проваля, когато двата набора се припокриват или оставят показател извън обхвата.

Причината за разделянето: преди `quality-gate` изчакваше `test-coverage`, само за да прочете обобщението
за покритието, което поставяше цялата задача в края на критичния път на CI, а нейният `--allow-missing`
превръщаше липсващия отчет за покритието в пропуснат ratchet за покритието. Детерминистичните ratchet проверки
вече се изпълняват независимо от това какво се случва с шардовете за модулните тестове или със задачата за
покритието. Регресия в покритието проваля задачата `test-coverage` (проверка „Покритие“), а вече не
„Quality Ratchet“.

#### Покритие на модулните тестове: обединено за всеки шард

Всеки шард на `test-unit` обединява собственото си необработено V8 покритие, а `test-coverage` обединява 16-те
резултата в отчета, който се използва за вземане на решение. При всяко събитие (pull request, push, кандидат
за omni-queue, `merge_group`, dispatch):

- всеки шард изпълнява набора с необработено V8 покритие, запечатва го (`prepare-v8-coverage.mjs pack`),
  обединява запечатания артефакт в един частичен агрегат (`prepare-v8-coverage.mjs merge-shard`,
  със стъпките за допускане, проверка и обединяване, използвани от `prepare`) и го качва като
  `coverage-partial-<attempt>-<shard>`. Частичният резултат съдържа запечатания необработен манифест, от който
  е обединен (`pack-manifest.json`, байт по байт). Успешен шард не качва нищо друго; неуспешен шард
  все пак качва необработените си файлове като `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` избира производителя на всеки шард чрез `select-v8-coverage.mjs <receipt> 16
partial` (последният опит на шарда, успешен, с изпълнени стъпки за пакетиране, обединяване и качване:
  правилото, следвано от необработените артефакти, съгласно собствената му политика за разписки
  `v8-shard-partial-provenance-v1`), изтегля тези 16 частични резултата по идентификатор на артефакт,
  обединява ги (`prepare-v8-coverage.mjs combine`) и генерира отчета c8 с праговете и ratchet проверката
  за покритието по-горе.

При грешка по подразбиране отказва. `combine` спира заданието, преди да се стартира c8, когато липсва частичен артефакт, той е от друг опит, изпълнение или кандидат, бил е променен (неговият packed или raw хеш), представлява raw артефакт с името на частичен артефакт, не е избран от разписката, бил е обединен под различен корен на checkout от останалите или посочва raw входове, байтове или източници на кандидати, различни от запечатания манифест, който съдържа. `prepare` и `merge-shard` отказват частичен артефакт под името на raw артефакт, а всеки очакван shard трябва да предостави инструментализирано покритие. Проверката спрямо запечатания манифест е декларативна: тя доказва, че частичният артефакт и съдържащият се в него манифест съвпадат, но не че частичният артефакт е създаден от тези raw файлове, така че частичен артефакт, фалшифициран и след това отново запечатан със съвпадащ манифест, преминава, както преди преминаваше и фалшифициран raw артефакт. `tests/unit/build/v8-shard-partials.test.mjs` и
`tests/unit/build/v8-partial-selection.test.mjs` фиксират отказите;
`tests/unit/build/ci-coverage-per-shard.test.mjs` фиксира работния процес и изпълнява стъпките му от край до край.

Измерено при реалните изпълнения (46251359087 и 46277472990): един частичен артефакт заема 25–29 MB, докато raw артефактът на shard-а е заемал 2.6–2.8 GB. Един shard се изпълнява с 40–70 s повече: `merge-shard` отнема
55–90 s, а raw качването, което замени, отнемаше 15–26 s. Най-бавният измерен shard с включено обединяване отне 27.8 минути, приблизително 7 под лимита от 35 минути на `test-unit` (при всяко събитие). Стъпката за обединяване има два ограничителя, така че блокирало обединяване проваля стъпката, а shard-ът все пак запазва своите raw файлове: командата се изпълнява под `timeout --kill-after=30s 300` в shell-а на заданието, а 6-минутният `timeout-minutes` на стъпката остава като резервен ограничител на runner агента. Само ограничителят на агента не се задейства, когато shard 3 на кандидат b156 блокира (задание 142010779551, отменено при лимита на заданието 30 минути по-късно). Неговата heap памет е 2048 MB на V8 isolate: главната нишка и до 4 нишки за проверка остават в рамките на 16 GB на runner-а, докато по 8192 MB за всяка позволяваха 40 GB. Времето се възстановява в `test-coverage`: той вече не изтегля raw артефактите (126–259 s; 211 MB частични артефакти вместо 21.8 GB), вече не освобождава диска на runner-а предварително (52–147 s; хостван runner е имал 87 GB свободни преди изпълнението на тази стъпка) и вече не изпълнява raw обединяването, за което Merge + report + gate отнемаха 711–764 s; `combine` отне 26–29 s.

**Една промяна в числата.** Обединяването на shard-ове съвпада с пълното обединяване на всеки raw вход по броя на изпълненията при всяко отместване на всяка функция (87,079 функции са сравнени при това изпълнение, като при нито една броят не е различен), както и по оператори, редове и функции, които са идентични. То не съвпада по начина, по който съседните диапазони са влагани: библиотеката за обединяване съединява съседни диапазони с еднакъв брой на всяка стъпка, така че влагането зависи от реда, в който се срещат пробите, а c8 брои един клон на диапазон. При това изпълнение обединяването на shard-ове преброи с 1,360 повече покрити клонове и с 1,359 повече клонове общо: 84.86% стана 84.93% (+0.07 point). Това е еднократна промяна на метода, а не шум: пренареждането на същите входове при пълното обединяване промени броя на клоновете най-много с 5 от 10,838 при извадка от 159 raw файла. Прагът за покритие не се променя заради това:
`coverage.branches` (базова стойност 65.08, посока нагоре) се проваля само при спад, а `--require-tighten` е препоръчителен, докато `_policy.requireTighten` е `false` (фазата на скоростта). Базовата стойност се преизмерва от release-а, никога от тази промяна.

**Как беше взето решението за превключване.** До превключването обединяването на shard-ове се изпълняваше в shadow режим при pull request-ите, наред с пълното обединяване, а `scripts/ci/compare-v8-coverage-shadow.mjs` сравняваше двете
(артефакт `coverage-shadow-compare`, съхраняван 14 дни). Неговото поле `acceptable` изискваше също общите стойности за клоновете да останат в рамките на измерения шум от реда (0.05% от референтната стойност), което разликата във влагането по-горе надхвърля по необходимост, затова критерият за превключването е `equivalent`: същите входове, скриптове, функции и source map-ове, същият брой при всяко отместване, а операторите, редовете и функциите са идентични. Пълното обединяване
(`prepare`, което `select-v8-coverage.mjs` все още използва, когато не е посочен kind) и сравнението остават за локална употреба: обединете същите запечатани raw артефакти по двата начина и ги сравнете.

**Известно ограничение.** Частичният артефакт не съдържа доказателства за трансформацията, така че `combine` не може да проектира оформлението на един shard за даден източник върху друг: той предварително отказва частични артефакти, обединени под различни корени на checkout (`partial-checkout-roots-differ`). Хостваните runner-и извършват checkout под един път, така че shard-овете там никога не се различават. Променливата на хранилището, която изпраща test shard-овете на pull request към self-hosted слотовете (изключена от 2026-10-28), ги изпълнява под различни пътища: ако бъде включена, Coverage заданието на всеки такъв pull request се проваля с този отказ, докато частичните артефакти не започнат да съдържат тези доказателства (`docs/ops/RUNNER_BOX.md`).

Известен е един случай, който променя броя на изпълненията: извадка на ниво функция (без подробности за блоковете), която съдържа брой. V8 отчита функции без подробности за блоковете само когато никога не са изпълнявани, а при 171 хиляди реални извадки на функции не се е появила нито една с брой; инкременталното обединяване би запазило броя от първите две такива извадки, така че резултатът би зависел от това кои извадки се срещат първи.

### Задание: `quality-extended`

Смесено задание без `continue-on-error` на ниво задание: стъпка, която подава `--ratchet`, проваля заданието при измерена регресия спрямо `quality-baseline.json`. Само `check:circular-deps` и стъпката за инсталиране на скенерите са препоръчителни (с `continue-on-error: true` на ниво стъпка). Външните скенери се инсталират чрез `gh release download`; `check:secrets` пропуска само себе си (изход 0), когато gitleaks липсва, докато `check:vuln-ratchet`, `check:workflows` и `check:openapi-breaking` отказват по подразбиране, когато измерването им липсва.

| Скрипт                   | Валидира                                                                                                                                                                                                                                                      | Блокиращо                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `check:circular-deps`    | Няма циклични зависимости (dpdm)                                                                                                                                                                                                                              | **Консултативно**                                           |
| `check:bundle-size`      | Размерът на bundle-а не надвишава ограничението; неуспешното измерване също води до грешка                                                                                                                                                                    | **Блокиращо с --ratchet**                                   |
| `check:secrets`          | Сканиране за секрети (gitleaks) — пропуска се, ако двоичният файл липсва                                                                                                                                                                                      | **Блокиращо с --ratchet**                                   |
| `check:vuln-ratchet`     | Уязвимостите в зависимостите (osv-scanner) не се влошават — `--ratchet` отчита INCOMPLETE (код за изход 2), ако няма измерване                                                                                                                                | **Блокиращо с --ratchet**                                   |
| `check:workflows`        | Линтване на workflow-и (actionlint + zizmor); липсващи/неработещи скенери, невалидни отчети или липсваща ratchet базова линия водят до INCOMPLETE. Валидните находки следват избраната политика strict/advisory/ratchet                                       | Изпълнението е задължително; ratchet на zizmor блокира в CI |
| `check:openapi-breaking` | Публичният API договор спрямо фиксирани commit-и на събитията (merge-base на PR, предишният commit при push, базата на merge-group; при планирано/ръчно изпълнение — първият родител на checkout); задължителното измерване при неуспех се счита за невалидно | **Блокиращо с --ratchet**                                   |

### Задача: `docs-sync-strict`

Изпълнява се при промени в документацията или кода в приети PR към `main` или `release/**`. Блокира сливането при неуспех.  
Задачата `docs-gates` в `quality.yml` също изпълнява `check:docs-all` за тези промени.

| Скрипт                         | Валидира                                                                                                                                                                                                    | Блокиране                 |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check:docs-all`               | Мета-проверка, която последователно изпълнява 6-те под-проверки по-долу                                                                                                                                     | Да                        |
| ↳ `check:docs-sync`            | Съгласуваност на версиите в CHANGELOG и OpenAPI, стриктни огледални копия на `llm.txt`, когато PR променя кореновия файл, и пълни проверки на огледалните копия в режим на release                          | Да                        |
| ↳ `check:docs-counts`          | Броячи в прозата (брой доставчици, брой миграции и т.н.). Два режима: `pr` за feature PR, `release` навсякъде другаде — вижте „Изведени стойности“ по-долу                                                  | Да                        |
| ↳ `check:env-doc-sync`         | Всяка променлива на средата в `.env.example` е документирана в таблица на документацията и обратно                                                                                                          | Да                        |
| ↳ `check:deprecated-versions`  | Отбелязва версии, изрично приписани на OmniRoute (3.6.x и по-стари). Игнорира датите.                                                                                                                       | Само с `--strict`         |
| ↳ `check:doc-links`            | Вътрешните markdown връзки в документацията водят до реални файлове (формат `[text]`/`(path)`)                                                                                                              | Да                        |
| ↳ `check:fabricated-docs`      | Маршрути, променливи на средата, CLI команди, имена на hook-ове и файлови пътища, цитирани в документацията, съществуват в кодовата база. Строга проверка чрез `--strict`; без флага се отчита мек неуспех. | Да (чрез `--strict` в CI) |
| `check:cli-i18n`               | Ключовете `t()` в CLI съществуват в `bin/cli/locales/en.json` (и в двата режима); съответствие на pt-BR / zh-CN / zh-TW с `en.json` само в режим на release                                                 | Да                        |
| `check:openapi-coverage`       | OpenAPI спецификацията покрива поне фиксиран чрез ratchet минимум от реалните маршрути                                                                                                                      | Да                        |
| `check:openapi-security-tiers` | Анотациите за нивата на сигурност в `openapi.yaml` са съгласувани с класификациите в `routeGuard.ts`                                                                                                        | **Консултативно**         |
| `check:openapi-routes`         | Всеки път в `openapi.yaml` съответства на реален `route.ts` (за предотвратяване на халюцинации)                                                                                                             | Да                        |
| `check:docs-symbols`           | Всяка препратка `/api/...` в `docs/**/*.md` съответства на реален `route.ts` (за предотвратяване на халюцинации)                                                                                            | Да                        |
| `i18n translation drift`       | Огледалните копия в `docs/i18n/**` спрямо `.i18n-state.json` — консултативно при PR (огледалните копия се обновяват от translation wave), стриктно при push и всяка нощ                                     | **Консултативно** при PR  |

#### Огледалните копия на преводите са производни файлове (режим PR спрямо режим release)

Вълната за превод (`docs/i18n-*` / `chore/i18n-*`, включително планирания
`i18n-mirror-refresh.yml`) и обновяването на изданието пренаписват преведените огледални копия и `.i18n-state.json`.
PR-тата за функционалности, които променят кореновия `llm.txt`, също записват механичните му копия. Вратите за огледалните копия
определят режима си чрез `scripts/check/lib/gateMode.mjs` в този ред: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, след това събитието на Actions. Локалните изпълнения по подразбиране са в режим `release`.

- `check:docs-sync` изпълнява всяка проверка в режим release. Режимът PR проверява версиите в package.json/OpenAPI, заглавията в кореновия CHANGELOG и заменената документация. Клон на заглавие, обявен като автор на преводи в `config/quality/derived-paths/*.json`, изпълнява и двете проверки за огледални копия в строг режим. PR, който редактира `llm.txt` или неговите копия, изпълнява строгата проверка на `llm.txt`, а PR, който редактира преведени огледални копия на CHANGELOG, изпълнява строгата проверка на CHANGELOG. И двете задачи за документацията използват първия родител на merge commit-а на PR в Actions като база за разликите. Когато PR променя кореновия `llm.txt`, изпълнете
  `node scripts/i18n/sync-llm-mirrors.mjs` и запишете резултата му заедно с кореновата промяна. При останалите
  PR-та проверката за съгласуваност допуска наследено отклонение на `llm.txt`, когато всички огледални копия съществуват,
  запазват разделителя `---` и съдържат или тялото от корена, или тялото, споделяно от повечето огледални копия.
- `check:pr-derived-paths` разрешава тези механични копия заедно с промяна на кореновия `llm.txt`, когато записаните копия съвпадат с изхода на копиращия инструмент от базовите версии, включително заглавията на локалите. Останалите преводи следват съществуващите правила за производни семейства.
- Hook-ът за предварително записване изпълнява `check-docs-sync.mjs --mode=pr`, защото обикновеното локално изпълнение по подразбиране е в режим
  release, при който остаряло огледално копие, наследено от базата, би блокирало всеки следващ commit
  до изпълнението на вълната за превод. Същото правило важи за всяка зависима от режима врата, изпълнявана от Husky
  hook, като hook-ът подава `--mode=pr`, а изпълненията в режим release предоставят строгата присъда.
- Модулните тестове за съдържанието на огледалните копия (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — режимът release потвърждава всеки локал. Режимът PR потвърждава само огледалните копия, които са
  актуални спрямо английския източник според `.i18n-state.json` (хеш на целия файл или записания хеш на секцията,
  към която се отнася тестът), а остарелите ги пропуска с обяснение. Проверките за произхода `target_hash` се изпълняват
  за всеки локал и в двата режима. Актуалността е за всяка секция `## `,
  а модулът `run-translation.mjs` изчислява хешове; дълга секция (инвентарът на вратите в този файл е около половината
  от него) означава, че всяка промяна в нея прави тези огледални копия остарели, а проверките им в режим PR ги пропускат
  до следващата вълна. Ако котва, която английският източник вече не съдържа, се използва, се преминава към сравнение на целия файл.
- `i18n translation drift` — има препоръчителен статус при PR, строг е при push, всяка нощ и при изрязване на изданието, така че
  остаряло огледално копие да не може да попадне в издание.

`scripts/i18n/sync-llm-mirrors.mjs` (също експортиран като `syncLlmMirrors()`, с `--dry-run`)
презаписва огледалните копия на `llm.txt` в PR-а, който променя източника им. Обновяването на изданието,
вълната за превод и планираният `i18n-mirror-refresh.yml` също го изпълняват. Планираното обновяване
открива наследено отклонение чрез пробно изпълнение и синхронизира копията преди `check:docs-all`.

Дванадесетте SVG файла README под `docs/diagrams/` се генерират (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` генерира отново всички). Всеки има модулен тест за сравнение байт по байт
(`tests/unit/docs/readme-*-svg.test.ts`, задача `test-unit`), който се проваля, когато записаният файл е остарял
в режим release; при PR `check:generated-artifacts` оценява SVG, редактиран от PR-а, а отклонението на базата се оставя
за обновяването на изданието (вижте [Генерирани файлове и производни базови линии, записвани при издание](#generated-files-and-derived-baselines-written-at-release)) — а `check:docs-counts` прочита каноничните числа от техните `<text>` възли — поради което
стъпката за очертаване запазва всеки очертан низ във файла като невидим `<text>`. Проверката на каноничните числа в SVG прочита файловете, изброени в
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, както и `public/images/tier-flow-dark.svg` и `tier-flow-light.svg`;
твърденията за безплатните завинаги, записите в каталога, повтарящия се пул и факторите за оценяване също четат
`promise-pillars.svg`, `free-tier-budget.svg` и `strategies-grid.svg`. Броевете, които тези
генератори изобразяват (общ брой доставчици, MCP инструменти, стратегии за маршрутизиране, доставчици с безплатен достъп завинаги и др.), идват
от моментната снимка на фактите `docs/reference/derived-facts.json` чрез `scripts/docs/readmeFacts.mjs`,
а не от литерали, така че повторното генериране на диаграма във всеки клон възпроизвежда записания файл.
`free-tier-budget.svg` извежда редовете си от същата моментна снимка (`code.freeTierBudget`, обобщението на каталога,
записано от проверката на фактите), така че промяна в `FREE_MODEL_BUDGETS` достига до картата
при следващото обновяване, вместо да оцвети CI в червено.

### Производни стойности: режимите на вратите `pr` и `release`

PR за функционалност никога не записва стойност, която зависи от състоянието на базата: броя на доставчиците, миграциите,
MCP инструментите и стратегиите, числата в SVG файловете на README, моментната снимка на фактите. Една стъпка преизчислява всички
тях — `npm run release:refresh-derived`, изпълнявана от изданието и от нощния PR за обновяване на производните стойности. Следователно **между изданията базата умишлено изостава от актуалния код**, а врата или тест, който сравнява дървото с актуалния код, би се провалял при всеки PR, след като друг PR е добавил доставчик. Затова вратите, които оценяват производни стойности, се изпълняват в един от два режима,
определяни от `scripts/check/lib/gateMode.mjs` (първото съвпадение е с предимство):

1. `--mode=pr|release` в командния ред;
2. променливата на средата `OMNIROUTE_GATE_MODE` (`pr` или `release`);
3. автоматично, от събитието в GitHub Actions: `pull_request`, чийто head не е `release/v*`,
   `merge_group` или push към `omni-queue/**` → `pr`; всичко останало (push, schedule,
   dispatch, PR за издаване `release/v* → main`, всяко локално изпълнение) → `release`.

При какво `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) се проваля във всеки режим:

| Режим     | Проваля се                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Нужни са актуалните факти |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `release` | Всяка проверка, със стриктно равенство спрямо фактите, събрани от дървото (поведението, което gate-ът винаги е имал): остарял брой, версия, минимално покритие или число в SVG е STRICT отклонение                                                                                                                                                                                                                                                                                            | Да                        |
| `pr`      | Само това, което е променено, сравнено с базата на PR чрез същите екстрактори на твърдения: (1) управлявана стойност, която не е съществувала в базата за тази проверка и файл („PR е редактирал управлявано число — възстановете реда до текста от базата“); (2) задължително твърдение, което базата е съдържала, а head-ът е загубил. Инвариантите на съдържанието, които не се нуждаят от факти, се изпълняват както в режим release; проверките само за release са изброени и пропуснати | Не                        |

Файловете с инструкции за агенти не съдържат никакъв изведен брой: `AGENTS.md`, `llm.txt` (и
копията му в `docs/i18n/*/llm.txt`), разклонението на bs `AGENTS.md`,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` и всеки `skills/*/SKILL.md` сочат към източника (например
`ROUTING_STRATEGY_VALUES` в `src/shared/constants/routingStrategies.ts`) и към
`npm run facts`. Вместо това инвариантът „Без изведени броеве (файл с инструкции за агенти …)“
се проваля при наличие на брой (доставчици, миграции, MCP инструменти и обхвати,
стратегии за маршрутизиране, фактори за оценяване, пакети от режими) и в двата режима, така че
опресняването за release никога не трябва да пренаписва файл с инструкции.

В режим `pr` клоновете на издателите могат да редактират управлявани стойности: `chore/derived-*`
(нощният PR за опресняване), `release/v*` и вълните за превод `docs/i18n-*` и `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Пакетите от опашката (`merge_group`, черновите на
Mergify, `omni-queue/**`) не се оценяват отново: те сумират PR-ове, които gate-ът вече е оценил
един по един.

Кодове за изход: `0` — без отклонения · `1` — STRICT отклонение (или меко отклонение с `--strict`) или
нарушение на управлявана стойност · `2` — инфраструктура — фактите от кода не са могли да бъдат
събрани (tsx probe-ът се е провалил или е изтекло времето му; timeout-ът е
`OMNIROUTE_FACTS_TIMEOUT_MS`, по подразбиране 600000 ms) или в CI базата за diff-а на PR
не е могла да бъде определена. Код за изход 2 никога не означава разминаване в документацията:
изпълнете задачата отново или поправете средата.

Къде се изпълнява всеки режим:

| Къде                                                                                                             | Режим                                                                                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR за функционалност — задача `ci.yml` `docs-sync-strict`, стъпка „Точност на документацията“ в `quality.yml`    | `pr` (автоматично); задачата предава базата като `BASE_SHA` и извлича хранилището с `fetch-depth: 2`                                                                                                                 |
| `merge_group`, кандидати `omni-queue/**`, пълният списък от проверки на merge train-а                            | `pr`                                                                                                                                                                                                                 |
| PR за издание (`release/v* → main`), push-ове, планирани и ръчни изпълнения                                      | `release`                                                                                                                                                                                                            |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                     | HARD елементите се изпълняват с `OMNIROUTE_GATE_MODE=pr` („счупи ли се базата?“); DRIFT елементът `derived-refresh` изпълнява `npm run release:refresh-derived -- --check` (строг изглед, никога не отваря base-red) |
| Release (`/generate-release`, фази 0a и 1; свързването на умението е отделна промяна, одобрена от собственика)   | `npm run release:refresh-derived` записва производните файлове; собствените проверки на PR-а за изданието след това се изпълняват в режим `release`                                                                  |
| `nightly-derived-refresh.yml` (ежедневно, най-високият `release/vX.Y.Z`, пропуска се по време на release-freeze) | `npm run release:refresh-derived -- --profile=nightly`; при разлика поддържа ЕДИН отворен PR от `chore/derived-refresh`; никога не слива                                                                             |

Командите зад него:

- `npm run facts` отпечатва всяко производно число като JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` отпечатва една стойност, `--snapshot` прочита записания snapshot вместо
  активното дърво. Изход 2, когато фактите не могат да бъдат събрани.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) преизчислява производните
  файлове в един проход, в този ред (идентификатори на стъпките за `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot-ът), `docker-pulls`, `numbers`
  (планът за пренаписване на проверката за бройките, приложен към документацията, след което
  пренесен към нейните огледала в `docs/i18n/`), `readme-diagrams`,
  `skills` (генерираният `SKILL.md`), `e2e-timings` (пропуска се, докато дървото не достави
  `syncE2eTimings`), `ui-keys` (премахва ключовете, отпаднали от `en.json`, и с
  `--rewritten-since=<ref>` — по подразбиране `origin/main` — повторно поставя на опашката
  английските стойности, пренаписани след последното издание; стойностите се превеждат в същото
  изпълнение от бекенда, конфигуриран в средата или в `.env` (прочитат се само тези ключове:
  `OMNIROUTE_TRANSLATION_*`), или от механизма на Google. Без бекенд никога не записва маркери
  `__MISSING__`: профилът за издание се проваля, нощното изпълнение пропуска ключовете, а
  `--allow-untranslated` ги записва умишлено), `llm-mirrors` и `verify-generated` (след запис
  `check:generated-artifacts` и `check:agent-skills-sync` в режим `release` трябва да преминат;
  пропуска се при `--check` и когато `--only` го изключва; при грешка изходът е 2). Стъпката
  `changelog` е по избор (`--with-changelog`, само за профила за издание). `--profile=nightly`
  никога не променя твърдение за версия. С `-- --check` не записва нищо и излиза с 1, когато
  някой файл би се променил или управлявана стойност изисква ръчна редакция (като посочва и
  двете); изход 2 при инфраструктурна грешка. `--json` отпечатва резултата като JSON. Стъпката
  `docker-pulls` сумира броя изтегляния на `diegosouzapw/omniroute` и `cheaperinference/omniroute`
  в Docker Hub и записва форматирания badge в `docs/badges/docker-pulls.json`. Стъпката се
  пропуска при `--check`, а обновяването продължава със съществуващия файл с badge, ако заявка
  към Docker Hub се провали.
- `docs/reference/derived-facts.json` е snapshot-ът на фактите, използван при последното обновяване.
  Само обновяването го записва. Генераторите на SVG файловете на README го прочитат, а unit
  тестовете по време на PR сравняват записаната документация и генерираните файлове с него —
  никога с активния код. Единственото сравнение с активното състояние в набора е „обновяването
  за изданието затваря цикъла“ в `tests/unit/check-docs-counts-sync.test.ts`: с активните факти
  планът за пренаписване на обновяването, приложен в паметта, не оставя STRICT разминаване,
  което да не е отчетено от него, а повторното планиране не променя нищо.

За локално възпроизвеждане (локалното изпълнение по подразбиране използва `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Без разрешима база (без `BASE_SHA`/`BASE_REF`, без локален `origin/release/v<version>`) локално
изпълнение на `pr` отпечатва предупреждение и пропуска разликата, вместо да се провали.

### Задача: `i18n-ui-coverage`

| Скрипт                             | Валидира                                                                                                                                                                                                                                  | Блокиращ                      |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check-ui-keys-coverage` (вграден) | Покритието на UI i18n ключовете е ≥ 65%                                                                                                                                                                                                   | Да (и двата режима)           |
| `check:ui-icu`                     | Всяко съобщение във всеки UI каталог се компилира с `IntlMessageFormat`                                                                                                                                                                   | Да (и двата режима)           |
| `check-ui-value-drift` (вграден)   | Пренаписана английска **стойност** не оставя остарял превод                                                                                                                                                                               | Да (само в режим на издаване) |
| `check-new-key-coverage` (вграден) | Всеки **нов** английски ключ е преведен за всеки локал — маркер `__MISSING__:` се отхвърля                                                                                                                                                | Да (само в режим на издаване) |
| `check-key-completeness` (вграден) | Всеки UI каталог (и, с `--catalog=cli`, всеки CLI каталог) съдържа точно набора от ключове на своя `en.json`; в режим `pr` всеки каталог, променен от PR-а, се сравнява със самия себе си в базовия commit за сливане                     | Да (и двата режима)           |
| `check-translation-ratio`          | Съотношението на реалните преводи за всеки локал (идентични с английския / плейсхолдери / липсващи, извън списъка с разрешени изключения) не трябва да надвишава `config/quality/i18n-translation-baseline.json` + допустимото отклонение | Да (само в режим на издаване) |

Изисква `fetch-depth: 0` — проверката за разминаване на стойностите сравнява `en.json` с базовия commit за сливане.

**Два режима (от 2026-11-13).** Един feature PR добавя или пренаписва ключове в `en.json` (и
`bin/cli/locales/en.json`) и не променя нито един друг локал; `check:pr-derived-paths` (задача
`pr-test-policy`, семейство `config/quality/derived-paths/translation.json`) отхвърля feature PR,
който прави това. Другите локали се завършват веднъж за всяко издание от
`release:refresh-derived`, което извиква `syncUiKeys()` в `scripts/i18n/sync-ui-keys.mjs` (добавя
липсващите ключове, премахва изтритите, маркира преводите на пренаписан английски с
`rewrittenSinceRef`, превежда), или чрез преводаческа вълна. Проверяващите четат режима от
`scripts/check/lib/gateMode.mjs`: в режим `pr` (feature PR-и,
`merge_group`, `omni-queue/**`) проверките за режим на издаване по-горе отпечатват
`SKIP reason=pr-mode` и завършват с код 0; в режим `release` (PR-ът за издаване, push-ове към
`main`, `workflow_dispatch`, локални изпълнения) те са стриктни както преди, а в PR-а за издаване
проверките, зависещи от разликите, получават `BASE_REF=origin/main`, така че оценяват всеки ключ,
добавен или пренаписан през цикъла. Прегледайте локално резултата за feature PR с
`--mode=pr`.

PR, който все пак променя каталози на локали в режим `pr` (преводаческа вълна, обновяване за
издаване, корекция само на превод), не се пропуска: `check-key-completeness` сравнява всеки
променен каталог със същия каталог в базовия commit за сливане
(`scripts/i18n/lib/touched-catalogs.mjs`) и се проваля при ключ, който каталогът е загубил, ключ,
който липсва в `en.json`, реален превод, превърнат в маркер `__MISSING__:`
или в английския текст, или стойност, която вече не интерполира плейсхолдерите/етикетите на
английски низ, който PR-ът не е променил. Каталог, добавен в PR-а, трябва да съдържа целия набор
от ключове на `en.json`. Това обхваща за променените от PR-а каталози онова, което биха видели
проверките за съотношението и CLI съответствието.

Модулните тестове за съответствие на локалите (`cli-i18n-catalog`, `i18n-pt-br`,
`i18n-vi-completeness`, `i18n-placeholder-parity`) следват същите режими чрез
`tests/_helpers/localeParityMode.ts`: в режим `pr` те пропускат твърденията за съответствие на
ключовете и оставят на обновяването за издаване съответствието на плейсхолдерите за ключове,
чийто английски е променен след базовия commit за сливане (всеки ключ, когато плиткото извличане
на задачата за модулни тестове не може да го прочете). Този помощен модул е **единственото**
разрешено пропускане, зависещо от режима:
`check:test-masking` преброява `.skip(` и `{ skip: true }`, но не и изчисленото
`{ skip: "<reason>" }`, което той връща, затова `tests/unit/locale-parity-mode.test.ts` фиксира
списъка с тестове, на които е разрешено да го използват — добавянето на нов тест е промяна в този
списък, подлежаща на преглед.

#### `check-ui-value-drift` — проверка за остарял превод

Улавя единствената i18n регресия, която другите проверки не могат да видят структурно: английска
стойност е пренаписана, а преводите, извлечени от _предишния_ английски текст, остават непроменени,
така че потребителите, които не използват английски, продължават уверено да четат вече грешен
текст.

Това беше пуснато реално. `oauthModal.googleOAuthWarning` беше пренаписан, когато помощникът за
влизане в Antigravity (#5203) беше добавен; **39 от 43 локала** запазиха текст, който казва на
операторите да „копират пълния URL адрес и да го поставят по-долу“ — поток, който не може да
завърши за този доставчик. Това остана незабелязано до #8463, защото:

- `sync-ui-keys` попълва само ключове, които **липсват**, и никога такива, които са **остарели**;
- `check-ui-keys-coverage` брои _наличието_ на ключа, така че остарял превод се отчита като покрит;
- `check-translation-drift` следи огледалните документационни файлове
  `docs/i18n/<locale>/**.md` — никога не чете `src/i18n/messages/*.json`. Изпълнява се в задача
  `docs-sync-strict`: уведомителен при PR-и, стриктен при push и нощни изпълнения; преводаческата
  вълна обновява огледалните файлове, а не feature PR-а.

**Съобразено с промените, без базова опора.** Сравнява `en.json` в общата база на сливането с
работното дърво; за всеки ключ, чиято английска стойност е променена, всеки локал, който все още съдържа
непроменен превод, е остарял. Това умишлено **замразява съществуващия дълг** — разликата
не може да разкрие от кой стар английски текст произлиза дългогодишен превод, затова проверката оценява
само това, до което се отнася текущата промяна. Алтернативата (базова стойност с хеш за всеки ключ) би струвала
генериран файл от около 600 KB, 3× по-голям от най-голямата съществуваща базова стойност, и би се променяла при всяка i18n заявка за сливане.

Има два начина да го изпълните:

1. актуализирайте засегнатите преводи, или
2. задайте им `__MISSING__:<new english>` — тогава средата за изпълнение предоставя коригирания английски текст
   (`src/i18n/request.ts::deepMergeFallback`, #7258), а ключът се добавя на опашката за превод.

Ако **смисълът** на низа се е променил, предпочитайте **преименуване на ключа**:
нов ключ не може да наследи остарял превод. Именно този подход беше използван в #8463.

```bash
npm run i18n:check-value-drift          # стриктно (това изпълнява CI)
npm run i18n:check-value-drift:warn     # само отчет
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Завършва с код 0 и `SKIP reason=base-unresolved`, когато базовият каталог не може да бъде прочетен (плитък
клонинг без базовата референция), по аналогия с `check-openapi-breaking`. Само в режим на издаване: заявка за сливане с функционалност
презаписва английския текст и спира дотам; обновяването на изданието маркира останалите преводи
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, същото `findStaleTranslations`).

### Задание: `i18n`

Пълна матрица за валидиране на i18n (едно задание за всеки локал). Цялото задание е само информативно.

| Скрипт                          | Валидира                          | Блокиращо                                                           |
| ------------------------------- | --------------------------------- | ------------------------------------------------------------------- |
| `validate_translation.py quick` | Пълнота на превода за всеки локал | **Само информативно** (`continue-on-error: true` за цялото задание) |

### Задание: `pr-test-policy`

Изпълнява се само при заявки за сливане.

| Скрипт                 | Валидира                                                                                                                                                                      | Блокиращо |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | Заявките за сливане, които променят продукционен код в `src/`, `open-sse/`, `electron/` или `bin/`, трябва да включват или актуализират тестове (Твърдо правило #8)           | Да        |
| `check:test-masking`   | Променените тестови файлове не намаляват нетния брой проверки и не добавят тавтологии `assert.ok(true)`                                                                       | Да        |
| `check:pr-evidence`    | Тялото на заявката за сливане посочва доказателства от тестове/VPS за промяната (механизира Твърдо правило #18 чрез търсене в текста на заявката — нестабилно, вижте Backlog) | Да        |

### Задание: `test-vitest`

Изпълнява се след `build`. Блокира сливането при неуспех.

| Набор            | Валидира                                                                    | Блокиращо                                                                                                             |
| ---------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP сървър (110 инструмента), autoCombo, кеш — изпълнител на vitest тестове | Да                                                                                                                    |
| `test:vitest:ui` | Тестове на UI компоненти — изпълнител на vitest тестове                     | **Блокиращо** — съществуващите неуспехи са изрично изключени в `vitest.config.ts`; новите неуспехи провалят заданието |

### Задание: `test-doc-pinned`

Изпълнява се при заявка за сливане без код, която променя документи или каталози със съобщения
(`code != 'true'` и `docs == 'true'` или `i18n == 'true'`). Блокира сливането при неуспех
(условие за допускане `pr-without-code`, което съответства на условието `if` на заданието).

Такава заявка пропуска заданията за модулни, Vitest и интеграционни тестове, но някои тестове четат документ или
каталог като файл (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). До 2026-11-28 те се изпълняваха само в пакетната обработка на omni-queue, където
заявка за сливане на документация, която провали един тест, правеше целия пакет неуспешен.

| Скрипт                                        | Извършва                                                                                                                                        |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Изброява проследяваните тестови файлове, които посочват променен документ или каталог, или директория, която го съдържа                         |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Изпълнява този списък с командите на `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` и `test:vitest:ui`, прочетени от `package.json` |

Променените файлове се прочитат от комита за сливане на заявката за сливане, като първият родител се сравнява
със сливането (`git diff --name-only --no-renames HEAD^1 HEAD`): това са промените, които заявката прави върху базовата
версия, включително и двата пътя при преименуване. Заданието не именува SHA на събитието и не изтегля нищо, а се проваля,
ако извличането не е сливане с два родителя.

Тестът посочва файл чрез литерал на път, чрез импорт (относителен или чрез псевдонимите `@/` и
`@omniroute/open-sse/`), или чрез шаблон с интерполация, чиято статична директория се отчита
(имената `docs/i18n/${locale}/...` посочват `docs/i18n`). Следва се едно ниво помощни модули: нетестов модул
под `tests/` или `scripts/`, който посочва променения файл, фиксира всеки тест, който го импортира или посочва пътя му.
Изборът предпочита да изпълни тест, дори когато това води до излишен тест. Файл, който не се събира от нито един
набор на това задание (e2e спецификация, тест на под-пакет), се показва в обобщението на заданието и не се изпълнява.

Празният избор приключва задачата преди инсталирането. При наличие на код в diff-а задачата пропуска: задачите за unit тестове, Vitest и интеграция изпълняват всички тестове.

Какво изборът все още не може да види и затова все още се изпълнява само в пакетния режим:

- документ, достигнат чрез два или повече помощни модула (помощен модул на помощен модул);
- документ, прочетен от скрипт, който тестът стартира, без да посочва пътя към скрипта като литерал, или от модул под `src/` или `open-sse/`, който тестът импортира.

### Нощни работни потоци (планирани, с информативен характер)

Те се изпълняват по cron график (както и чрез `workflow_dispatch`), никога при PR заявки. Всички са с информативен характер.

| Работен поток          | Валидира                                                                                                                                                                                  | Блокиращ                    |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `nightly-property`     | property тестове с fast-check със случайно seed число + голям брой изпълнения                                                                                                             | **С информативен характер** |
| `nightly-resilience`   | ограничение за нарастване на heap-а, инжектиране на хаотични грешки, k6 load/soak тестове                                                                                                 | **С информативен характер** |
| `nightly-llm-security` | защита от инжектиране с promptfoo (режим block) + сонди с garak (пропуска се без secret за provider-а)                                                                                    | **С информативен характер** |
| `nightly-schemathesis` | fuzz тестване на OpenAPI договора (schemathesis) срещу работещ OmniRoute с използване на `docs/openapi.yaml` — открива нарушения на спецификацията / необработени 500 грешки (Фаза 8 B.4) | **С информативен характер** |
| `nightly-mutation`     | резултат от mutation тестване със Stryker за бързия unit lane — оцелелите мутанти показват слаби проверки                                                                                 | **С информативен характер** |
| `nightly-compat`       | матрица за съвместимост на Node engine версиите в поддържаните диапазони на `engines.node`                                                                                                | **С информативен характер** |

Базовите показатели за производителност (heap, TTFB, време за компилация) се записват, но не се използват като ограничение: вижте [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Фаза на скоростта (2026-08-30 → v4.0 LTS): всяка базова линия е разхлабена с 20%

Решение на собственика (2026-08-30): до модулирането на v4.0 скоростта на доставка е по-важна от поддържането на линията на дълга. Всеки** числови** базовата линия на тресчотката е разхлабена с 20% при едно проверено преминаване и фазата е декларирана в `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Какво се промени                                                                                                                                                                                               | Къде                                                                                                   |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — по-ниско е по-добро отчита × 1.2, по-високо е по-добро проценти ÷ 1.2 (под на покритие 60 се запазва, `eslintErrors` остава 0, `eslintWarnings` 0 → 20% от броя на замразените потискания) | `quality-baseline.json` (`_relax_velocity_2026_08_30` списъци с бележки всеки преди → след)            |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                               | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, капачка на всяка линия `frozen[*]` / `testFrozen[*]` × 1.2                                                                                                                                   | `file-size-baseline.json`                                                                              |
| брой на файл / на TS код × 1.2                                                                                                                                                                                 | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                            | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` става съветник, докато `_policy.requireTighten === false`                                                                                                                                  | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| нощна `bank-ratchet-shrinks` пауза (това ще запази измереното свиване и ще отмени пространството за главата)                                                                                                   | `.github/workflows/nightly-release-green.yml`                                                          |

Списъци с разрешени (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) са** не** бюджети и не бяха пипани. Pass/fail политиките (тайни, SQL правила, docs/env договор, i18n паритет, модулни тестове) са непроменени — червеният тест все още е червен тест.

**Инструментална екипировка**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — еднократната релаксация (`scripts/quality/relax-baselines.mjs`); отказва да стартира два пъти с една и съща бележка.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — измерва всеки цифров гейт по начина, по който го прави CI, и отпечатва оставащата височина на гейт (`scripts/quality/baseline-headroom.mjs`). Нощното `baseline-headroom` задание публикува таблицата в резюмето на изпълнението на работния поток и качва своя JSON/Markdown отчет като `baseline-headroom-<run_id>`, запазен за 90 дни. Предупредителните и критичните редове идентифицират порти в рамките на 10% от тяхната граница или вече над нея. Прегледайте тези отчети като ранно предупреждение за изразходване на бюджети; проверете `_rebaseline_*` бележките на нарушителя. Работата вече не създава или актуализира постоянен проблем; #12149 запазва предишната история на отчета.

**Режим на нов код (Clean-as-You-Code) — от 2026-08-30, само PR fast-path**

При `pull_request` събития `quality.yml` предава `--base-ref <PR base SHA>` на `check:file-size`, `check:complexity-ratchets` и `check:dead-code`. За `check:complexity-ratchets` и `check:dead-code` портата сравнява HEAD с базата за сливане** ограничено до файловете, докоснати от PR** (`scripts/check/newCodeMode.mjs`: базата за сливане се материализира в изхвърлящ `git worktree`, ESLint/knip се изпълнява там и на HEAD, броят на файл се различава):

- **блокиране** — PR добави cyclomatic/cognitive нарушения или мъртви експорти във файлове, които промени (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` в регистрационния файл);
- **консултативен** — глобалната обща сума спрямо замразената базова линия. Наследеният дрифт никога не зачервява невинен PR; дрейфът се замразява отново при съгласуване на освобождаването и се наблюдава от заданието за височина.

`check:file-size` използва базовата реф при свои собствени условия (`scripts/check/check-file-size.mjs`, #8522): проверява всеки изходен и тестов файл в дървото, чете броя на редовете на всеки от тях в основата PR с `git show` и пропуска файл само когато надхвърли по-големия от тавана на базовата линия (`frozen` / `testFrozen` или `cap` / `testCap` за файл извън базовата линия) и основния му размер. Поради това файл, който вече е преместен в основата, никога не зачервява невинен PR.

`check:boundary:ratchet` прилага същото правило към единичния си номер (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): при PR събития както `quality.yml` fast-gates, така и `ci.yml` lint заданието преминават PR base SHA, базовият ангажимент се измерва от `git archive` експортиране и PR се проваля само когато неговият `open-sse → src` брой край надвишава по-голямото от `metrics.boundaryOpenSseToSrc` и броя на основата. Базовото преместване над тавана се отчита (`base drift herdado`), но никога не оцветява невинен PR; push → main поддържа абсолютния таван, а неразрешимата база SHA се връща към него с предупреждение. При относителен неуспех портата изброява до десет ребра за импортиране, които отсъстват от основата като `[boundary] new edge: <from> → <to>` преди присъдата, и съобщава колко е пропуснал. В действията GitHub всеки изброен край също създава анотация за грешка, свързана с импортиращия файл, когато неговият път се вмества в ограничението за показване от 200 знака и не съдържа наследен маркер за команда на работен поток `##[`.

Кандидат за omni-queue (натискане към `omni-queue/**`, вижте [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) получава същото третиране като заявка за изтегляне: и двата работни потока предават базата на кандидатите (`needs.changes.outputs.candidateBase`) като `--base-ref` и `check:ts7-diagnostics-ratchet` работи и срещу нея. За двата порта с нов код базата за сравнение е самият SHA, а не първият родител на горния комит за сливане, така че всяка заявка за изтегляне от партидата се преценява.

`workflow_dispatch` се изпълнява, зеленото почистване на освобождаването и нощното задание за височина нямат база PR и запазват абсолютното (глобално) сравнение. Покритието, дублирането и покритието на типа засега остават глобални (техните инструменти не произвеждат евтино разлика за всеки файл) — кандидати за същото третиране.

**Затваряне на фазата при v4.0 (LTS = по-стегнато от преди, а не „връщане към нормалното“)**

1. Относно чистия съвет `release/v4.0.0` : `npm run quality:headroom --json` за запис, след това `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — на всяка врата за проверка на типа, всяка базова линия пада до измерената стойност.
2. Изтрийте `_policy` от `quality-baseline.json` (включете отново `--require-tighten` и нощното банкиране), възстановете `THRESHOLD = 36` (или по-висок) в `check-openapi-coverage.mjs`.
3. Стегнете над измереното, където модулирането се изплати: размер на файла `cap` обратно до 1000 (или 800), етажи на покритие + 5, мъртви експорти 0 за модулните пакети.

## Базова линия на ratchet (`quality-baseline.json`)

Механизмът ratchet (`scripts/quality/check-quality-ratchet.mjs`) прочита `quality-baseline.json`
и го сравнява с прясно събрания `quality-metrics.json`. Всеки показател, който регресира
с повече от своя epsilon, проваля компилацията. В `ci.yml` механизмът се изпълнява два пъти върху
неприпокриващи се части от базовата линия: `--only coverage.` в `test-coverage` и
`--except coverage.` в `quality-gate` (вижте
[Механизмът ratchet за покритието се изпълнява в `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Текущи проследявани показатели:

| Показател             | Посока | Значение                                             |
| --------------------- | ------ | ---------------------------------------------------- |
| `eslintWarnings`      | `down` | Броят предупреждения на ESLint не трябва да нараства |
| `coverage.statements` | `up`   | Покритието на операторите не трябва да намалява      |
| `coverage.lines`      | `up`   | Покритието на редовете не трябва да намалява         |
| `coverage.functions`  | `up`   | Покритието на функциите не трябва да намалява        |
| `coverage.branches`   | `up`   | Покритието на клоновете не трябва да намалява        |

За да актуализирате базовата линия след реално подобрение:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Флагът `--update` записва текущите измерени стойности в `quality-baseline.json`.
Регистрирането на подобрение е работа по издание/нощна компилация, а не по заявка за промяна на функционалност:
`--require-tighten` (Фаза 6A.5) проваля нерегистрирано подобрение само в режим на издание (push, schedule, заявката за издание,
локални изпълнения). В заявка за промяна на функционалност (режим на gate `pr`) той показва
подобрението като информация и преминава; регресията проваля и двата режима. По време на фазата на ускоряване той е само
консултативен навсякъде (`_policy.requireTighten: false`). Вижте
[Генерирани файлове и производни базови линии, записвани при издание](#generated-files-and-derived-baselines-written-at-release).

### Ratchet за CodeQL: периодичност на обновяване и ръчно задействане

**Обхват.** При заявка за промяна (`CODEQL_RATCHET_SCOPE: auto` в `ci.yml` → `quality-gate` и
`quality.yml` → `lint-guard`) gate-ът оценява какво въвежда заявката: отворените предупреждения на CodeQL от
собствения анализ на заявката (`refs/pull/N/head`, при commit-а на върха), чийто номер на предупреждението не е отворен в
базовия клон. Той проваля проверката само когато заявката въвежда поне едно предупреждение и броят в базата плюс
въведените предупреждения надхвърля `metrics.codeqlAlerts.value`. Той изчаква до
`CODEQL_RATCHET_WAIT_SECONDS` (900 и в двата workflow-а; `--wait` има предимство пред него), като проверява на всеки 60 секунди
за анализа на върха. Грешка 5xx се повтаря веднъж. При липсващ анализ или друга грешка на API той преминава към обхвата за издание по-долу и съобщава това в журнала. Когато базата вече е над
прага, обхватът на заявката отпечатва анотация `::warning` („release over the CodeQL ceiling: N > M“)
в проверката на заявката, без да я проваля. Възпроизведете локално резултата за заявка с
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Кога обхватът за издание блокира.** Обхватът за издание сравнява отворените предупреждения в клона по подразбиране
с прага. Той блокира само при push към `main`: `ci.yml` и `quality.yml` се изпълняват при push
само за `main` и `omni-queue/**`, стъпката е `continue-on-error` за кандидат от omni-queue,
а Release-Green я записва като елемент DRIFT, който никога не отваря base-red. Така преди `main`
издание над прага не блокира нищо: две заявки, всяка от които добавя по едно предупреждение към база с 5, преминават,
а изданието достига 7 без червена проверка, само с `::warning` в по-късните заявки. Опционалният
`validate-release-green.mjs --codeql-hard` (изключен по подразбиране; решението е на собственика)
прави измерен брой над прага HARD, така че отваря issue base-red, който задържа обединяванията. Пропуснато измерване остава DRIFT.
Включването му в `nightly-release-green.yml` също изисква `security-events: read` и
`GH_TOKEN` в стъпката за валидация. Без тях ratchet-ът пропуска проверката и елементът отчита „not
measured“.

Обхватът за издание чете **състоянието на хранилището, обновявано по график — не за всяка заявка.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` отчита
`state: configured`, `schedule: weekly`: сканиране чрез default-setup на GitHub, а не анализ при всеки push.
Последицата е, че след обединяване на заявка, която ПОПРАВЯ предупреждения, обхватът за издание продължава да чете
стария, по-висок брой, докато не се изпълни следващото планирано сканиране. Отворените заявки се оценяват в обхвата
на заявките, така че остарелият брой за изданието вече не ги прави червени.

**Ръчно обновяване**: `gh workflow run codeql.yml --ref release/vX.Y.Z` стартира отново
анализа и публикува предупрежденията наново в рамките на минути. Прочетете `.github/workflows/codeql.yml`
първо — заглавката му обяснява, че е само **`workflow_dispatch`**, **защото влиза в конфликт с
„default setup“ на GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Възстановяването на задействанията `push`/`pull_request`/
`schedule` изисква **първо действие от собственика**: Settings → Code security →
CodeQL: Default → Advanced. Не добавяйте задействане `schedule:` без това превключване — то
само ще създава неуспешни изпълнения.

**Затегнете базовата линия след намаляване на броя** — `node scripts/check/check-codeql-ratchet.mjs
--update` записва новия измерен брой в `quality-baseline.json` →
`metrics.codeqlAlerts.value`, така че ratchet-ът да не позволява мълчаливо регресия обратно
до стария праг. Работещ пример (2026-09-02/03): PR #12502 поправи 7 реални предупреждения
(13 → 6 измерени отворени); PR #12530 затегна замразената базова линия от 11 → 6, за да съвпадне;
останалите 6 след това бяха отхвърлени с обосновка за всяко предупреждение, докато броят на отворените не достигна 0.

**Отхвърлянията са решение на оператора (Hard Rule #14)** — никога не отхвърляйте предупреждение на CodeQL
без да запишете техническата обосновка в коментара за отхвърляне: `won't fix` за изискване на upstream-протокола,
`used in tests` за тестова фикстура, `false positive` за sanitizer, който CodeQL не може да види (прецедент:
`docs/security/ERROR_SANITIZATION.md`).

---

## Политика за повторен опит при тестове (WS5.4, v3.8.49)

Повторният опит се прилага за всеки runner поотделно, никога като глобално правило — глобалното повторение превръща реалните регресии
в невидими случайни грешки:

| Runner           | Политика                                                                                                        | Защо                                                                                                                                                                      |
| ---------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` само в CI, с `trace: on-first-retry`                                                               | Времето за отговор на браузъра/мрежата действително е недетерминирано; всеки повторен опит с trace превръща случайна грешка в артефакт, който може да бъде диагностициран |
| Vitest           | БЕЗ глобален retry. Доказано нестабилен тест получава изричен retry на ниво тест (видим в diff, прегледан в PR) | Списъкът за карантиниране остава в хранилището, никога не е непрозрачен                                                                                                   |
| node:test (unit) | НИКАКЪВ retry, никога                                                                                           | Нестабилният unit тест е грешка в теста — поправете го, не го изпълнявайте повторно                                                                                       |

Целеви SLO веднага щом телеметрията за случайните грешки бъде налична (WS5.2/5.3): <1% честота на случайни грешки на тест
(праг „поправи сега“), ≥95% успеваемост на pipeline. Референтни стойности от индустрията —
калибрирайте спрямо собствените ни измервания.

## Отклонение на ratchet-а на ниво release (WS5.5, v3.8.49)

Когато ratchet (размер на файл, сложност, предупреждения от eslint) регресира върху ЧИСТИЯ връх на release-а
— т.е. КОМБИНАЦИЯТА от merge-ове го е влошила и нито един отделен PR не възпроизвежда
регресията в собствения си branch — поправката е отговорност на **release captain, еднократно, в
release branch-а**: предпочитайте извличане/refactor; актуализирайте baseline-а само с документиран
запис с обосновка. Никога не прехвърляйте отклонение от комбинация върху PR на contributor и никога
не актуализирайте baseline-а за всеки PR поотделно (това скрива реални регресии). Първо направете разграничението: възпроизведете
червения статус спрямо чистия връх в probe worktree, преди да приемете, че вашият PR го е причинил.

## Генерирани файлове и производни базови линии (записват се при издаване)

План от 2026-11-13 („производните числа и текстове се разрешават само при издаване“): PR за функционалност променя
**изходния код** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, каталога с умения,
каталога на безплатния план, нова e2e спецификация. Той не регенерира файловете, изчислявани
от този изходен код, и не записва измерено подобрение в базова линия. Тези файлове се
презаписват еднократно от обновяването при издаване (`release:refresh-derived`) или от PR за
нощно обновяване. Преди това всеки паралелен PR съдържаше собствено регенерирано копие и
влизаше в конфликт със следващото сливане (2026-11-13: 30 от 321 отворени
PR-а презаписаха `PROVIDER_REFERENCE.md`, а 26–28 презаписаха диаграмите в README).

**Защитата.** `check:pr-derived-paths` (задача `pr-test-policy`) се проваля при PR за
функционалност, който засяга файл от семейство в `config/quality/derived-paths/`:

| Семейство   | Файлове                                                                                                                                                                                                                                                                       | Презаписва се от                                                                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; дванадесетте генерирани SVG файла за README; `skills/*/references/**`; файловете `SKILL.md`, които нямат персонализиран блок | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (нощно), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                             | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                   |

Авторите (`release/v*`, `chore/derived-*` и `chore/bank-ratchet-*` за базовите линии) са
освободени; освободен е и PR, който променя само едно семейство и свързаните с него файлове
(за `generated`: скриптовете за генерация, техните тестове, входните данни за агентските
умения — `src/shared/constants/agentSkills.ts`, ръчно написаната документация в `skills/**`,
`docs/openapi.yaml` — и `changelog.d/**`), например промяна в оформлението на hero секцията
с нейния регенериран SVG или корекция на умения, чийто тест прочита регенерираните файлове
`SKILL.md`. Файл `SKILL.md` с ръчно написан блок
`<!-- skill:custom-start -->` не принадлежи към семейството: неговият персонализиран блок
остава редактируем непосредствено до функционалността.

Почистването на осиротели файлове също не се проверява по семейства: PR може да изтрие
`docs/i18n/<locale>/<doc>`, когато базовата версия за сливане е съдържала това огледално
копие, а `<doc>` вече не съществува в главата на PR-а, и може да редактира
`.i18n-state.json` само за да премахне такива документи от `sources`. Защитата изброява тези
файлове под `orphan-cleanup`. Изтриването на огледалното копие на документ, който все още
съществува, остава нарушение: никой друг конвейер не проследява това състояние, а
огледалните копия на `llm.txt` и `CHANGELOG.md` имат свои собствени автори.

**Проверките според режима на портата** (`scripts/check/lib/gateMode.mjs`; помощникът
`scripts/check/lib/derivedArtifactScope.mjs`):

| Проверка                                                                                 | `release` (push, schedule, release PR, local)                                                    | `pr` (feature PR, queue batch)                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                                | всяко умение трябва да съвпада с изхода на генератора                                            | само уменията, чийто генериран текст (извън персонализирания блок) или `references/` се редактират от PR; в противен случай `SKIP reason=pr-mode`                                                                                 |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history)              | всеки SVG трябва да съвпада с генератора му; всяка спецификация трябва да има запис за времената | само артефактите, които PR редактира; за останалите `SKIP reason=pr-mode`; без базова разлика → всеки артефакт се оценява (със сигурност към отказ)                                                                               |
| Тестове за сравнение на байтове на SVG в README (`tests/unit/docs/readme-*-svg.test.ts`) | всеки SVG                                                                                        | само SVG, който PR редактира, когато базата може да бъде разрешена; плиткото извличане на PR в `test-unit` няма база, така че тестът пропуска с `SKIP reason=base-unresolved`, а `check:generated-artifacts` извършва сравнението |
| Пълнота на времената за e2e (`tests/unit/balance-e2e-shards.test.ts`)                    | всяка спецификация трябва да има запис                                                           | същото правило като при SVG тестовете (нова спецификация се изпълнява със средното тегло)                                                                                                                                         |
| `check-quality-ratchet.mjs --require-tighten`                                            | неподкрепеното подобрение е грешка (освен ако не е `_policy`)                                    | подобрението се отчита, но никога не е грешка; регресията все още е грешка                                                                                                                                                        |

Режимът `release` запазва verdict-ите, кодовете за изход и съобщенията, които тези проверки са имали преди разделянето; добавя се най-много един ред, който назовава разрешения режим (`[agent-skills-sync] mode=release (auto: local run)`).
Тестовете пропускат изпълнението чрез опцията `{ skip: releaseOnlyUnlessTouched(...) }` на node:test, която `check:test-masking` показва в блок само за отчетност (това не е нито `.skip(`, нито `{ skip: true }`, така че не се брои за принудително пропускане). `check:generated-artifacts` се изпълнява там, където базата може да бъде разрешена: job `lint` (`fetch-depth: 0`), непосредствено след `check:agent-skills-sync`. Локално
`npm run check:generated-artifacts -- --mode=pr` показва какво оценява тази стъпка при PR. Кръстосаната проверка на общия брой доставчици в `check:docs-counts` („Provider reference total (doc vs live modules)“) е част от проверката на броя и следва собствените режими на тази проверка.

Не са включени в семейство — умишлено: политическите файлове, които се определят от хора (`gate-manifest.json`, списъците с позволени стойности,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`), както и ограниченията, които PR за функционалност може да се наложи да редактира заедно с кода (`quality-baseline.json` записите за метрики, базовите стойности за проверка на типовете/размера на файловете/сложността, `eslint-suppressions.json` — прочиства се от предварителното изпълнение на ESLint, когато PR коригира замразено нарушение). `src/i18n/routeNamespaces.generated.json` също се генерира, но остава в PR за функционалност: приложението го импортира по време на изпълнение, така че не може да чака обновяване.

## Запазване на пониженията на ratchet-а — посоката надолу (#8584)

Ratchet-ът е автоматичен само наполовина, и то в грешната половина. **Повишаването** на лимит е
ръчна редакция на JSON, която отнема десет секунди и е най-бързият начин да се отблокира червен PR.
**Понижаването** му изисква някой да изпълни `--update` и да commit-не резултата — а докато
job-ът `bank-ratchet-shrinks` не беше въведен, никой workflow не го изпълняваше. Измерените последствия
(2026-07-25): 18 замразени файла вече са на или под лимита от 800 реда за нов файл, като най-лошият
е на 132× (`src/shared/validation/schemas.ts`, 19 реда с лимит 2,523); таванът за
сложност се придвижи от `1794 → 2169` в рамките на ~37 бележки за актуализиране на baseline-а, с точно едно
понижение (−1); а „затегнете чрез `--update` в следващия цикъл“ беше написано 31 пъти и изпълнено
веднъж. Лимит, който надживява кода, заради който е бил въведен, безшумно превръща всяко завършено
разделяне в разрешение за растеж за следващия, който редактира файла.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** затваря този цикъл:

|                  |                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------- |
| Изпълнява се при | `schedule` (3×/ден) + `workflow_dispatch` — умишлено **не** при `push`                                         |
| Измерва          | най-високия `release/vX.Y.Z`, със същата резолюция + защита срещу инжектиране като `release-green`             |
| Записва          | `check:file-size --update` и `check:complexity-ratchets --update` (и двете по замисъл могат само да понижават) |
| Проверява        | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                       |
| Доставя          | един винаги актуален PR към release branch-а — принудително актуализиран, без спам                             |

Запазването се извършва пакетно, а не при всеки push, защото няма изискване за латентност (понижение,
запазено в рамките на 8 часа, е приемливо), докато изпълнение при всеки merge би изграждало многократно PR branch-а
по време на кампании за merge и би плащало цената на пълно обхождане от ESLint всеки път. Откриването остава при
push (`release-green`); само запазването се извършва пакетно.

### Проверка за безопасност

Job-ът записва в baseline-ите без надзор, затова `verify-ratchet-bank.mjs` прави
това приемливо. Той сравнява дървото след `--update` спрямо `HEAD` и **прекратява job-а,
преди да съществува какъвто и да е commit** — без да отваря PR — освен ако всяка промяна не е една от следните:

- числова стойност в `frozen` / `testFrozen`, която е **понижена** или **премахната**
- `complexity-baseline.json` → `count` е **понижена**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` е **понижена**

Всичко друго води до неуспех: повишаване на число, добавяне на запис, промяна на `cap`/`testCap` или
изтриване/пренаписване на бележка `_rebaseline_*` (тези бележки са одитната следа за причината за съществуването на всеки
таван и се съхраняват в същия обект `frozen` като записите за файловете).
Бот, който може да повишава лимит, би бил категорично по-лош от текущото положение. Защита срещу регресии:
`tests/unit/verify-ratchet-bank.test.ts`.

Job-ът никога не прави push към `release/*` — човек merge-ва PR-а, така че неправилно измерване
не може да бъде приложено без преглед.

## Правила за разрешен списък

Всеки портал, който не може да се провали при съществуващи нарушения, използва замразен разрешен списък (напр. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Политиката е:

**Отстранете първопричината; използвайте списъка с разрешени само когато нарушението вече съществува и не може да бъде коригирано в същата PR.**

Когато добавяте запис към разрешен списък:

1. Включете коментар с обосновката.
2. Посочете проблема с проследяването (напр. `// #3498 — Phase 2 feature, not yet implemented`).
3. Премахнете записа в същия PR, който поправя нарушението — остарял запис, който вече не потиска активно нарушение, сам по себе си е дефект (6A.3 stale-enforcement ще провали портата на осиротяло влизане в разрешен списък, след като бъде внедрено).

Направи** не** добавете записи в разрешен списък, за да направите тестовете да преминават по-бързо. Зелена порта с нарастващ списък с разрешени е фалшиво чувство за качество.

### Когато порта се повреди на вашия PR

1. **Прочетете внимателно изхода на портата** — ви казва точно кой файл или символ е нарушил правилото.
2. **Коригирайте нарушението** — повечето порти са детерминистични проверки на файловата система, които преминават веднага щом кодът е правилен.
3. **Ако нарушението е предшестващо** (т.е. не сте го въвели, но порталът сега го покрива): добавете запис в списъка с разрешени с коментар за обосновка и проблем с проследяването.
4. **Ако портата е тресчотка** (покритие, ESLint предупреждения, дублиране, сложност): вашата промяна влоши показателя. Коригирайте основния проблем или (рядко) стартирайте `npm run quality:ratchet -- --update` ако промяната е умишлена и влошаването на показателя е приемливо — но документирайте защо в описанието PR.
5. **Съветни врати** (`continue-on-error: true`) са информационни — те не блокират сливането, но се появяват в резюмето CI. Все пак ги оправете.

---

## Добавяне на нова проверка

1. Създайте `scripts/check/check-<name>.mjs` (или `.ts`). Проверките за политики завършват с код 0/1.
   Проверките от тип ratchet записват показател в `quality-metrics.json` чрез `collect-metrics.mjs`.
2. Добавете `"check:<name>": "node scripts/check/check-<name>.mjs"` към `package.json`.
3. Свържете я в `.github/workflows/ci.yml` под подходящата задача
   (политика → `lint` или `docs-sync-strict`; ratchet → `quality-gate`).
4. Ако има списък с разрешени изключения, приложете `reportStaleEntries()` от
   `scripts/check/lib/allowlist.mjs`, така че остарелите записи да се откриват автоматично.
5. Напишете тест в `tests/unit/build/`, който покрива логиката за откриване на проверката.
6. Актуализирайте този документ (добавете ред към съответната таблица на задачата).

---

## Инструменти за агенти: LSP-in-the-loop (по избор)

Освен CI проверките, OmniRoute предоставя **незадължителна** заготовка `agent-lsp`
(проектен `.mcp.json`, Фаза 7, задача 15). Създайте `.mcp.json`,
за да предоставите TypeScript езиков сървър на агентите за програмиране, така че те да разрешават символи /
диагностика **преди** писането на код — допълнение към `typecheck:core` за компилиране преди заявяване на готовност,
което премахва грешките от „измислени символи“ още при източника. Умишлено
не се зарежда автоматично (вие избирате и проверявате моста MCP↔LSP); повреден запис само регистрира
грешка при свързване и никога не прекъсва сесиите.

---

## Backlog за рационализация (преглед на ROI — Фаза 9 Вълна 3)

Този инвентар беше съгласуван спрямо `ci.yml` на 2026-06-17 (предишната версия не включваше
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Прегледът на ROI на съгласувания набор
идентифицира следните кандидати за рационализация. **Сливането представлява механични промени в CI; превключванията/премахванията са политически решения, запазени за оператора.** Нищо от посоченото по-долу все още не е приложено.

**Също недокументирани по-горе** (със съвещателен характер, слаб сигнал): задачата
`docs-lint`
(markdownlint + Vale, цялата задача е с `continue-on-error`) и самостоятелните работни процеси за сканиране
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` е в
`quality-baseline.json`, но не е свързан с блокиращ рачет в `ci.yml` — в момента метриката е осиротяла.

### Сливане / дедупликация (механично, по-нисък риск)

Всеки кандидат беше валидиран спрямо състоянието на активните гейтове на 2026-06-17 (доверявай се, но проверявай);
няколко „очевидни“ сливания се оказаха прикриващи дълг и **не са чисти директни замени**.

- **`check:docs-sync` се изпълнява два пъти** — самостоятелно в задачата `lint` и отново вътре в `check:docs-all` (`docs-sync-strict`) и hook-а за предварителен commit на husky. ✅ **ГОТОВО** — самостоятелното извикване в `lint` е премахнато.
- **Сканиране за CVE** — ❌ **НЕ е чисто сливане.** `audit:deps` блокира предупрежденията с висока и критична тежест (при изпълнения, които не са PR, и при pull заявки, които променят манифест на зависимост) и непълните одити във всичките пет lockfile файла. `check:vuln-ratchet` (osv) се проваля при _регресия_ спрямо записаната базова линия и отхвърля липсващи измервания, когато са задължителни. Запазете и двете, за да се съхранят фиксираният праг за тежест на npm, независимите разписки за одит на пакетите и проверката на базовата линия на OSV.

### Изключения за предупреждения за зависимости

`config/quality/dependency-audit-exceptions.json` съдържа предупрежденията, които `audit:deps` и
`check:vuln-ratchet` изключват, докато не може да бъде доставена корекция (`scripts/lib/dependency-audit-exceptions.mjs`).
Един запис посочва един пакет под определена версия, GHSA идентификаторите, които обхваща, dev родителите,
на които е разрешено да го изискват, `expiresAt`, issue за проследяване и причината. Един запис се прилага само докато:

- всяко копие на пакета под версията с корекцията в този lockfile е с `dev: true` и се изисква само от
  изброените dev родители (път в продукционна среда води до провал на гейта);
- предупреждението е изброено и не е критично (ново или критично предупреждение все още блокира);
- не е изтекло и последните издания в `retireWhenLatest` все още не зависят от коригираната major версия.

Добавянето или удължаването на запис е решение на собственика. Текущ запис: `tar` под 8.0.0 (#21921).

- **Откриване на цикли** — ✅ **ГОТОВО** (#15159 G-01/G-02). Старият текст тук наричаше `check:cycles` „зеления, куриран“ гейт и обосноваваше запазването му като блокиращ, тъй като `check:circular-deps` (dpdm) отчита 91 цикъла. Този зелен резултат беше **фалшив зелен резултат**: `check:cycles` сканираше 5 поддиректории (450 файла), съвпадаше само със статични `import|export … from` и изпускаше всеки спецификатор `@/` и `@omniroute/open-sse/`, така че не можеше да види циклите с dynamic-import + alias, които преобладаваха в хранилището. Поправено: гейтът вече обхожда `src` + `open-sse` (5023 файла), събира спецификатори от TypeScript AST (така че `import("…")` се брои, а `typeof import("…")` в типова позиция — не) и разрешава `paths` от tsconfig. Той открива **14** цикъла, а не 0. Тъй като 14 предварително съществуващи цикъла не могат да бъдат поправени в PR за гейта, `check:cycles` вече е **рачет** (`--ratchet`, таван `metrics.cycles.value = 14` в `quality-baseline.json`, `direction: down`) — блокира всяка _регресия_, а броят може само да намалява. CI изпълнява `npm run check:cycles:ratchet`. Намаляването на дълга се проследява с **A-01**. `check:circular-deps` (dpdm) остава съвещателен като по-широко второ мнение.
- **Сложност** — ✅ **ГОТОВО** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): едно обхождане на ESLint, броене по ruleId, така че базовите линии за cyclomatic+max-lines и cognitive да останат независими; отделните `check:complexity` / `check:cognitive-complexity` остават за локално `--update`.
- **Антихалюцинации за `/api`** — ✅ **ГОТОВО** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): един FS инвентар на `src/app/api`, openapi-routes + docs-symbols продължават да отчитат независимо; отделните проверки остават за локални изпълнения.
- **`check:node-runtime` се изпълнява в 11 задачи** — ⚠️ **нисък ROI.** Всяка е отделен runner, а проверката е под 1 s; общата икономия е около 10 s, срещу загубата на евтина защита за всяка задача. Не си струва промяната.
- **`typecheck:noimplicit:core` в CI lint** — ✅ **премахнато от задачата lint** (беше съвещателно с `continue-on-error`); блокиращата типова повърхност е `typecheck:core` + `check:type-coverage`. Локалният скрипт е запазен.

### Превключване / решение (политика на оператора)

- `check:openapi-security-tiers` (съвещателна) — ❌ **Не може да бъде превключена чисто.** Тя завършва с код 0, но предупреждава, че няколко маршрута на `traffic-inspector` под `LOCAL_ONLY_API_PREFIXES` нямат анотацията `x-loopback-only: true`. Прилагането ѝ изисква първо добавяне на тези анотации в `openapi.yaml`.
- `typecheck:noimplicit:core` (съвещателна) — до голяма степен е заместена от блокиращия рачет `check:type-coverage`. Превключете я към рачет или премахнете излишното второ изпълнение на `tsc`.
- `test:vitest:ui` (вече **блокираща**) — предварително съществуващите грешки са изрично изключени във `vitest.config.ts` с проследяващи коментари `// #8618`; новите грешки провалят задачата.
- `check:secrets` (gitleaks, блокиращ рачет, замразен при 3 документирани фалшиви положителни резултата) — добавете 3-те в allowlist, за да достигнете 0, или понижете проверката до съвещателна. Припокрива се с вграденото в GitHub сканиране за тайни + `check:public-creds`.
- `check:pr-evidence` (блокираща, търси чрез grep в прозата на PR тялото) — висок риск от фалшиви положителни резултати; премахването ѝ отслабва прилагането на Hard Rule #18, така че това е истинско политическо решение.
- `semgrep` (самостоятелна съвещателна) — припокрива се с CodeQL за семействата на OWASP; свържете базовата ѝ линия с рачет или я премахнете.

## Свързана документация

- Верига на доставки (произход, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — набор от ключове за контрол на четността

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, работа `i18n-ui-coverage`). Сравнява набора листни ключове на всеки `src/i18n/messages/<locale>.json` със `en.json` и се проваля на всеки липсващ или допълнителен лист, независимо кога е добавен ключът. `__MISSING__:` контейнерите се считат за присъстващи (тяхното съдържание е работа на портала за съотношение). Това е абсолютното допълнение към двата diff-based/percentage порта: `check-ui-keys-coverage` налага 80% под на локал (43 липсващи ключа от ~ 13 000 все още четат 99,7%) и `check-new-key-coverage` преценява само ключовете, които PR добавя към `en.json`. Пакет от локали се генерира от `en.json` на деня, в който неговият клон е изрязан и се превежда в продължение на дни, докато базата продължава да добавя ключове; самата партида PR не добавя ключ, така че и двете братя и сестри мълчаха, когато партида 1 (#13044) получи 43 къси ключа в девет локализации, а партида 2 (#13660) 10 ключа в осем (2026-09-15). Поправете червено с `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra` лист означава, че източникът го е изпуснал — `sync-ui-keys` го изпуска (`--prune-extra`, по подразбиране). `--warn` докладва без грешка. `--catalog=cli` изпълнява същото сравнение върху `bin/cli/locales` (`npm run i18n:check-keys:cli`); и двете стъпки живеят в работа `i18n-ui-coverage`. Абсолютната проверка е само в режим на издаване: функция PR вижда `SKIP reason=pr-mode` и корекцията се изпълнява при опресняване на версията или вълна на превод, никога в функция PR; PR, който променя локалните каталози, вместо това преценява всеки от тях спрямо базата за сливане (вижте "Два режима" под задача `i18n-ui-coverage`).

#### `check-new-key-coverage` — нов ключ i18n порта

Брат или сестра на `check-ui-value-drift`. Това хваща английска стойност, която беше** пренаписан** докато преводите му бяха изоставени; този хваща английски ключ, който беше** добавен** докато някои локали никога не са го получили.

`check-ui-keys-coverage` не може да види този клас: той налага процентен под на локал и единадесет липсващи ключа от ~ 13 000 оставят покритие на 99,9%. Процент на език не може да изрази „тази функция е изпратена непреведена“ — цяла функция може да се приземи на нов локал без текст и никога да не премести числото.

Инцидентът, който кодира: Фаза 3 на Orchestration Canvas преведе своите единадесет ключа в 42-те локала, които съществуваха по това време. Часове по-късно партидата на езика на ЕС (#13044) пренесе репото до 51 локализации, а деветте новодошли (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) така и не ги получиха. `deepMergeFallback` замества английски за отсъстващ ключ, така че режимът на повреда беше непреведен UI а не празен UI — реален и безшумен по конструкция.

Като негов брат е** разл** , сравнявайки английски в базата за сливане с работното дърво, така че съществуващите пропуски остават замразени и порталът не се нуждае от миграция, за да се включи.

**Маркерът `__MISSING__:<english>` не го удовлетворява (от 2026-09-17).** Преди това беше документирано отлагане — времето за изпълнение се връща към правилния английски — докато осем функции PRs на 2026-09-16 добавиха 61 ключа и поставиха маркера във всичките 65 локала вместо превод: този порт прие всеки един, нищо не блокира PRs и блокиращият порт за реално съотношение на превод след това се провали при съвета за освобождаване за всички (pt-BR 3,2 % > 2,5 % + 0,5). Маркерът вече се оценява като липсващ превод. Режим на пускане само от 2026-11-13: функция PR вижда `SKIP reason=pr-mode` и при пускането PR (`BASE_REF=origin/main`) порталът преценява всеки ключ, добавен от цикъла. Поправете червено в опресняването на изданието или вълната на превод с `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` или всички локали паралелно с `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, откъснат-безопасен, отказва да стартира без `OMNIROUTE_TRANSLATION_*` env). Ключ, който трябва да остане английски (закрепено product/engine/flag име), принадлежи на `scripts/i18n/untranslatable-keys.json`, никога зад маркер. `vi` забранява директно маркерите (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — порта за паркиран тест

Файл в `exclude` списъка на `vitest.config.ts` е тест, който не се изпълнява и изглежда като покритие за всеки, който чете дървото. Шестдесет и два файла, натрупани зад коментара `// #8618 — pre-existing failure; remove this exclusion when fixed`. Издание #8618 беше затворено на 2026-08-11, докато списъкът, който проследяваше, нарасна от 45 записа на 62, като всеки нов наследява коментар, сочещ мъртъв проблем. Когато списъкът най-накрая беше измерен файл по файл (#13204),** 51 от 62 преминаха срещу текущото дърво без промяна на източника** .

Портата изисква всяко изключване, което се разрешава в реален файл, за (a) да назове проблем с проследяването и (b) да се появи в `config/quality/vitest-exclusions.json` с измереното си състояние, така че добавянето на такова е разлика, която може да бъде прегледана в специален файл, а не още един ред в масив от 60 записа. Той умишлено не изпълнява отново изключените тестове —, които струват ~ 10 минути и принадлежат към периодична работа; инвентарните записи кога всяко е последно измерено.
