# Release Checklist (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Оптимизированный процесс выпуска версий, который использует навыки работы с кодом Claude для автоматизации.
>
> **Сохраняйте queue/branch зеленым между выпусками:** см. [RELEASE_GREEN.md](./RELEASE_GREEN.md) (семейство `/green-prs` + `npm run check:release-green` + `/babysit` + nightly). Периодически запускаю эту — и особенно** до** этот контрольный список — заставляет выпуск PR начинаться с зеленого цвета.

## Кратко

```bash
# 1. Обновите версию и сгенерируйте CHANGELOG (навык)
/version-bump-cc patch    # или minor/major

# 2. Запустите локальную проверку качества
npm run check              # линтинг + тесты
npm run test:coverage      # полная проверка покрытия (60/60/60/60)

# 3. Выполните сборку и дымовое тестирование
npm run build
npm run test:e2e           # необязательно, но рекомендуется

# 4. Сгенерируйте выпуск (навык)
/generate-release-cc

# 5. Выполните развёртывание (навык)
/deploy-vps-both-cc        # или akamai-cc / local-cc

# 6. Соберите свидетельства выпуска (навык)
/capture-release-evidences-cc
```

## npm Trusted Publishing (по умолчанию, начиная с версии 3.8.51) — размещается по запросу, напрямую в качестве резервного варианта

`npm-publish.yml` публикует через** Доверенная публикация npm (OIDC)** по умолчанию: задание `stage-npm` (размещенное на Github) обменивает id-токен GitHub на кратковременные учетные данные npm для этого запуска. — нет долгоживущего токена npm в секретах репозитория, нет приглашения 2FA, происхождение прилагается. Это обход санкций npm сейчас, когда токены, пропускающие 2FA, выводятся из эксплуатации; он восстанавливает полностью автоматический поток, который был в проекте до версии 3.8.48, сохраняя при этом гарантию WS1.3 (утекший токен не может публиковаться отдельно, — нет токена).

**Единоразовая установка (владелец):** npmjs.com пакет → `omniroute` → Настройки → _Надежный издатель_ → GitHub: владелец `diegosouzapw`, репозиторий `OmniRoute`, рабочий процесс `npm-publish.yml` (среда: нет). Пока этого не произойдет, автоматический шаг с `ENEEDAUTH` не будет выполнен: повторная отправка с помощью `publish_mode=staged` (ниже) или `direct`.

**Обязательно перед каждым тегом:** отправьте `npm-publish.yml` с помощью `dry_run=true` при финальном коммите. Он собирает, упаковывает, загружает и устанавливает архив так же, как и при публикации, без публикации; в сводке прогона записывается SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Зеленый** означает, что `publish` и каждая ветка `validate-npm-install` прошли успешно, а задания публикации были пропущены.
- **Красный** означает отсутствие тега: исправьте ветку выпуска и отрепетируйте новую голову.
- Повторите попытку, если отправленный файл изменился после проверки или когда ему больше 24 часов: `npm install` разрешает диапазоны зависимостей в день его запуска.
- Тег переходит к фиксации `main`. Запустите `git fetch origin main`. Если `git diff --name-only <rehearsed commit> origin/main` перечисляет файл, который поставляется, повторите также `main` (`--ref main`).

### Поэтапная публикация (по запросу — `publish_mode=staged`)

Рабочий процесс npm-publish больше не публикует напрямую: он загружает упакованный tar-архив (`check:pack-boot`), а затем запускает `npm stage publish` — точные байты запаркованы в реестре,** не устанавливается** пока владелец не одобрит. Человеческие ворота 2FA переместились AFTER доказательству, а не перед ним.

**Порядок действий владельца после того, как рабочий процесс станет зеленым:**

1. `npm stage list omniroute` — найти идентификатор этапа (также напечатанный в сводке рабочего процесса).
2. Проверьте промежуточные байты (рекомендуется): `npm stage download <id>`, затем установите загруженный архив во временный префикс и загрузите его (`npm run check:pack-boot` автоматизирует тот же пакет → install → загрузочный вердикт в CI).
3. `npm stage approve <id>` — приглашение 2FA IS опубликовать. `npm stage reject <id>` отбрасывает.
4. Сеть после публикации: средство проверки после публикации (WS1.4 плана v3.8.49) устанавливает опубликованную версию из общедоступного реестра в чистый контейнер и загружает ее.

**Аварийный запасной вариант:** `workflow_dispatch` с `publish_mode=direct` восстанавливает устаревший непосредственный `npm publish` (используйте только в том случае, если сама промежуточная обработка ведет себя неправильно; запишите причину).

**Единоразовое усиление (владелец npmjs.com):** настроить доверенного издателя для `omniroute` в поэтапном режиме, чтобы утекший долгоживущий токен не мог `npm publish` напрямую из любого места. — CI может работать только в промежуточном режиме; только релизы 2FA владельца.

**Книга со сломанными артефактами (без изменений):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` как рефлекс по умолчанию (минуты, обратимый); `npm unpublish` только внутри окна 72h/no-dependents и никогда в качестве первого хода. Docker: никогда не перезаписывать тег версии. Откат — переназначает `latest` на последний хороший дайджест.

**Docker Hub `latest` (требуется для каждой стабильной публикации SemVer ):** рабочий процесс `docker-publish` должен пометить** оба** `X.Y.Z` и, когда `should-promote-latest.sh` согласуется, это самый высокий стабильный SemVer, `:latest` с** тот же дайджест** . После задания: дайджест Hub `latest` равен новому дайджесту SemVer, а `last_updated` перемещен. Не оставляйте `:latest` в более старой сборке, пока в примечаниях к выпуску говорится об исправлениях, которые существуют только в git. Для создания кратких руководств используйте `:latest`; GitOps должен продолжать закреплять `X.Y.Z`. См. [каналы выпуска Docker](../guides/DOCKER_GUIDE.md#release-channels) и #10317.

**Репозиторий организации Docker Hub (`cheaperinference/omniroute`):** Docker Hub не может перемещать репозиторий между пространствами имен, поэтому `diegosouzapw/omniroute` сохраняет историю извлечений и каждый выпуск, а задание `mirror-org-dockerhub` `docker-publish` копирует каждую выпущенную версию (и `:latest` при повышении уровня) из `ghcr.io/cheaper-inference/omniroute` в репозиторий организации. Ему нужны секреты `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; без них задание остается зеленым с предупреждением «зеркало Docker Hub org пропущено», а другие реестры публикуются нормально. Чтобы позже опубликовать там выпущенную версию, запустите** Действия → Зеркальное отображение образа Docker в Docker Hub организации → Запуск рабочего процесса** с `version=X.Y.Z` (и `promote_latest` для самой высокой стабильной версии): он копирует существующие образы без перестройки. Обзор Docker Hub этого репозитория настраивается вручную: API, который его редактирует, отклоняет токены доступа организации. Вставьте содержимое `deploy/dockerhub/README.md`— того же файла, который рабочий процесс публикации отправляет в `diegosouzapw/omniroute`.

Тот же рабочий процесс также копирует каждый выпуск в устаревший пакет GHCR `ghcr.io/diegosouzapw/omniroute` до 30 июня 2027 г., поэтому установки, все еще закрепленные за ним, продолжают обновляться; его индекс содержит описание «перемещено в `ghcr.io/cheaper-inference/omniroute`». Ему нужен секрет `GHCR_LEGACY_TOKEN` (классический токен личного доступа `diegosouzapw` с `write:packages`); без него задание пропускается с предупреждением «Устаревшее зеркало GHCR пропущено».

### Изображение-кандидат на замороженный выпуск

`docker-publish` пропускает отправку обновлений в ветку выпуска, как только она перестает быть веткой по умолчанию. Прежде чем помечать теги, запустите вручную** изображение кандидата Docker** с `ref` установленным для ветки замороженного выпуска или полной фиксации SHA. Рабочий процесс создает образ, выполняет дымовое тестирование входа и паролей и по умолчанию сохраняет образ как артефакт трехдневного запуска без его публикации.

### Изображение DigitalOcean Marketplace

Как только рабочий процесс достигнет ветки по умолчанию, [рабочий процесс образа DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) может успешно завершиться.** Публикация в Docker Hub** бегите за стабильным тегом. Переменная репозитория `DO_MARKETPLACE_AUTO` по умолчанию отправляет вручную только в том случае, если она не установлена или `off`. Используйте `build` для снимка и дымового теста HTTPS или `submit`, чтобы также отправить протестированный снимок на проверку. Автоматические запуски пропускают версии с существующим снимком.

Вручную отправьте версию выпуска для перестройки. По умолчанию `submit=false` строит и проводит дымовые тесты; `submit=true` также подчиняется. Оба триггера требуют соответствия дайджеста для тега выпуска и `cheaperinference/omniroute:latest`. См. [комплект изображений](../../deploy/digitalocean/README.md) для получения учетных данных и проверки листинга.

## Ускоренный процесс для хотфиксов (метка `hotfix`)

PR с меткой `hotfix` пропускает ресурсоёмкую матрицу CI (E2E с 9 шардами, контроль порогов покрытия,
quality-gate, quality-extended), сохраняя быстрые и информативные проверки: сборку,
шарды модульных тестов, интеграционные тесты, vitest, линтинг/проверку типов, синхронизацию документации, `check:pack-artifact`
и проверку запуска из tarball (`check:pack-boot`). Цель: получить зелёный статус не более чем за 15 минут вместо ~33 минут.

**Политика допуска — обязательны все четыре условия (по модели аварийных процессов Chromium/VS Code/Node):**

1. **Критичность**: продакшен не работает — опубликованный артефакт аварийно завершается при запуске /
   требуется исправление безопасности / затронут каждый пользователь релиза. «Важно» не означает «сломано».
2. **Полномочия**: метку `hotfix` применяет только владелец репозитория. Сама метка ЯВЛЯЕТСЯ
   одобрением — никогда не назначайте её самостоятельно в PR кампании.
3. **Доказательства**: в описании PR есть ссылка на предыдущий полностью успешный ресурсоёмкий запуск (набор проверок,
   который повторно выполнили бы пропущенные задания), а также собственный тест исправления, сначала завершавшийся ошибкой, а затем успешно.
4. **Объём изменений**: только cherry-pick — минимальное исправление, без рефакторинга и попутных изменений.

Пропущенные проверки покрытия/порогов повторно выполняются при следующем полном запуске в
ветке релиза (непрерывное поддержание зелёного статуса релиза) — ускоренный процесс пропускает ОЖИДАНИЕ, но не проверку.
Изменения только в тестах (все файлы находятся в `tests/`, ни одного в `tests/e2e/`) автоматически пропускают
матрицу E2E без какой-либо метки.

## Подробный контрольный список

### Предварительная версия

- [ ] Все PRs предназначенные для этой версии, объединены с `release/vX.Y.0`
- [ ] Все открытые элементы Linear/issue для этой версии закрыты или перенесены на следующую веху.
- [ ] CI зеленый на ветке `release/vX.Y.0`
- [ ] В коде нет маркеров `TODO(release)` : `grep -r "TODO(release)" src/ open-sse/`
- [ ] Базовый образ Docker `runtime-os` обновлен (в настоящее время `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Версия и журнал изменений

- [ ] Запуск `/version-bump-cc <patch|minor|major>` (навык Claude Code )
  - Удары `package.json`, `electron/package.json`
  - Восстанавливает `CHANGELOG.md` из коммитов git с момента последнего тега.
  - Обновления значков README.md
- [ ] Вручную просмотрите CHANGELOG.md и при необходимости очистите сообщения о фиксации.
- [ ] Убедитесь, что последний раздел semver в `CHANGELOG.md` равен версии `package.json`
- [ ] Оставьте `## [Unreleased]` в качестве первого раздела журнала изменений для предстоящей работы.
- [ ] Обновление `docs/openapi.yaml` → `info.version` должно соответствовать версии `package.json`

### Качество кода

- [ ] `npm run lint` — 0 ошибок (предупреждения уже существуют)
- [ ] `npm run typecheck:core` — очистить
- [ ] `npm run typecheck:noimplicit:core` — чистый (строгий)
- [ ] `npm run check:cycles:ratchet` — в пределах замороженного потолка `metrics.cycles` (голый `check:cycles` выходит из 1 в любом цикле, #15281)
- [ ] `npm run check:any-budget:t11` — в рамках бюджета
- [ ] `npm run check:route-validation:t06` — очистить
- [ ] `npm run check:node-runtime` — соответствует минимальному уровню времени выполнения (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` в `src/shared/utils/nodeRuntimeSupport.ts`; согласовано с `package.json` `engines`)

### Тестирование

- [ ] пропуск `npm run test:unit` —
- [ ] проход `npm run test:vitest` — (сервер MCP, autoCombo, кеш)
- [ ] `npm run test:coverage` — ворота 60/60/60/60 удовлетворены (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (если изменения касаются DB /обработчиков)
- [ ] `npm run test:combo:matrix` — pass (матрица комбинированных стратегий: детерминированно подтверждает решения по выбору всех 22 общедоступных стратегий маршрутизации; запускается при касании комбинированной маршрутизации, разрешения стратегии или резервной логики)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (закрытый дым реального восходящего потока; создает снимок DB только для чтения из VPS `root@192.168.0.15`; обращается к реальным провайдерам, требует кредитов; никогда не запускается в CI; без шлюза пропускает чисто)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live Smoke: 7 сценариев HTTP против живого сервера `.15` через простой узел ESM; требуется `ssh root@192.168.0.15`; creates/deletes только комбинации `__live_test__*` ; работает с реальными провайдерами; никогда не запускается в CI)
- [ ] `npm run test:e2e` — pass (изменения UI )
- [ ] `npm run test:protocols:e2e` — pass (изменения MCP/A2A )
- [ ] пропуск `npm run test:ecosystem` —

### Крючки (проверено Husky)

Хуки Husky находятся в `.husky/` и автоматически запускаются при операциях git.

- **предварительная фиксация:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **предварительный толчок:** быстрые детерминированные вентили — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (активированы 13 июня 2026 г.). Намеренно исключает `test:unit` (медленный; покрывается заданием CI `test-unit` ).
  - Запустите `npm run test:unit` вручную, прежде чем отправлять ветки релизов.

Если перехват не удается: устраните основную проблему, не обходите ее с помощью `--no-verify`.

### Обычные коммиты

Все коммиты, связанные с выпуском, должны соответствовать формату `type(scope): subject`.

**Допустимые типы:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Допустимые области действия:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Критические изменения: добавьте нижний колонтитул `BREAKING CHANGE:` или `!` после области действия (например, `feat(api)!: drop /v0`).

### Документация

- [ ] `npm run check:docs-sync` проходит (автоматический запуск по предварительной фиксации)
- [ ] `npm run check:docs-all` проходит. Его рекомендательный `check:deprecated-versions` помечает версии, явно приписываемые OmniRoute (3.6.x и более ранние), и игнорирует даты.
- [ ] `npm run check:env-doc-sync` завершает работу 0 код — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` контракт env не поврежден
- [ ] `npm run check:doc-links` завершает работу 0 — нет неработающих внутренних ссылок на уценку после реструктуризации
- [ ] `docs/architecture/ARCHITECTURE.md` рассмотрен для дрейфа storage/runtime
- [ ] `docs/guides/TROUBLESHOOTING.md` проверен на переменную окружения и операционный дрейф
- [ ] Если `.env.example` изменился: `docs/reference/ENVIRONMENT.md` обновлен.
- [ ] Если новая функция имеет UI: `docs/guides/USER_GUIDE.md` упоминает об этом.
- [ ] Если новая функция имеет API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` обновлено
- [ ] Если новая функция представляет собой модуль: существует выделенный `docs/<MODULE>.md`
- [ ] Если изменение критично: `docs/guides/TROUBLESHOOTING.md` есть примечание о миграции.

### i18n

- [ ] `npm run i18n:check` выходит из 0 состояния перевода — (`.i18n-state.json`) синхронно с исходными документами (в строгом режиме нет смещенных источников; рекомендации по режиму предупреждения приемлемы для доработок документа в последнюю минуту, но перед пометкой тегов должно быть 0)
- [ ] `npm run i18n:check-ui-coverage` выходит из 0 — для каждой локали UI при минимальном покрытии 80 % или выше.
- [ ] `npm run i18n:sync-ui:dry` сообщает об 0 отсутствующих ключах во всех 66 целевых локалях (все локали, кроме источника `en` )
- [ ] Если исходная документация на английском языке изменилась, запустите `npm run i18n:run` (требуется `OMNIROUTE_TRANSLATION_API_KEY` в `.env`) перед добавлением тегов.
- [ ] Если вклад в перевод незначителен, его можно отложить до следующего выпуска (следить в CHANGELOG).

### Миграция базы данных

- [ ] Если у `src/lib/db/migrations/` есть новые файлы:
  - [ ] Каждая миграция идемпотентна (`CREATE TABLE IF NOT EXISTS` и т.д.).
  - [ ] Миграции, заключенные в транзакции
  - [ ] Нумерация правильная (без пропусков в последовательности)
- [ ] Проверьте новую установку: удалите `~/.omniroute/omniroute.db` и запустите `npm run dev`
- [ ] Тестирование существующей установки: резервное копирование DB, запуск миграции, проверка схемы.
- [ ] файлы WAL (`-wal`, `-shm`) обрабатываются правильно, если миграция перезаписывает таблицы

### Каталог поставщиков (проверено Zod)

- [ ] Схема `src/shared/constants/providers.ts` Zod действительна во время загрузки
  - [ ] У всех провайдеров есть обязательные поля (`id`, `label`, `kind` и т. д.).
  - [ ] `freeNote` предоставлен для новых бесплатных провайдеров
  - [ ] Поставщики OAuth зарегистрировали `oauthConfig` в `src/lib/oauth/constants/oauth.ts`
- [ ] Если добавлен новый провайдер: соответствующий исполнитель в `open-sse/executors/`
- [ ] Если формат не OpenAI: переводчик в `open-sse/translator/`
- [ ] Модели зарегистрированные в `open-sse/config/providerRegistry.ts`
- [ ] Модульные тесты в `tests/unit/` охватывают классификацию и маршрутизацию поставщиков

### Рабочий стол (Electron)

Если `electron/` изменился:

- [ ] `npm run electron:smoke:packaged` проходит
- [ ] Сборки проверены хотя бы на одном из `:win`, `:mac`, `:linux`
- [ ] Срок действия сертификатов подписи кода не истек (при подписании)
- [ ] версия `electron/package.json` соответствует корню `package.json`
- [ ] Указатель канала автоматического обновления обновляется при выпуске на `stable`

### Макет сборки

В репозитории используются три отдельных выходных каталога — никогда их не смешивайте:

| Каталог   | Цель                                                          | Отслеживается?   |
| --------- | ------------------------------------------------------------- | ---------------- |
| `src/`    | Источник приложения (TypeScript / TSX)                        | Да               |
| `.build/` | Построение промежуточных продуктов — `next build` (`distDir`) | Нет (gitignored) |
| `dist/`   | Поставляемый пакет npm — собранный `assembleStandalone`       | Нет (gitignored) |

> **Примечание оператора:** каталог удаленного образа VPS остается `/usr/lib/node_modules/omniroute/app/`. Только** в репо** Вывод сборки перемещен (`app/` → `dist/`). Навыки развертывания rsync содержимого `dist/` в удаленный каталог `app/` — не требуют изменения пути VPS.

**Поток одиночной сборки:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Запустите NOT `npm run build` а затем отдельный `npm run build:cli` для развертывания — используйте `npm run build:release`, который выполняет чистую перестройку + Sentinel с помощью одной команды.

### Проверка артефакта

- [ ] `npm run build:release` добивается успеха, а `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` или другой локальный остаток
- [ ] `dist/server.js` существует после сборки
- [ ] Необязательный локальный дым во время выполнения пакета: `npm run dev:candidate -- validate` после того, как `npm run dev:candidate -- build` загружает упакованный tar-архив на изолированном `DATA_DIR` и проверяет `/api/health` + `/v1/models` (см. [Золотой путь вклада](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Маркировка и выпуск

- [ ] Прежде чем объединить релиз PR: каждая часть** проверка установки Docker** преуспел с головой. Закрытие PR отменяет запуски, которые он все еще находится в очереди или находится в процессе.
- [ ] Перед тегом: репетиция `npm-publish.yml` (`dry_run=true`) выделена зеленым цветом для фиксации тега ( [подробности](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] В выпуске PR head задания `Lint`, `Build` и `Unit Tests` завершались как `success`. `Gate / CI` также проходит, если они были пропущены
- [ ] После слияния запустите `git fetch origin main` и сравните файлы: `git diff --name-only <release PR head> origin/main`. Отсутствие вывода означает, что `main` имеет те же файлы, что и PR. Перед тегом дождитесь выполнения каждого задания `main`, поскольку некоторые из них выполняются только там, например `Ecosystem E2E` и `Electron Package Smoke`. Исключением являются `Unit Tests`, который уже передан PR, и задания, которым они нужны: `Coverage`, `SonarQube`, `Gate / CI` и `CI Dashboard`. Прочтите их, когда пробег закончится. Красное задание останавливает тег, пока кто-нибудь его не прочитает. Любой вывод означает ожидание всего выполнения. В любом случае репетиция npm и установка Docker, описанная выше, остаются обязательными.
- [ ] Запустите `/generate-release-cc` (навык Claude Code ):
  - Создает тег `vX.Y.Z`
  - Нажимает тег и ветку
  - Открывает выпуск GitHub с телом журнала изменений.
  - Прикрепляет установщики Electron (если встроены)

Статистика выпуска берется из `CHANGELOG.md` тега, поэтому перед добавлением тегов проверьте ее итоговые данные. Орган, составленный до последней сверки, может иметь другие пункты. Рендеринг обоих файлов вместе** после пометки** и остановитесь, если рендеринг не удался. Полный реестр может превышать ограничение GitHub в 125 000 символов, поэтому он помещается во вложение, а тело сохраняет курируемый черновик с помеченной статистикой.

- [ ] Или вручную:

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

Третий аргумент — кураторский проект Markdown: примечания к обновлению, основные моменты и кредиты. Без него в теле остается только статистика тегов и указатель на вложение.

Используйте новый выходной каталог. Черновик должен включать один раздел `Release by the numbers` с обеими строками участников. Если присутствует соседняя метка `Entries by type`, за ней должна следовать таблица. Средство визуализации заменяет сгенерированные таблицы версией с тегами и сохраняет окружающие выделения; он никогда не читает журнал изменений рабочего дерева и не пересчитывает итоговые данные участников. Проверьте визуализированное тело и ресурс перед публикацией или обновлением релиза GitHub. Не публикуйте предыдущую версию.

### Развертывать

Навыки развертывания используют легкий поток rsync — no `npm pack`, no `npm i -g`:

- [ ] Используйте навык развертывания, соответствующий цели:
  - `/deploy-vps-local-cc` — локальный VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Акамай VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — оба
- [ ] Перед развертыванием подтвердите `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Сборка должна выполняться там, где существует `node_modules` (основная проверка или рабочее дерево `npm ci`'d — NOT рабочее дерево с символической ссылкой)
- [ ] Развернутый экземпляр дымового теста:
  - Откройте `/dashboard/health` →, проверьте, соответствует ли строка версии версии релизу
  - Запустите запрос `/v1/chat/completions` к известному провайдеру
  - Убедитесь, что `/api/monitoring/health` возвращает автоматические выключатели `CLOSED`
  - Подтвердите ответ транспорта MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Пост-релиз

- [ ] Прежде чем открывать PR, которая возвращает `main` в следующую ветку выпуска, запустите правило каталога, с которым столкнется PR. Запустите его в собственной ветке PR(в ветке выпуска он печатает `SKIP`), установив `BASE_SHA` в конец ветки выпуска: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, затем снова с помощью `--catalog=cli`. Откройте PR готовый для просмотра, а не черновик.
- [ ] Запуск `/capture-release-evidences-cc` (навык Claude Code )
  - Содержит новые функции WebP screenshots/recordings
  - Прикрепляется к примечаниям к выпуску или сообщению в блоге.
- [ ] Обновление обсуждений GitHub / Discord с анонсом выпуска
- [ ] Открыть этап для следующей версии
- [ ] Если критично: закрепите обсуждение или опубликуйте в `news.json` баннер в приложении.

### Радарные ворота для публичного запуска

Объявление радара намеренно связано с `active: false`. Активация — это отдельное изменение после подтверждения каждого пункта ниже:

- [ ] Все составные PRs радара объединены, а подсказка CI становится зеленой.
- [ ] Разверните и подтвердите, что экраны радара видны по умолчанию, а синхронизация каналов неактивна до тех пор, пока вы не согласитесь.
- [ ] Дымите `GET /planos`, `/termos`, `/privacidade` и `/reembolso` на указанном хосте Radar.
- [ ] Оператор записи identity/contact/address и юридическая проверка, одобренная владельцем, в частной службе
- [ ] Используйте Stripe Checkout и подписанный вебхук только в тестовом режиме.
- [ ] Осуществите одну зашифрованную доставку транзакционной электронной почты с помощью утвержденной sender/domain
- [ ] Докажите восстановление из резервной копии и одно контролируемое исследование, ограниченное бюджетом.
- [ ] Утвердите политику проверки BRL/PIX прежде чем принимать доказательства пожертвования.
- [ ] Включите общедоступную кассу только после предыдущих шлюзов, затем активируйте новый `news.json` ID
- [ ] Убедитесь, что главный баннер использует локализованную копию и новый ID появляется снова после закрытия старого ID

## Дымовая проверка встроенных сервисов (v3.8.4+)

Перед выпуском любого релиза, включающего изменения встроенных сервисов, проверьте:

### Запуск с чистой БД (выявляет конфликты миграций — добавлено после хотфикса v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — подождите 10 с, пока завершится запуск
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` возвращает `"9router"` (НЕ 404 и НЕ 500). Это подтверждает, что миграция `071_services.sql` применена и строка добавлена.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` возвращает 3 строки.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` возвращает 2 строки (подтверждает применение `070_webhooks_kind_metadata.sql`).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` выполняется успешно — защищает от будущих конфликтов.

### 9Router

- [ ] `POST /api/services/9router/install` возвращает 200 с `installedVersion` менее чем за 2 мин
- [ ] `POST /api/services/9router/start` возвращает 200 и `state: "running"` менее чем за 30 с
- [ ] `GET /api/services/9router/status` сообщает `health: "healthy"`
- [ ] `POST /v1/chat/completions` с `"model": "9router/auto/..."` возвращает 200 (сквозная маршрутизация через 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` отображает нативный интерфейс 9Router внутри прокси (без прямого iframe с `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` возвращает `{ keyRotated: true }`, а сервис корректно перезапускается
- [ ] `POST /api/services/9router/stop` возвращает 200 и `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` возвращает поток SSE с событием `snapshot`, содержащим последние строки
- [ ] Установка в окружении без `npm` в PATH возвращает 500 с понятным сообщением об ошибке (без трассировки стека)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` возвращает 200 менее чем за 2 мин
- [ ] `POST /api/services/cliproxy/start` возвращает 200 и `state: "running"` менее чем за 30 с
- [ ] `GET /api/services/cliproxy/status` сообщает `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` возвращает 200 и `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` возвращает поток SSE

### Проверка регрессий безопасности

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` возвращает `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` возвращает `403 LOCAL_ONLY`
- [ ] Ответы с ошибками от `/api/services/*` не содержат `err.stack` или абсолютных путей к файлам

## v3.8.0 проверки +

Перед отправкой любого выпуска v3.8.x проверьте следующие дополнительные элементы:

- [ ] `omniroute --tray` загружается на macOS (systray2 установлен в `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` загружается на Linux (требуется DISPLAY; корректная ошибка, если не установлено)
- [ ] `omniroute --tray` загружается на Windows (PowerShell NotifyIcon, без дополнительных двоичных файлов)
- [ ] `omniroute config tray enable` создает запись автозапуска; отключить удаляет его
- [ ] `npm install -g omniroute@<this-version>` запускает постустановку без фатального выхода
- [ ] Путь обновления сохраняет необязательные deps: `omniroute update --apply` и средство автоматического обновления запускают `npm install -g … --include=optional` поэтому `optionalDependencies` (better-sqlite3, keytar и стек llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) сохраняются после обновления. Для уровня ultra `modelPath` SLM также требуется модель tinybert, автоматически загружаемая в `${DATA_DIR}/models/llmlingua` при первом использовании. Затем Postinstall (`scripts/build/colocateOptionals.mjs`) совмещает необязательное замыкание SLM с `dist/node_modules`, чтобы рабочий разрешал экземпляр SINGLE `@huggingface/transformers` ^4.3.2 — автономная трассировка объединяет только преобразователи, а не динамически импортируемые дополнительные параметры, поэтому без этого рабочий процесс загружал бы llmlingua-2 против корневых преобразователей, и уровень SLM автоматически открывался бы при сбое.
- [ ] `omniroute status` работает без `.env` (путь токена CLI, только петля)
- [ ] `curl http://localhost:20128/api/shutdown` возвращает 401 (всегда защищенный маршрут)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` возвращает 401 (защита шлейфа)
- [ ] Среда выполнения SQLite преобразуется в `bundled` при первом запуске (входящий в комплект двоичный файл действителен для платформы)
- [ ] Среда выполнения SQLite возвращается к `runtime` при удалении `node_modules/better-sqlite3`
- [ ] Интеллектуальный фильтр MCP сжимает реальный вывод `playwright-mcp browser_snapshot` (уменьшение ≥ на 50 %)
- [ ] Все 10 файлов `skills/omniroute*/SKILL.md` доступны для публичного скачивания через необработанный GitHub URL
- [ ] Мастер адаптации показывает этап обзора уровня «Как это работает» при новой настройке
- [ ] Виджет покрытия уровня домашней панели управления показывает количество configured/active

---

## Вырезано из версии 3.9.0 LTS (репетировано в версии 3.8.58)

После v3.8.59 следующая версия — 3.9.0, и ее вершина становится двумя долгоживущими ветвями: `stable/v3` (строка v3 LTS, npm `latest`) и `develop` (v4, обновленная до 4.0.0, npm `nightly`). Модель branch/channel, порт пересылки и метки находятся в [RELEASE_STRATEGY](./RELEASE_STRATEGY.md) ; план находится в [ROADMAP](../../ROADMAP.md) (этап 3). Разрез выполняется один раз; 3.8.58 репетирует его вплотную на форке, а 3.8.59 закрывается [чек-листом GO/NO-GO](./LTS_GO_NO_GO.md).

### Пробный запуск (только чтение, безопасно в любое время)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` ничего не выполняет: он читает git и `gh` и печатает всю последовательность предварительных условий — (источник разрешается, исходный репозиторий имеет полную историю — мелкий клон не может отправить `stable/v3`, принимающая сторона отклоняет пакет у первого привитого родительского элемента, поэтому вырезается из полного клона или `git fetch --unshallow origin`, сначала существует предыдущий тег —, `package.json` — целевая версия, проблема `release-freeze` открыта, в существующей ветке выпуска нет открытой проблемы `Release branch not green` — несуществующая ветвь сообщает о `?` неизвестно, никогда не зеленая омни-очередь — выдает выпуск PRs (G11: `config/merge-queue/config.json` действителен, его `bases` управляет веткой выпуска, `mode` `live`, его метка существует), набор правил `release/*` по-прежнему блокирует удаление и принудительное нажатие, а `stable/v3` и `develop` еще не существуют), два шага ветвления, которые запускают неактивный рабочий процесс и условия `if:` становятся истинными (и которые остаются (закрыто переменной репозитория или закреплено в каноническом репозитории), ожидаемые теги dist (`latest` → 3.9.0, `next` и `nightly` пусты) и откат. Выход `0` = `RESULT: READY`, `1` = не удалось выполнить предварительное условие блокировки (`✗`), ошибка использования `2` =. `--advisory <id,...>` переводит проверку в предупреждение (`!`), не скрывая ее.

Запустите пробный прогон реальной версии, пока заморозка выпуска 3.9.0 еще открыта — ветки создаются после тега и до того, как Фаза 12c отменит заморозку.

### Репетиция 3.8.58 (только форк)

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

Коммит разработки создается с использованием git сантехники (рабочее дерево не затрагивается) и объединяет те же пять файлов, что и коммит с циклическим открытием: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` и `docs/openapi.yaml`. Секция `[4.0.0]` CHANGELOG и ее зеркала i18n открываются на `develop` позже, перед первым PR. Скрипт никогда не меняет npm dist-tags — повторяет их в чистом пакете.

### Артефакт предварительного просмотра PR (создайте один раз, продвигайте те же байты)

`.github/workflows/preview-artifact.yml` собирает один производственный архив из головы PR и проверяет именно эту сборку (#8084 срез (a)). Только PRs с тем же репозиторием; ничего не публикуется.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Запуск выполняет `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, упаковывает tar-архив, запускает `npm run check:pack-boot` (поддельные секреты, каталог эфемерных данных), переупаковывает и завершается сбоем, если дайджест не идентичен, затем записывает `artifact-identity.json` (head SHA, базовый SHA, хеш файла блокировки, платформа, арка, узел ABI, пакетный сборщик, политика сборки — `scripts/release/artifact-identity.mjs`) и подтверждает tar-архив в отдельная работа. Продвижение предварительной версии означает установку этого архива: никогда не перестраивайте его из исходного кода.

### Вырез (3.9.0, после GO)

1. GO записан в [LTS_GO_NO_GO](./LTS_GO_NO_GO.md)
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` печатает `RESULT: READY`.
3. Создайте ветки на `origin` вручную с помощью команд, которые пробный прогон печатает — который сценарий отказывается отправлять в `origin`. Чтобы повторно использовать проверенный коммит разработки, сначала запустите репетицию `--execute` на наконечнике 3.9.0 для вашей вилки; он печатает оба SHAs, и можно отправить одни и те же коммиты:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Защитите `stable/v3` и `develop` (очередь слияния наборов правил + ) до того, как появится первый PR.
5. Спящие рабочие процессы включаются при наличии ветки: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) и `nightly-v4-build.yml` (собирает `develop`). Перед запуском установите секретный ключ репозитория `secrets.FORWARD_PORT_TOKEN` (чтобы CI работал на прямом порту PRs); ночная публикация отключается до тех пор, пока владелец не установит переменную репозитория `vars.NIGHTLY_PUBLISH` в значение `true` и npm Trusted Publishing не примет `nightly-v4-build.yml`. Разрешение канала — `scripts/release/dist-tag.mjs`, тот же преобразователь, который использует `npm-publish.yml`.
6. Проверьте каналы: `npm view omniroute dist-tags --json` показывает `latest` = 3.9.0 и не показывает `next` / `nightly`, пока не будет опубликована версия 4.
7. Откат, если необходимо: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` и `npm dist-tag add omniroute@3.8.59 latest`.

---

## Откат

Если в релизе обнаружена критическая проблема:

1. `gh release edit vX.Y.Z --prerelease` (помечает релиз как не являющийся последним)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (только если пользователи ещё не начали его использовать)
3. Или: исправление в `release/vX.Y.0` → патч-релиз `vX.Y.(Z+1)`
4. Немедленно сообщите об этом в GitHub Discussions и Discord

## Строгие правила

- Никогда не выполняйте коммиты напрямую в `main`
- Никогда не используйте `git push --force` для веток `main` или `release/*`
- Никогда не пропускайте хуки Husky (`--no-verify`)
- Никогда не добавляйте в коммиты секреты, учётные данные или файлы `.env`
- Покрытие должно оставаться ≥60/60/60/60 (операторы/строки/функции/ветви)
- При изменении рабочего кода в `src/`, `open-sse/`, `electron/` или `bin/` всегда добавляйте или обновляйте тесты

## Автоматическая проверка синхронизации

Перед созданием PR локально запустите проверку синхронизации документации:

```bash
npm run check:docs-sync
```

CI также запускает эту проверку в `.github/workflows/ci.yml` (задача lint).
