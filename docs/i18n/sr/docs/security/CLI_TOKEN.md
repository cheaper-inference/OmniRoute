# CLI Machine-ID Token (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## Преглед

OmniRoute CLI команде се аутентификују на локалном API-ју за управљање помоћу
токена `HMAC-SHA256(machine-id, salt)` који се шаље преко заглавља захтева
`x-omniroute-cli-token`.

Ово омогућава CLI поткомандама (`omniroute status`, `omniroute providers` итд.)
да позивају крајње тачке за управљање без потребе да корисник при сваком позиву
наводи JWT или лозинку.

## Како то ради

1. `getMachineTokenSync()` чита хардверску машину ID преко `node-machine-id` (враћа се на празан стринг у случају грешке, онемогућујући CLI аутх).
2. Он израчунава `HMAC-SHA256(machine_id, salt)` и враћа пун хексадецимални сажетак — од 64 знака, детерминистички, неповратни токен везан за ову машину.
3. CLI шаље токен као `x-omniroute-cli-token` само на сервер ове машине: повратну URL (`localhost`, `127.0.0.0/8` или IPv6) на порту тог сервера. То су портови у `PORT` (20128 када није подешен), `DASHBOARD_PORT` и `API_PORT`, и они које је покренути сервер написао у `<DATA_DIR>/server/.ports/`. Други програм може одговорити на било који други порт, па користите API кључ или контекст тамо. Токен који сте поставили у `OMNIROUTE_CLI_TOKEN` иде у било који URL повратну петљу. Захтеви који носе токен користе `redirect: error`, тако да локално преусмеравање не може да га проследи другом пореклу. Уместо тога, удаљени контексти користе токене приступа са опсегом. Ако деривација није доступна, CLI изоставља заглавље и `omniroute doctor` пријављује грешку уместо да третира празан токен као валидан.
4. Сервер (`src/server/authz/policies/management.ts`) поново израчунава очекивани токен са истом соли и упоређује преко `timingSafeEqual` да би спречио екстракцију засновану на времену.

## Сигурносна својства

| Имовина                           | Детаљ                                                                                                                                                                                    |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Само петља**                    | Прихвата се само када серверов поуздани пеер-лоцалити печат (изведен из праве TCP пеер адресе) каже лоопбацк. `Host` заглавље које контролише клијент никада није поуздано за локалитет. |
| **Поређење константног времена**  | `crypto.timingSafeEqual` спречава нападе на време.                                                                                                                                       |
| **Нереверзибилно**                | HMAC излаз не може да поврати ИД машине.                                                                                                                                                 |
| **На рутама `always` -protected** | Прихваћено, као и на другим рутама управљања: токен се проверава пре `isAlwaysProtectedPath()`, који држи ове руте закључане само када је пријава онемогућена.                           |
| **Нон-екпортабле**                | Токен се никада не уписује на диск нити се евидентира.                                                                                                                                   |

## Подразумевана со (насумична за сваку инсталацију)

Када `OMNIROUTE_CLI_SALT` није подешен, со је насумични хексадецимални стринг од 64 знака који се генерише једном и чува у `<DATA_DIR>/cli-token-salt.json` (режим `0600`) — а не литерал `omniroute-cli-auth-v1` који је укључен у репозиторијум. И `getActiveSalt()` у `src/lib/machineToken.ts` и његов пандан у `bin/cli/utils/cliToken.mjs` читају исту датотеку, тако да сервер и свако CLI позивање у овој инсталацији користе исту вредност; литерал укључен у репозиторијум користи се само као крајња резервна опција када још није могуће успоставити сачувану со или со из окружења (на пример, код нове инсталације која садржи само CLI, пре него што је сервер икада покренут). Овим се отклања слабост старе фиксне подразумеване литералне вредности: `/etc/machine-id` је обично доступан за читање свим корисницима, па би у супротном било који локални корисник могао да изведе исти токен за сваку инсталацију у којој `OMNIROUTE_CLI_SALT` никада није подешен.

Ако со не може да се прочита или креира, и сервер и CLI емитују једно упозорење по процесу пре коришћења те резервне опције ради компатибилности. Упозорење не садржи со, токен, путању система датотека нити необрађену грешку. Вратите приступ директоријуму `DATA_DIR` или подесите `OMNIROUTE_CLI_SALT`, а затим поново покрените погођени процес. Упозорење чини проблем видљивим; оно не чини јавну резервну со приватном нити онемогућава CLI аутентификацију. Постојеће важеће сачуване соли и експлицитна подешавања путем окружења задржавају своје претходне вредности токена.

## Ротација соли

Подесите `OMNIROUTE_CLI_SALT` да бисте ротирали изведени токен без измена кода — он
увек има приоритет над сачуваном соли по инсталацији. Након ротације, сви CLI
процеси на овом рачунару аутоматски ће користити нови токен. Корисно након
цурења листе процеса које је можда открило претходну изведену вредност.

```bash
# Трајна ротација (додајте у профил љуске)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# Проверите да ли се користи нови токен
omniroute status
```

## Застарели формат (SHA-256, 32 знака) — и даље је прихваћен

Пре горенаведеног HMAC формата, CLI је изводио свој токен као
`SHA-256(machineId + salt).hex[0..32]` (префикс од 32 знака) у
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` у `src/lib/machineToken.ts`).

Ради компатибилности уназад, сервер прихвата **оба** формата: верификатор формира
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` и пореди
долазно заглавље са сваким помоћу `timingSafeEqual`
(`src/server/authz/policies/management.ts` и `src/lib/middleware/cliTokenAuth.ts`).
Дакле, токен је важећи ако се подудара **или** са HMAC сажетком од 64 знака или са
застарелим SHA-256 префиксом од 32 знака.

**Онемогућавање:** подесите `OMNIROUTE_DISABLE_CLI_TOKEN=true` (у окружењу или `.env`) да бисте потпуно
онемогућили механизам CLI токена; тада је за сваки приступ потребан експлицитан API кључ. На хостовима
са више корисника ово се препоручује, јер је `machine-id` везан за уређај (не за корисника), па би други
корисник на истом хосту могао да израчуна исти токен.

## Фајлови

| Филе                                      | сврха                                           |
| ----------------------------------------- | ----------------------------------------------- |
| `src/lib/machineToken.ts`                 | Извођење токена (`getMachineTokenSync`)         |
| `bin/cli/utils/cliToken.mjs`              | Огледало на страни ЦЛИ исте деривације          |
| `<DATA_DIR>/cli-token-salt.json`          | Трајана насумична сол по инсталацији            |
| `<DATA_DIR>/server/.ports/`               | Пид и портови покренутих сервера                |
| `src/lib/runtime/serverPortsFile.ts`      | Записује датотеке у `server/.ports/`            |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` константа                    |
| `src/server/authz/policies/management.ts` | Верификација на страни сервера                  |
| `src/server/authz/routeGuard.ts`          | Провера хоста повратне петље (`isLoopbackHost`) |

## Погледајте и

- `docs/security/ROUTE_GUARD_TIERS.md` — нивои заштите рута
- `docs/architecture/AUTHZ_GUIDE.md` — комплетан ток ауторизације
