# Remote Mode (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Стартирайте `omniroute` CLI на вашия лаптоп, докато самият OmniRoute работи някъде другаде ( VPS, домашен сървър, друга машина във вашата Tailnet). Влизате веднъж с `omniroute connect` и оттам нататък CLI командите са насочени към този отдалечен сървър — същите команди, същият изход, току-що изпълнени срещу дистанционното. Някои могат да действат само на машината, на която работят: вижте [Команди, които остават на вашата машина](#commands-that-stay-on-your-machine).

Няма втори инструмент за инсталиране: отдалеченият режим е обичайният `omniroute` CLI плюс обхват** токени за достъп** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Как работи

```
вашият лаптоп                          отдалечен OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (парола → токен)           │
│  контекст: vps     │ ───────────────►  │ издава токен с обхват          │
│  baseUrl, токен    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ всеки маршрут за управление,   │
│ записва конфигурации│ ◄───────────────  │ проверен спрямо обхвата на токена│
│ ЛОКАЛНО            │                   └───────────────────────────────┘
└────────────────────┘
```

- **Контекстите** съхраняват по един сървър (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` превключва активния сървър; `default` е локалният.
- **Токените за достъп** (`oma_live_…`) разрешават команди за управление. Те са
  различни от API ключовете за извод (`sk-…`, използвани за `/v1/chat/completions`).
- От страна на сървъра се съхранява само SHA-256 хешът на токена. Токенът в четим вид се показва
  **само веднъж** при създаването.

---

## Свързване

### С паролата за управление (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Потокът на паролите изсича an** администратор** токен по подразбиране (вие държите паролата, така че вече имате пълен контрол). Downscope с `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Опции: `--port <p>` (когато хостът няма), `--name <ctx>` (име на контекста), `--scope read|write|admin`. Пълният URL се почита такъв, какъвто е: `omniroute connect https://omni.example.com`.

Когато сървърът има активирано двуфакторно удостоверяване на таблото за управление (Настройки → Сигурност), само паролата се отказва: CLI след това иска кода от приложението за удостоверяване (или код за възстановяване). Предайте го отпред със `--totp <code>` за неинтерактивна употреба.

Потокът на паролите следва правилата за влизане в таблото за управление. Когато OIDC е единственият път за влизане или е включено влизане само с ключ за достъп, `omniroute connect` се отказва със `403` по същия начин, както влизането с парола в таблото за управление; в режим само с парола той все още работи от самия хост. Използвайте вместо това предварително генериран токен (следващия раздел).

### С предварително генериран токен

Генерирайте токен с обхват в таблото за управление (или с `omniroute tokens create`) и го поставете — не е необходима парола:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI го валидира чрез `GET /api/cli/whoami` и го записва като активен контекст.

---

## Обхвати

Три нива, йерархични (`admin ⊃ write ⊃ read`):

| Обхват  | Може да направи                                                                         |
| ------- | --------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`               |
| `write` | прочети**+** configure/apply — `setup-codex`, `config set`, комбинации                  |
| `admin` | пишете**+** управление — `tokens` CRUD, добавяне на доставчици, услуги, политика, oauth |

Сървърът прави заключение за обхвата, който всеки маршрут изисква от метода HTTP (`GET` → четене, мутации → запис) плюс администраторски разрешен списък за чувствителни повърхности (`/api/cli/tokens`, `/api/providers` и `/api/provider-nodes` мутации, `/api/oauth`, `/api/services`, …). Вижте [Удостоверяване на управлението](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Токен с недостатъчен обхват получава `403` с ясно съобщение.

> Маршрутите, които раждат процеси (`/api/services/*`, `/api/mcp/*`, …), остават** само loopback** — отдалечен токен никога не може да ги достигне, независимо от обхвата.

---

## Команди, които остават на вашата машина

Тези команди работят върху базата данни, файловете или процесите на машината, на която работят:

| командване                                                                                                                                                         | За отдалечения сървър използвайте                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` го достига за съвместим възел) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                    |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                       |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                      |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                           |
| `status`                                                                                                                                                           | `health`                                                              |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | същата команда, на тази машина                                        |

Когато именувате отдалечен сървър с `--context` или `--base-url`, те спират, не променят нищо и отпечатват командата, която да използвате вместо това. Когато идва само от активния контекст или от средата, `keys add`, `keys list`, `keys remove` и `providers rotate` също спират; другите действат на вашата машина и го казват.

`keys add`, `keys list`, `keys remove`, `providers rotate` и командите `combo` се обръщат към базата данни на вашата машина само когато целта е собственият сървър на вашата машина и този сървър е изключен. Трите `keys` команди също го правят, когато сървърът няма маршрута, от който се нуждае. Собственият сървър на вашата машина означава обратен адрес на `PORT` (по подразбиране `20128`), `DASHBOARD_PORT` или `API_PORT`. Всеки друг порт за обратна връзка може да бъде тунел към отдалечен сървър, така че се брои за един. Тунел на един от собствените портове на вашата машина не може да бъде разграничен: затворете го, преди да изпълните тези команди.

Ако промените `PORT` след запазване на контекст, `default` контекстът запазва стария порт и също се счита за отдалечен сървър. Запазете контекст с новия порт и превключете към него:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Свързване на Antigravity при отдалечена инсталация

Antigravity използва екрана за съгласие firstparty/nativeapp на Google. Google
предоставя кода за оторизация само когато **loopback пренасочването**
(`http://127.0.0.1:<port>/callback`) е **достъпно от браузъра, който
одобрява влизането**. При инсталация на отдалечен VPS този loopback адрес се намира
на сървъра, а не на вашата машина, затова екранът за съгласие **увисва завинаги и
никога не връща код** — обичайният резервен вариант „поставете URL адреса за обратно
извикване“ няма какво да постави. (Това е ограничение от страна на Google: същото
увисване възниква във всяко прокси, което използва включения настолен клиент
Antigravity, а не само в OmniRoute.)

Таблото открива това, преди да блокирате: отварянето на **Providers → Antigravity →
Connect** от адрес, различен от localhost, заменя общото известие „копирайте URL
адреса за обратно извикване“ с двете решения по-долу, като вашите хост и порт вече
са попълнени. (LAN адрес също се брои — `192.168.x.x` не е localhost по отношение
на това обратно извикване.)

Има два поддържани начина за свързване на Antigravity към отдалечен OmniRoute.

### Вариант A — локален помощник за влизане (препоръчително)

Изпълнете OAuth на **собствения си компютър**, където `127.0.0.1` е достъпен.
Помощникът комуникира директно с Google, така че процесът на съгласие завършва там,
където версията в таблото не може.

**Ако вече сте свързани** (`omniroute connect <host>`), няма нищо за копиране —
помощникът предава идентификационните данни към тази инсталация вместо вас:

```bash
# На вашата ЛОКАЛНА машина (необходими са Node.js + браузър):
omniroute connect 192.168.0.15        # еднократно — създава контекстен токен с администраторски обхват
npx omniroute login antigravity
#   ↳ отваря екрана за съгласие на Google, прихваща обратното извикване на локален loopback порт,
#     обменя го и изпраща с POST идентификационните данни към активния контекст:
#
#   Antigravity е свързан на http://192.168.0.15:20128 (връзка abc123).
#   Няма нищо за поставяне — можете да затворите този терминал.
```

Изпращането се извършва автоматично винаги когато активният контекст сочи към друга
машина. Наложете го в едната или другата посока с `--push` / `--no-push` или
насочете към конкретен контекст с `--context <name>`.

**Ако вашата машина не може да достигне VPS** (защитна стена, липса на SSH,
изолиран компютър), помощникът продължава да работи — той _се нуждае_ единствено
от Google. Използвайте `--no-push` или просто оставете изпращането да се провали:
тогава вместо да отхвърли вече завършеното оторизиране, той извежда blob низа.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

След това в **отдалеченото** табло отворете **Providers → Antigravity → Connect** и
поставете blob низа `omniroute-cred-v1.…` в полето **Step 2** (то приема както URL
адрес за обратно извикване, така и blob низ с идентификационни данни). OmniRoute го
декодира, изпълнява въвеждането в Cloud Code от страна на сървъра и запазва
връзката.

> Blob низът съдържа токен за опресняване — третирайте го като парола. При изпращане
> той се предава веднъж през удостоверената връзка на вашия контекст; при ръчно
> поставяне — през връзката с вашето табло. И в двата случая се съхранява криптиран,
> а при успешно изпращане никога не се извежда във вашия терминал.

Флагове: `--no-browser` (извежда URL адреса вместо автоматично отваряне),
`--port <n>` (фиксира loopback порта), `--timeout <ms>`, `--push` / `--no-push`
(заменя автоматичния избор за предаване), `--context <name>` (насочва към конкретен
контекст).

### Вариант B — SSH тунел с локално препращане

Ако имате SSH достъп до VPS, препратете порта на таблото, така че loopback
обратното извикване да се насочва обратно към сървъра през тунела:

```bash
# На вашата ЛОКАЛНА машина:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# след това отворете http://localhost:20128 в ЛОКАЛНИЯ си браузър и свържете Antigravity
# по обичайния начин — пренасочването към 127.0.0.1:20128/callback вече достига VPS чрез SSH.
```

Тъй като достъпвате таблото като `localhost:20128`, процесът за съгласие на Google
завършва и обратното извикване се доставя до сървъра през същия тунел — не е
необходим blob низ. Дръжте тунела отворен, докато връзката не се покаже като
активна.

За разлика от доставчиците с фиксиран loopback по-долу, тук е достатъчно **едно
препращане**: обратното извикване на Antigravity използва самия порт на таблото,
така че няма втори специфичен за доставчика порт, който да бъде пренасочван.

> Напълно безинтерфейсна алтернатива (без помощник и без тунел) е да конфигурирате
> **собствени** идентификационни данни за Google OAuth уеб приложение + публичен
> базов URL адрес; вижте OAuth променливите на средата за доставчика. Двата варианта
> по-горе не изискват допълнителна настройка в Google.

---

## Свързване на Codex / Grok при отдалечено инсталиране (доставчици с фиксирана обратна връзка)

Codex, xAI (`xai-oauth`) и Grok CLI (`grok-cli`) регистрират a** фиксирани** loopback `redirect_uri` с тяхното приложение OAuth нагоре по веригата. OmniRoute не може да го промени — доставчикът винаги изпраща браузъра обратно към същия твърдо кодиран адрес:

| Доставчик   | Фиксирано обратно извикване, към което доставчикът пренасочва |
| ----------- | ------------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                         |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                             |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                             |

`localhost` там означава** машината, на която работи браузърът** , докато PKCE сървърът за обратно извикване на OmniRoute слуша на** на сървъра** loopback. Отворете таблото за управление на LAN адрес като `http://192.168.0.15:20128` и двете никога не се срещат: кодът за оторизация се доставя до `localhost:1455` на вашия лаптоп, където нищо не слуша и доставчикът не успява да влезе, без да изведе грешка.

Таблото за управление открива това, преди да отвори изскачащия прозорец и показва командата за тунел, вместо да остави влизането неуспешно (#8046).

### Поправете — напред** и двете** пристанища

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Необходими са две препращания и препращането само на едно все още е неуспешно:

- **`20128`** (портът на таблото) прави произхода true-localhost, което кара OmniRoute да стартира PKCE сървъра за обратно извикване изобщо — LAN origin никога не достига до този клон.
- **`1455`** (фиксираният порт за обратно извикване на доставчика) е мястото, където браузърът се изпраща обратно; той трябва да тунелира през loopback на сървъра.

Разменете `1455` с `56121`/`56122`, когато свързвате xAI или Grok CLI, и `20128` за вашия действителен порт на таблото. Дръжте тунела отворен, докато връзката се покаже като активна.

> **Нямате достъп до SSH ?** Codex и Grok CLI също приемат поставен токен — the** Поставете API ключ** /** Импортирайте auth.json** раздел в диалоговия прозорец за свързване. Този път няма обратно извикване, така че работи от всякакъв произход. Codex допълнително приема токен за чист достъп или `~/.codex/auth.json` сесиен blob. Непрозрачен Codex личен токен за достъп (`at-...`) влиза в** Токен за достъп** раздел. Акаунтът се проверява преди токенът да бъде запазен. Токенът има ограничен живот и трябва да се смени, дори когато издателят не предлага изтичане. Изтриването на локалната връзка не отменя токена нагоре. Отменете го в <https://chatgpt.com/admin/access-tokens>. Това е съвместимост с официални идентификационни данни за надеждно частно внедряване, а не одобрение. Специалната страница за токен за достъп понастоящем описва работни пространства Business и Enterprise; общите документи за удостоверяване на Codex все още описват Enterprise.

---

## Управление на токени

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ показва тайната САМО веднъж — копирайте я сега
omniroute tokens list                 # маскирано: id, име, scope, префикс, статус, срок
omniroute tokens revoke <id|prefix>   # отмяна незабавно
omniroute tokens scopes               # обяснява трите обхвата
```

Командите `tokens` изискват удостоверителни данни с права **admin**. Токените може да управлявате и в таблото за управление
под **Settings → Access Tokens** (създаване, отмяна, копиране само веднъж).

Токен никога не може да бъде издаден с повече права, отколкото има създателят му. Токен с обхват `admin` може да бъде създаден
само от оператора: сесията в таблото, локалният CLI на самия сървър или `omniroute connect` с паролата.
Машинните удостоверителни данни (токен за достъп `admin` или API ключ с обхват `manage`/`admin`) могат да издават
само токени с обхват `write` и `read`; заявка за `--scope admin` връща `403`. Изключването на входа не отваря издаването:
токен за достъп с всякакъв обхват е удостоверителни данни, които приемат винаги удостоверяваните маршрути, затова
анонимно извикване получава `401` при всеки обхват.

---

## Конфигуриране на кодиране CLI от отдалечения каталог

`omniroute configure` чете** активни сървъри** каталог на модели на живо и записва конфигурация** вашият** машина.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Инструментът за избор запазва само модел IDs (никога URLs или идентификационни данни) в локалния `model-preferences.json` файл, обхванат от контекст и CLI цел. Предпочитаните се показват преди последните селекции; използвайте `--unfavorite`, за да премахнете избран модел от този context/target списък.

Написаният профил препраща към ключа за извод от env var (`OMNIROUTE_API_KEY`) — тайната никога не се записва на диск. За еднократната базова настройка Codex (блокът `[model_providers.omniroute]` ), вижте [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Стартиране на CLI срещу дистанционното (няма написана конфигурация)

`omniroute run <target>` също така зачита активния контекст: отдалечената база URL и идентификационните данни за контекста се инжектират само в създадения процес.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Цели: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (един източник: `bin/cli/cli-manifest.mjs`). Qwen и Gemini работят с временно изолиран дом, който се премахва при излизане, така че стартирането никога не докосва — или изтича в — вашата лична конфигурация на инструмента.

### Команди за настройка на CLI

Всяка поддържана CLI има команда за отдалечена настройка (всички зачитат активния контекст или `--remote <url> --api-key <key>`). Инструментът се нуждае от API ключ, тъй като маркерът за достъп не е за модели. Командите, които записват ключ в настройките на инструмента, вземат първата от тях, която съществува: `--api-key`, ключът API записан в контекста, `OMNIROUTE_API_KEY`.

| CLI         | командване                 | Какво пише                                                                                                                                                                |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` профили (за модел)                                                                                                                          |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (за модел)                                                                                                                      |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — `omniroute` openai-съвместим доставчик с всеки каталожен модел (изпълнете `opencode -m omniroute/<model>`)                           |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI режим) + отпечатва настройките на разширението на VS кода за поставяне (съвместим с OpenAI, Base URL** без** `/v1`)       |
| Кило код    | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Код `kilocode.*` настройки — OpenAI-съвместим, Base URL** с** `/v1`                                                            |
| Продължи    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** с** `/v1`, ключ чрез `${{ secrets.OMNIROUTE_API_KEY }}`                        |
| Cursor      | `omniroute setup-cursor`   | отпечатва стъпките в приложението (Settings → Models → Override OpenAI Base URL** с** `/v1` + ключ + модел). Cursor config е непрозрачен само SQLite — чат панел          |
| Ру кодекс   | `omniroute setup-roo`      | пише Roo import JSON (`~/.omniroute/roo-settings.json`) + задава `roo-cline.autoImportSettingsPath` + отпечатва UI стъпки (съвместими с OpenAI, Base URL** с** `/v1`)     |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` доставчик, `base_url`** с** `/v1`, ключ чрез `$OMNIROUTE_API_KEY`                                                          |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** с** `/v1`, ключ, прочетен от Zed от `$OMNIROUTE_API_KEY` (никога не е написан) |
| гъска       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** без** `/v1` + `GOOSE_MODEL`) + env рецепта                                                       |
| Помощник    | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** без** `/v1` + `model: openai/<id>`) + env рецепта (`aider --message --yes`)                                                      |
| Qwen код    | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` запис + `OMNIROUTE_API_KEY` в `~/.qwen/.env`                                                                           |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode също има по-богат** плъгин** интеграция: `omniroute setup opencode` (сега отдалечено чрез `--remote`) инсталира `@omniroute/opencode-plugin`. `setup-opencode` е леката алтернатива, съвместима с openai. Ключът API се препраща чрез `{env:OMNIROUTE_API_KEY}` — никога не се записва на диск.
>
> На OpenCode v2 използвайте `@omniroute/opencode-plugin-v2` вместо това: същият каталог, различен договор за зареждане. Той чете ключа от собственото хранилище на идентификационни данни на OpenCode, когато интеграцията е свързана, така че отдалеченият шлюз изобщо не се нуждае от ключ в `opencode.json`.

---

## Управление на контексти (превключване между сървъри)

А** контекст** е запазен сървър (baseUrl + идентификационни данни + scope). `omniroute connect` създава такъв и го прави активен; оттам нататък командите са насочени към него. Управлявайте и превключвайте между тях с `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Превключване на сървъри** — командите следват активния контекст, с изключение на [тези, които остават на вашата машина](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Изберете сървъра на една команда** без превключване. `--context` назовава записан сървър, `--base-url` приема произволен адрес, а `--api-key` е ключът за изпращане. Те работят преди и след командата:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Редът е: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, активният контекст. `launch`, `launch-codex`, `fcc-claude` и командите `setup-*` не четат `OMNIROUTE_BASE_URL`. В команда, която също има `--port`, `--base-url` и `--context` печелят над нея.
- Идентификационните данни на контекст отиват само до сървъра на този контекст.
- Празна стойност и контекст, който не е записан, са грешки и не се изпраща заявка.
- Команда, която изпраща промяна на друг сървър или ви моли да потвърдите такава, първо отпечатва адреса на stderr: `Server: https://staging.example.com:20128`. `--quiet` го скрива.
- Няколко команди използват едно от тези имена за нещо друго. След `nodes add`, `--base-url` е адресът на възела; след `cost`, `--api-key` показва само ключа с това име или идентификатор. Преди командата и двамата избират сървъра и ключа.

**Добавяне на контекст ръчно** (вместо `connect`), проверете или преименувайте:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Премахване на контекст** — подканва за потвърждение; подайте `--yes`, за да го пропуснете (изисква се за скриптове / неинтерактивни обвивки, които иначе отказват безопасно):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) не може да бъде премахнат. Премахването на активния контекст се връща към `default`. Съвет: премахването на контекст само изпуска** местен** запазени идентификационни данни — отмени токена на сървъра с `omniroute tokens revoke <id>`, за да убие действително достъпа.

**Експорт/импорт** контексти (напр. за преместването им между машини). Експортирането пропуска идентификационни данни по подразбиране, включително идентификационни данни, съхранени от резервния файл. Използвайте `--include-secrets` изрично, когато е необходимо преносимо архивиране с идентификационни данни:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` разрешава препратките към ключодържатели преди експортиране и се проваля, ако някое препращащо удостоверение не може да бъде прочетено. `--no-secrets` винаги има предимство. Експортираните файлове се записват атомарно с режим `0600`. Третирайте изрично носещ секретен износ като таен материал. При системи без глава без използваем OS ключодържател, CLI се връща към `config.json` с режим `0600` и отпечатва еднократно предупреждение; експортирането по подразбиране остава редактирано в този режим.

---

## Бърза цялостна проверка

Жизнен цикъл за директно копиране и поставяне, с който да проверите от нулата отдалечена конфигурация — свързване, издаване на
токен с определен обхват, насочване на команда, връщане обратно и премахване. Заменете
`192.168.0.15` с името на хоста/IP адреса на вашия сървър (Tailscale, LAN или публичен
`https://…` URL адрес).

```bash
# 1. Свързване (парола → администраторски токен, запазен като контекст, който става активен)
omniroute connect 192.168.0.15                 # или: --key oma_live_xxxx  (без парола)
omniroute contexts current                     # показва отдалечения сървър + обхвата

# 2. Използване — командите за управление вече се изпълняват спрямо отдалечения сървър
omniroute tokens create --name laptop --scope read   # издаване на токен с по-тесен обхват
omniroute tokens list                                 # маскиран списък от отдалечения сървър

# 3. Превключване в двете посоки
omniroute contexts use default                 # → локален
omniroute contexts use 192-168-0-15            # → отново отдалечен (името е от `contexts list`)

# 4. Премахване. ЗАБЕЛЕЖКА: `contexts remove` изтрива само ЛОКАЛНИТЕ идентификационни данни —
#    НЕ оттегля токена на сървъра. Първо го оттеглете от страната на сървъра, ако
#    искате действително да прекратите достъпа.
omniroute tokens revoke <id|prefix>            # прекратява достъпа до сървъра
omniroute contexts remove 192-168-0-15 --yes   # премахване на локалния контекст (дори ако е активен → преминава към default), без подкана
```

> `--yes` прави `contexts remove` неинтерактивна (задължително в скриптове/CI; без
> него неинтерактивната обвивка отказва безопасно, вместо да увисне). При премахване на
> **активния** контекст автоматично се преминава към `default`.

---

## Бележки за сигурността

- Токенът в обикновен текст се показва еднократно; съхранява се само SHA-256 хешът (както при API ключовете).
- `omniroute connect` използва същото блокиране при многократни неуспешни опити за вход и същото регистриране за одит.
- За транспорта предпочитайте HTTPS или Tailnet; при задаване само на хост по подразбиране се използва `http://`
  за удобство в LAN/Tailscale — подайте пълен `https://…` URL за TLS.
- Предпочитаният локален контекстен файл е `~/.omniroute/config.json` (`chmod 600`),
  съдържащ само `credentialRef`; самият токен се съхранява в хранилището за идентификационни
  данни на операционната система (`keytar`) и никога не се отпечатва в регистрационните файлове. Инсталациите без графичен интерфейс, при които
  няма работещо собствено хранилище за идентификационни данни, използват същия файл с права `0600` като изрично резервно решение и
  извеждат предупреждение еднократно. Използвайте `omniroute contexts migrate --yes` след инсталиране на
  бекенд за хранилището за идентификационни данни.

---

## Крайни точки на API (справочник)

| Method | Route                 | Auth                          | Scope                           |
| ------ | --------------------- | ----------------------------- | ------------------------------- |
| POST   | `/api/cli/connect`    | парола; 2FA, ако е активирана | — (публична, защитена с парола) |
| GET    | `/api/cli/whoami`     | токен за достъп               | read                            |
| GET    | `/api/cli/tokens`     | токен за достъп               | admin                           |
| POST   | `/api/cli/tokens`     | токен за достъп               | admin                           |
| DELETE | `/api/cli/tokens/:id` | токен за достъп               | admin                           |

Вижте [openapi.yaml](../openapi.yaml) за пълните схеми.
