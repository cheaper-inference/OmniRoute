# CLI Machine-ID Token (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## Обзор

Команды OmniRoute CLI проходят аутентификацию в локальном API управления с помощью
токена `HMAC-SHA256(machine-id, salt)`, передаваемого в заголовке запроса
`x-omniroute-cli-token`.

Это позволяет подкомандам CLI (`omniroute status`, `omniroute providers` и т. д.)
вызывать конечные точки управления, не требуя от пользователя указывать JWT или
пароль при каждом запуске.

## Как это работает

1. `getMachineTokenSync()` считывает аппаратный компьютер ID через `node-machine-id` (в случае сбоя возвращается к пустой строке, отключая аутентификацию CLI ).
2. Он вычисляет `HMAC-SHA256(machine_id, salt)` и возвращает полный 64-значный шестнадцатеричный дайджест — детерминированный необратимый токен, привязанный к этой машине.
3. CLI отправляет токен как `x-omniroute-cli-token` только на сервер этой машины: петлевая проверка URL (`localhost`, `127.0.0.0/8` или петлевая проверка IPv6) на порту этого сервера. Это порты в `PORT` (20128, если он не установлен), `DASHBOARD_PORT` и `API_PORT`, а также те, которые работающий сервер записал в `<DATA_DIR>/server/.ports/`. Другая программа может ответить на любой другой порт, поэтому используйте там ключ API или контекст. Токен, который вы установили в `OMNIROUTE_CLI_TOKEN` передается в любой цикл обратной связи URL. Запросы, передающие токен, используют `redirect: error`, поэтому локальное перенаправление не может перенаправить его в другой источник. Вместо этого в удаленных контекстах используются токены доступа с ограниченной областью действия. Если деривация недоступна, CLI опускает заголовок, и `omniroute doctor` сообщает об ошибке вместо того, чтобы считать пустой токен действительным.
4. Сервер (`src/server/authz/policies/management.ts`) пересчитывает ожидаемый токен с той же солью и сравнивает его через `timingSafeEqual`, чтобы предотвратить извлечение на основе времени.

## Свойства безопасности

| Свойство                             | Деталь                                                                                                                                                                                                                                                            |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Только петлевая проверка**         | Принимается только в том случае, если в метке доверенного однорангового узла сервера (полученной из реального адреса однорангового узла TCP ) указано замыкание на себя. Заголовку `Host`, управляемому клиентом, никогда не доверяют с точки зрения локальности. |
| **Сравнение в постоянное время**     | `crypto.timingSafeEqual` предотвращает атаки по времени.                                                                                                                                                                                                          |
| **Необратимый**                      | Вывод HMAC не может восстановить идентификатор машины.                                                                                                                                                                                                            |
| **На маршрутах `always` -protected** | Принимается, как и в других маршрутах управления: токен проверяется перед `isAlwaysProtectedPath()`, который сохраняет эти маршруты заблокированными только при отключении входа в систему.                                                                       |
| **Неэкспортируемый**                 | Токен никогда не записывается на диск и не регистрируется.                                                                                                                                                                                                        |

## Соль по умолчанию (случайная для каждой установки)

Если `OMNIROUTE_CLI_SALT` не задана, в качестве соли используется случайная шестнадцатеричная строка из 64 символов, которая генерируется один раз и сохраняется в `<DATA_DIR>/cli-token-salt.json` (режим `0600`), а не зафиксированный в репозитории литерал `omniroute-cli-auth-v1`. Как `getActiveSalt()` в `src/lib/machineToken.ts`, так и его аналог в `bin/cli/utils/cliToken.mjs` считывают один и тот же файл, поэтому сервер и каждый вызов CLI в этой установке используют одно и то же значение. Зафиксированный в репозитории литерал используется только как резервный вариант в крайнем случае, когда сохранённую соль или соль из переменной окружения пока невозможно получить (например, при новой установке только CLI до первого запуска сервера). Это устраняет уязвимость прежнего фиксированного значения по умолчанию: `/etc/machine-id` обычно доступен для чтения всем пользователям, поэтому в противном случае любой локальный пользователь мог бы получить тот же токен для каждой установки, в которой `OMNIROUTE_CLI_SALT` никогда не задавалась.

Если соль не удаётся прочитать или создать, и сервер, и CLI выводят по одному предупреждению на процесс, прежде чем использовать этот резервный вариант для обеспечения совместимости. Предупреждение не содержит соль, токен, путь в файловой системе или необработанную ошибку. Восстановите доступ к `DATA_DIR` или задайте `OMNIROUTE_CLI_SALT`, а затем перезапустите затронутый процесс. Предупреждение делает сбой заметным, но не обеспечивает конфиденциальность общедоступной резервной соли и не отключает аутентификацию CLI. Существующие действительные сохранённые соли и явные переопределения через переменные окружения сохраняют прежние значения токенов.

## Ротация соли

Задайте `OMNIROUTE_CLI_SALT`, чтобы изменить производный токен без внесения изменений в код — эта переменная
всегда имеет приоритет над сохранённой солью, уникальной для каждой установки. После ротации все процессы CLI
на этом компьютере будут автоматически использовать новый токен. Это полезно после утечки списка
процессов, которая могла раскрыть предыдущее производное значение.

```bash
# Постоянная ротация (добавьте в профиль оболочки)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# Убедитесь, что используется новый токен
omniroute status
```

## Устаревший формат (SHA-256, 32 символа) — всё ещё поддерживается

До появления описанного выше формата HMAC CLI формировал токен как
`SHA-256(machineId + salt).hex[0..32]` (32-символьный префикс) в
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` в `src/lib/machineToken.ts`).

Для обратной совместимости сервер принимает **оба** формата: средство проверки формирует
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` и сравнивает
входящий заголовок с каждым из них с помощью `timingSafeEqual`
(`src/server/authz/policies/management.ts` и `src/lib/middleware/cliTokenAuth.ts`).
Таким образом, токен считается действительным, если он соответствует **либо** 64-символьному дайджесту HMAC, либо
32-символьному устаревшему префиксу SHA-256.

**Отключение:** задайте `OMNIROUTE_DISABLE_CLI_TOKEN=true` (в переменной окружения или `.env`), чтобы полностью отключить
механизм токенов CLI; после этого для любого доступа потребуется явно указанный ключ API. На многопользовательских
хостах это рекомендуется, поскольку `machine-id` относится к устройству (а не к пользователю), и другой
пользователь на том же хосте сможет вычислить такой же токен.

## Файлы

| Файл                                      | Цель                                                |
| ----------------------------------------- | --------------------------------------------------- |
| `src/lib/machineToken.ts`                 | Получение токена (`getMachineTokenSync`)            |
| `bin/cli/utils/cliToken.mjs`              | Боковое зеркало CLI того же происхождения           |
| `<DATA_DIR>/cli-token-salt.json`          | Сохраняющаяся случайная соль для каждой установки   |
| `<DATA_DIR>/server/.ports/`               | Pid и порты работающих серверов                     |
| `src/lib/runtime/serverPortsFile.ts`      | Записывает файлы в `server/.ports/`                 |
| `src/server/authz/headers.ts`             | константа `CLI_TOKEN_HEADER`                        |
| `src/server/authz/policies/management.ts` | Проверка на стороне сервера                         |
| `src/server/authz/routeGuard.ts`          | Проверка хоста с обратной связью (`isLoopbackHost`) |

## См. также

- `docs/security/ROUTE_GUARD_TIERS.md` — уровни защиты маршрутов
- `docs/architecture/AUTHZ_GUIDE.md` — полный процесс авторизации
