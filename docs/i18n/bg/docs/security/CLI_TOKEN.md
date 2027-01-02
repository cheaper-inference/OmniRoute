# CLI Machine-ID Token (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## Общ преглед

Командите на OmniRoute CLI се удостоверяват пред локалния API за управление чрез
маркер `HMAC-SHA256(machine-id, salt)`, изпращан чрез HTTP заглавката на заявката
`x-omniroute-cli-token`.

Това позволява на подкомандите на CLI (`omniroute status`, `omniroute providers` и др.)
да извикват крайните точки за управление, без да се налага потребителят да предоставя JWT или
парола при всяко извикване.

## Как работи

1. `getMachineTokenSync()` чете хардуерната машина ID чрез `node-machine-id` (връща се към празен низ при повреда, дезактивира CLI auth).
2. Той изчислява `HMAC-SHA256(machine_id, salt)` и връща пълния 64-символов шестнадесетичен обобщен — като детерминистичен, необратим токен, свързан с тази машина.
3. CLI изпраща токена като `x-omniroute-cli-token` само към сървъра на тази машина: loopback URL (`localhost`, `127.0.0.0/8` или loopback IPv6) на порт на този сървър. Това са портовете в `PORT` (20128, когато не е зададен), `DASHBOARD_PORT` и `API_PORT` и тези, които работещият сървър е написал в `<DATA_DIR>/server/.ports/`. Друга програма може да отговори на всеки друг порт, така че използвайте API ключ или контекст там. Токен, който сте задали в `OMNIROUTE_CLI_TOKEN` отива към всеки loopback URL. Заявките, носещи токена, използват `redirect: error`, така че локалното пренасочване не може да го препрати към друг източник. Вместо това отдалечените контексти използват токени за достъп с обхват. Ако извличането не е налично, CLI пропуска заглавката и `omniroute doctor` докладва грешката, вместо да третира празен токен като валиден.
4. Сървърът (`src/server/authz/policies/management.ts`) изчислява отново очаквания токен със същата сол и сравнява чрез `timingSafeEqual`, за да предотврати извличане, базирано на времето.

## Защитни свойства

| Собственост                         | детайл                                                                                                                                                                                                                             |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Само обратна връзка**             | Приема се само когато клеймото за доверено партньорско местоположение на сървъра (извлечено от истинския TCP адрес на партньор) казва loopback. Контролираната от клиента заглавка `Host` никога не се доверява за местоположение. |
| **Сравнение в постоянно време**     | `crypto.timingSafeEqual` предотвратява тайминг атаки.                                                                                                                                                                              |
| **Необратимо**                      | HMAC изходът не може да възстанови идентификатора на машината.                                                                                                                                                                     |
| **По маршрути `always` -protected** | Приема се, както при другите маршрути за управление: токенът се проверява преди `isAlwaysProtectedPath()`, което държи тези маршрути заключени само когато влизането е деактивирано.                                               |
| **Не подлежи на износ**             | Токенът никога не се записва на диск или се регистрира.                                                                                                                                                                            |

## Сол по подразбиране (случайна за всяка инсталация)

Когато `OMNIROUTE_CLI_SALT` не е зададена, солта представлява случаен шестнадесетичен низ от 64 знака, генериран еднократно и записан трайно в `<DATA_DIR>/cli-token-salt.json` (режим `0600`) — а не литералът `omniroute-cli-auth-v1`, включен в хранилището. Както `getActiveSalt()` в `src/lib/machineToken.ts`, така и съответстващата му реализация в `bin/cli/utils/cliToken.mjs` четат един и същ файл, така че сървърът и всяко извикване на CLI в тази инсталация използват една и съща стойност; литералът, включен в хранилището, се използва само като краен резервен вариант, когато все още не може да се осигури записана или зададена чрез променлива на средата сол (например при нова инсталация само на CLI, преди сървърът да е бил стартиран). Това отстранява слабост в предишната фиксирана стойност по подразбиране: `/etc/machine-id` обикновено е достъпен за четене от всички, поради което в противен случай всеки локален потребител би могъл да извлече същия токен за всяка инсталация, в която `OMNIROUTE_CLI_SALT` никога не е била задавана.

Ако солта не може да бъде прочетена или създадена, и сървърът, и CLI извеждат по едно предупреждение за всеки процес, преди да използват този резервен вариант за съвместимост. Предупреждението не съдържа сол, токен, път във файловата система или необработена грешка. Възстановете достъпа до `DATA_DIR` или задайте `OMNIROUTE_CLI_SALT`, след което рестартирайте засегнатия процес. Предупреждението прави проблема видим; то не превръща публичната резервна сол в частна и не деактивира удостоверяването чрез CLI. Съществуващите валидни записани соли и изрично зададените стойности чрез променливи на средата запазват предишните си стойности на токените.

## Ротация на солта

Задайте `OMNIROUTE_CLI_SALT`, за да смените извлечения токен без промени в кода — тази стойност
винаги има приоритет пред запазената сол за конкретната инсталация. След ротацията всички CLI
процеси на тази машина автоматично ще използват новия токен. Полезно е след изтичане на информация
от списъка с процеси, което може да е разкрило предишната извлечена стойност.

```bash
# Постоянна ротация (добавете към профила на обвивката)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# Проверете дали се използва новият токен
omniroute status
```

## Остарял формат (SHA-256, 32 знака) — все още се приема

Преди горния HMAC формат CLI извличаше своя токен като
`SHA-256(machineId + salt).hex[0..32]` (префикс от 32 знака) в
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` в `src/lib/machineToken.ts`).

За обратна съвместимост сървърът приема **и двата** формата: проверяващият механизъм изгражда
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` и сравнява
входящата заглавка с всеки от тях чрез `timingSafeEqual`
(`src/server/authz/policies/management.ts` и `src/lib/middleware/cliTokenAuth.ts`).
Следователно токенът е валиден, ако съвпада **или** с 64-знаковия HMAC дайджест, или с
32-знаковия остарял SHA-256 префикс.

**Изключване:** задайте `OMNIROUTE_DISABLE_CLI_TOKEN=true` (чрез променлива на средата или `.env`), за да деактивирате изцяло
механизма за CLI токени; тогава всеки достъп изисква изричен API ключ. При хостове с множество потребители
това е препоръчително, тъй като `machine-id` е за всяко устройство поотделно (а не за всеки потребител) и друг
потребител на същия хост би могъл да изчисли същия токен.

## файлове

| Файл                                      | Цел                                                |
| ----------------------------------------- | -------------------------------------------------- |
| `src/lib/machineToken.ts`                 | Деривация на токени (`getMachineTokenSync`)        |
| `bin/cli/utils/cliToken.mjs`              | Страничното огледало на CLI от същото производство |
| `<DATA_DIR>/cli-token-salt.json`          | Постоянна произволна сол за всяка инсталация       |
| `<DATA_DIR>/server/.ports/`               | Pid и портове на работещите сървъри                |
| `src/lib/runtime/serverPortsFile.ts`      | Записва файловете в `server/.ports/`               |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` константа                       |
| `src/server/authz/policies/management.ts` | Проверка от страна на сървъра                      |
| `src/server/authz/routeGuard.ts`          | Loopback хост проверка (`isLoopbackHost`)          |

## Вижте също

- `docs/security/ROUTE_GUARD_TIERS.md` — нива на защита на маршрутите
- `docs/architecture/AUTHZ_GUIDE.md` — пълен процес на оторизация
