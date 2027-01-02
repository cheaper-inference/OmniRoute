# Remote Mode (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Покрените `omniroute` CLI на свом лаптопу док сам OmniRoute ради негде другде ( VPS, кућни сервер, друга машина на вашем Таилнету). Једном се пријавите са `omniroute connect`, и од тада CLI команде циљају на тај удаљени сервер — исте команде, исти излаз, само извршене на даљинском. Неки могу да делују само на машини на којој раде: погледајте [Команде које остају на вашој машини](#commands-that-stay-on-your-machine).

Не постоји други алат за инсталирање: даљински режим је обичан `omniroute` CLI плус са опсегом** приступни токени** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Како функционише

```
ваш лаптоп                               удаљени OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (лозинка → токен)          │
│  контекст: vps     │ ───────────────►  │ издаје приступни токен         │
│  baseUrl, токен    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ свака управљачка рута, провера │
│ уписује конфигурације│ ◄───────────────  │ према опсегу токена            │
│ ЛОКАЛНО            │                   └───────────────────────────────┘
└────────────────────┘
```

- **Контексти** чувају по један сервер (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` мења активни сервер; `default` је локални.
- **Приступни токени** (`oma_live_…`) овлашћују управљачке команде. Они се
  разликују од API кључева за извођење модела (`sk-…`, који се користе за `/v1/chat/completions`).
- На серверској страни чува се само SHA-256 хеш токена. Токен у отвореном тексту приказује се
  **једном**, приликом креирања.

---

## Повезивање

### Са лозинком за управљање (боотстрап)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Проток лозинки кује ан** админ** токен подразумевано (задржите лозинку, тако да већ имате потпуну контролу). Довнсцопе са `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Опције: `--port <p>` (када је хост нема), `--name <ctx>` (име контекста), `--scope read|write|admin`. Пун URL се поштује као што јесте: `omniroute connect https://omni.example.com`.

Када сервер има омогућену двофакторску аутентификацију на контролној табли (Подешавања → Сецурити), сама лозинка се одбија: CLI затим тражи код из апликације за аутентификацију (или код за опоравак). Проследите га унапред помоћу `--totp <code>` за неинтерактивну употребу.

Ток лозинке прати смернице за пријављивање на контролној табли. Када је OIDC једина путања за пријаву или је пријављивање само са лозинком укључено, `omniroute connect` се одбија са `403` на исти начин као што је пријава лозинком на контролној табли; у режиму само са шифром и даље ради са самог хоста. Уместо тога користите унапред генерисани токен (следећи одељак).

### Са унапред генерисаним токеном

Генеришите токен са опсегом на контролној табли (или помоћу `omniroute tokens create`) и налепите га — без лозинке:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI га потврђује преко `GET /api/cli/whoami` и чува га као активни контекст.

---

## Сцопес

Три нивоа, хијерархијски (`admin ⊃ write ⊃ read`):

| Обим    | Може                                                                                |
| ------- | ----------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`           |
| `write` | читати**+** configure/apply — `setup-codex`, `config set`, комбинације              |
| `admin` | писати**+** управљајте — `tokens` CRUD, додајте провајдере, услуге, политику, оаутх |

Сервер закључује опсег који свака рута захтева из HTTP методе (`GET` → читање, мутације → писање) плус администраторска листа дозвољених за осетљиве површине (`/api/cli/tokens`, `/api/providers` и `/api/provider-nodes` мутације, `/api/oauth`, `/api/services`,…). Погледајте [Аутентификација управљања](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Токен са недовољним опсегом добија `403` са јасном поруком.

> Руте које покрећу процесе (`/api/services/*`, `/api/mcp/*`, …) остају** само петља** — удаљени токен никада не може доћи до њих, без обзира на опсег.

---

## Команде које остају на вашој машини

Ове команде раде на бази података, датотекама или процесима машине на којој раде:

| Цомманд                                                                                                                                                            | За удаљени сервер користите                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` га достиже за компатибилни чвор) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                      |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                         |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                        |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                             |
| `status`                                                                                                                                                           | `health`                                                                |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | иста команда, на тој машини                                             |

Када дате име удаљеном серверу са `--context` или `--base-url`, они се заустављају, не мењају ништа и штампају команду за коришћење. Када долази само из активног контекста или из окружења, `keys add`, `keys list`, `keys remove` и `providers rotate` такође престају; остали делују на твојој машини и тако кажу.

`keys add`, `keys list`, `keys remove`, `providers rotate` и `combo` команде се окрећу бази података ваше машине само када је циљ сопствени сервер ваше машине и тај сервер је искључен. Три `keys` команде то такође раде када тај сервер нема руту која им је потребна. Сопствени сервер ваше машине значи повратну адресу на `PORT` (подразумевано `20128`), `DASHBOARD_PORT` или `API_PORT`. Било који други порт за повратну петљу може бити тунел до удаљеног сервера, тако да се рачуна као један. Тунел на једном од сопствених портова ваше машине не може се разликовати: затворите га пре него што покренете ове команде.

Ако промените `PORT` након што сачувате контекст, `default` контекст задржава стари порт и такође се рачуна као удаљени сервер. Сачувајте контекст са новим портом и пређите на њега:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Повезивање Antigravity-ја на удаљеној инсталацији

Antigravity користи Google-ов екран за сагласност типа first-party/nativeapp. Google
издаје ауторизациони кôд само када је **повратно преусмеравање на loopback адресу**
(`http://127.0.0.1:<port>/callback`) **доступно из прегледача који
одобрава пријављивање**. Код инсталације на удаљеном VPS-у, та loopback адреса се
налази на серверу, а не на вашем рачунару, па екран за сагласност **остаје заувек
заглављен и никада не издаје кôд** — уобичајена резервна опција „налепите URL
повратног позива“ нема шта да налепи. (Ово је ограничење на страни Google-а: исто
заглављивање се дешава у сваком проксију који користи приложени Antigravity
десктоп клијент, а не само у OmniRoute-у.)

Контролна табла то открива пре него што се заглавите: отварање ставке **Providers → Antigravity →
Connect** са адресе која није localhost замењује опште обавештење „копирајте URL повратног позива“
са два решења у наставку, при чему су ваш хост и порт већ попуњени.
(И LAN адреса се рачуна — `192.168.x.x` није localhost када је реч о овом повратном
позиву.)

Постоје два подржана начина за повезивање Antigravity-ја са удаљеним OmniRoute-ом.

### Опција A — локални помоћник за пријављивање (препоручено)

Покрените OAuth на **свом рачунару**, где је `127.0.0.1` доступан. Помоћник
комуницира директно са Google-ом, тако да се поступак давања сагласности завршава тамо где
верзија са контролне табле то не може.

**Ако сте већ повезани** (`omniroute connect <host>`), нема потребе ништа да
копирате — помоћник ће вам доставити акредитиве тој инсталацији:

```bash
# На вашем ЛОКАЛНОМ рачунару (потребни су Node.js и прегледач):
omniroute connect 192.168.0.15        # једном — генерише контекстуални токен са администраторским опсегом
npx omniroute login antigravity
#   ↳ отвара Google-ов екран за сагласност, хвата повратни позив на локалном loopback порту,
#     размењује га и шаље акредитив активном контексту путем POST захтева:
#
#   Antigravity је повезан на http://192.168.0.15:20128 (веза abc123).
#   Нема потребе ништа да налепите — можете затворити овај терминал.
```

Слање се одвија аутоматски кад год активни контекст показује на други
рачунар. Принудно га омогућите или онемогућите помоћу `--push` / `--no-push`, или циљајте одређени
контекст помоћу `--context <name>`.

**Ако ваш рачунар не може да приступи VPS-у** (заштитни зид, нема SSH-а, физички изолована радна станица),
помоћник и даље ради — потребан му је само Google. Користите `--no-push` или једноставно пустите да
слање не успе: уместо одбацивања ауторизације коју сте већ довршили, прећи ће на
исписивање блока.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Затим на **удаљеној** контролној табли отворите **Providers → Antigravity → Connect** и налепите
`omniroute-cred-v1.…` блок у поље **Step 2** (оно прихвата или URL повратног позива
или блок са акредитивима). OmniRoute га декодира, покреће увођење у Cloud Code
на страни сервера и трајно чува везу.

> Блок садржи токен за освежавање — поступајте с њим као са лозинком. При директном слању,
> шаље се једном преко аутентификоване везе вашег контекста; при ручном лепљењу, преко
> везе са контролном таблом. У оба случаја чува се шифрован, а успешно
> слање га никада не исписује у вашем терминалу.

Опције: `--no-browser` (исписује URL уместо аутоматског отварања), `--port <n>`
(фиксира loopback порт), `--timeout <ms>`, `--push` / `--no-push` (замењује
аутоматски избор начина испоруке), `--context <name>` (циља одређени контекст).

### Опција B — SSH тунел са локалним прослеђивањем

Ако имате SSH приступ VPS-у, проследите порт контролне табле тако да се
loopback повратни позив усмери назад на сервер кроз тунел:

```bash
# На вашем ЛОКАЛНОМ рачунару:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# затим отворите http://localhost:20128 у свом ЛОКАЛНОМ прегледачу и повежите Antigravity
# на уобичајен начин — преусмеравање на 127.0.0.1:20128/callback сада стиже до VPS-а преко SSH-а.
```

Пошто контролној табли приступате преко `localhost:20128`, поступак давања Google
сагласности се завршава, а повратни позив се испоручује серверу кроз исти тунел —
блок није потребан. Држите тунел отвореним док се веза не прикаже као активна.

За разлику од добављача са фиксним loopback адресама наведених испод, овде је **једно прослеђивање
довољно**: Antigravity повратни позив користи сам порт контролне табле, па нема другог
порта специфичног за добављача који треба проследити кроз тунел.

> Потпуно безглавна алтернатива (без помоћника и без тунела) јесте да конфигуришете **сопствене**
> Google OAuth веб-акредитиве и јавни основни URL; погледајте OAuth променљиве
> окружења за тог добављача. Две горенаведене опције не захтевају додатно подешавање Google-а.

---

## Повезивање Codex / Grok на удаљеној инсталацији (провајдери са фиксном петљом)

Codex, xAI (`xai-oauth`) и Grok CLI (`grok-cli`) региструју а** фиксно** лоопбацк `redirect_uri` са њиховом узводном OAuth апликацијом. OmniRoute не може променити — провајдер увек шаље прегледач назад на исту тврдо кодирану адресу:

| Провајдер   | Поправљен повратни позив на који провајдер преусмерава |
| ----------- | ------------------------------------------------------ |
| `codex`     | `http://localhost:1455/auth/callback`                  |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                      |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                      |

`localhost` тамо значи** машина која покреће претраживач** , док OmniRoute-ов PKCE сервер за повратни позив слуша** сервера** лоопбацк. Отворите контролну таблу на LAN адреси као што је `http://192.168.0.15:20128` и ова два се никада не сретну: ауторизациони код се испоручује на `localhost:1455` вашег лаптопа, где ништа не слуша, а провајдер не успева да се пријави без појаве грешке.

Контролна табла детектује ово пре отварања искачућег прозора и приказује команду тунела уместо да дозволи да пријава не успе тихо (#8046).

### Поправи — напред** обоје** луке

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Потребна су два прослеђивања, а прослеђивање само једног и даље није успело:

- **`20128`** (порт на контролној табли) чини оригин труе-лоцалхост, што чини да OmniRoute уопште покреће PKCE сервер повратног позива — LAN оригин никада не стиже до те гране.
- **`1455`** (провајдеров фиксни порт за повратни позив) је место на које се прегледач шаље назад; мора да прође тунелом до серверске петље.

Замените `1455` за `56121`/`56122` када повезујете xAI или Grok CLI и `20128` за ваш стварни порт на контролној табли. Држите тунел отворен док се веза не покаже као активна.

> **Немате приступ SSH ?** Codex и Grok CLI такође прихватају налепљени токен — тхе** Налепите API кључ** /** Импорт auth.json** картицу у дијалогу за повезивање. Та путања нема повратни позив, тако да ради из било ког порекла. Codex додатно прихвата токен голог приступа или `~/.codex/auth.json` блоб сесије. Непрозиран Codex лични токен за приступ (`at-...`) иде у** Приступни токен** таб. Налог се проверава пре него што се токен сачува. Токен има ограничен животни век и треба га ротирати, чак и када издавалац не нуди истек. Брисањем локалне везе не опозива се узводни токен. Опозовите га на <https://chatgpt.com/admin/access-tokens>. Ово је компатибилност са званичним акредитивима за поуздано приватно распоређивање, а не одобрење. Страница посвећена токену за приступ тренутно описује пословне и пословне радне просторе; генерички Codex документи за аутентификацију и даље описују Ентерприсе.

---

## Управљање токенима

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ исписује тајну ЈЕДНОМ — одмах је копирајте
omniroute tokens list                 # маскирано: id, назив, scope, префикс, статус, рок
omniroute tokens revoke <id|prefix>   # одмах опозови
omniroute tokens scopes               # објашњава три опсега
```

Команде `tokens` захтевају акредитив са правима **admin**. Токене можете да управљате и на контролној табли,
у **Settings → Access Tokens** (креирање, опозив, копирање једном).

Токен никада не може да се изда са више привилегија него што има његов творац. Токен са опсегом `admin` може
да створи само оператор: сесија контролне табле, локални CLI на самом серверу или `omniroute connect` са лозинком.
Машински акредитиви (токен за приступ `admin` или API кључ са опсегом `manage`/`admin`) могу да издају само токене
са опсегом `write` и `read`; захтев за `--scope admin` враћа `403`. Искључивање пријаве не отвара издавање:
токен за приступ било ког опсега је акредитив који прихватају руте које су увек аутентификоване, па анонимни позив
добија `401` при сваком опсегу.

---

## Конфигурисање CLI кодирања из удаљеног каталога

`omniroute configure` чита** активни сервер** живи каталог модела и уписује конфигурацију** твој** машина.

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

Бирач задржава само модел IDs (никад URLs или акредитиве) у локалној `model-preferences.json` датотеци, у опсегу према контексту и CLI циљу. Фаворити се приказују пре недавних избора; користите `--unfavorite` да уклоните изабрани модел са те context/target листе.

Написани профил упућује на кључ закључивања помоћу енв вар (`OMNIROUTE_API_KEY`) — тајна се никада не уписује на диск. За једнократно основно подешавање Codex ( `[model_providers.omniroute]` блок), погледајте [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Покретање CLI на даљинском (није написана конфигурација)

`omniroute run <target>` такође поштује активни контекст: удаљена база URL и акредитив контекста се убризгавају само у покренути процес.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Циљеви: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (један извор: `bin/cli/cli-manifest.mjs`). Qwen и Gemini раде са привременим изолованим домом који се уклања на изласку, тако да лансирање никада не додирује — или пропушта у — вашу личну конфигурацију алата.

### Команде за подешавање по ЦЛИ-у

Сваки подржани CLI има команду за подешавање на даљину (све поштују активни контекст, или `--remote <url> --api-key <key>`). Алату је потребан API кључ, јер приступни токен није за моделе. Команде које чувају кључ у подешавањима алатке узимају прву од ових која постоји: `--api-key`, API кључ сачуван у контексту, `OMNIROUTE_API_KEY`.

| CLI         | Цомманд                    | Шта пише                                                                                                                                                                 |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` профили (по моделу)                                                                                                                        |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (по моделу)                                                                                                                    |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — провајдер компатибилан са `omniroute` опенаи са сваким моделом каталога (покрени `opencode -m omniroute/<model>`)                   |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI режим) + штампа подешавања екстензије VS кода за лепљење (компатибилан са ОпенАИ, Басе URL** без** `/v1`)                |
| Кило Цоде   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Подешавања кода `kilocode.*` — ОпенАИ компатибилан, Басе URL** са** `/v1`                                                     |
| Настави     | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** са** `/v1`, кључ преко `${{ secrets.OMNIROUTE_API_KEY }}`                     |
| Cursor      | `omniroute setup-cursor`   | штампа кораке у апликацији (Подешавања → Модели → Замени OpenAI Басе URL** са** `/v1` + кључ + модел). Cursor конфигурација је непрозирна само SQLite — табла за ћаскање |
| Роо Цоде    | `omniroute setup-roo`      | пише Роо импорт JSON (`~/.omniroute/roo-settings.json`) + поставља `roo-cline.autoImportSettingsPath` + штампа UI кораке (компатибилан са ОпенАИ, Басе URL** са** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` провајдер, `base_url`** са** `/v1`, кључ преко `$OMNIROUTE_API_KEY`                                                       |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** са** `/v1`, кључ чита Zed из `$OMNIROUTE_API_KEY` (никада написан)            |
| Гуска       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** без** `/v1` + `GOOSE_MODEL`) + енв рецепт                                                       |
| Аидер       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** без** `/v1` + `model: openai/<id>`) + енв рецепт (`aider --message --yes`)                                                      |
| Qwen Цоде   | `omniroute setup-qwen`     | `~/.qwen/settings.json` В4 `modelProviders.openai` унос + `OMNIROUTE_API_KEY` у `~/.qwen/.env`                                                                           |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode има и богатију** плугин** интеграција: `omniroute setup opencode` (сада удаљени преко `--remote`) инсталира `@omniroute/opencode-plugin`. `setup-opencode` је лагана опенаи компатибилна алтернатива. Кључ API се референцира преко `{env:OMNIROUTE_API_KEY}` — никада није уписан на диск.
>
> На OpenCode в2, уместо тога користите `@omniroute/opencode-plugin-v2` : исти каталог, другачији уговор о учитавању. Чита кључ из OpenCode сопственог складишта акредитива када је интеграција повезана, тако да удаљеном мрежном пролазу уопште није потребан кључ у `opencode.json`.

---

## Управљање контекстима (пребацивање између сервера)

А** контексту** је сачувани сервер (baseUrl + акредитив + опсег). `omniroute connect` креира један и чини га активним; од тада па надаље команде га циљају. Управљајте и прелазите између њих помоћу `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Пребаците сервере** — команде прате активни контекст, осим [оних које остају на вашој машини](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Изаберите сервер једне команде** без пребацивања. `--context` именује сачувани сервер, `--base-url` узима било коју адресу, а `--api-key` је кључ за слање. Они раде пре и после команде:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Редослед је: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, активни контекст. `launch`, `launch-codex`, `fcc-claude` и `setup-*` команде не читају `OMNIROUTE_BASE_URL`. У команди која такође има `--port`, `--base-url` и `--context` побеђују.
- Акредитив контекста иде само на сервер тог контекста.
- Празна вредност и контекст који није сачуван су грешке и захтев се не шаље.
- Команда која шаље промену другом серверу или тражи од вас да је потврдите, прво штампа адресу на стдерр: `Server: https://staging.example.com:20128`. `--quiet` то сакрива.
- Неколико команди користи једно од ових имена за нешто друго. После `nodes add`, `--base-url` је адреса чвора; после `cost`, `--api-key` приказује само кључ са тим именом или ИД-ом. Пре команде, обоје и даље бирају сервер и кључ.

**Додајте контекст ручно** (уместо `connect`), прегледајте или преименујте:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Уклоните контекст** — тражи потврду; пређите `--yes` да бисте га прескочили (потребно за скрипте/неинтерактивне шкољке, које иначе безбедно одбијају):

```bash
omniroute contexts remove stg --yes
```

> `default` (лоцалхост) се не може уклонити. Уклањање активног контекста враћа се на `default`. Савет: уклањање контекста само испушта** локални** сачувани акредитиви — опозива токен на серверу помоћу `omniroute tokens revoke <id>` да би заправо угасио приступ.

**Извоз / увоз** контексте (нпр. да их померате између машина). Извози подразумевано изостављају акредитиве, укључујући акредитиве сачуване у резервном фајлу. Експлицитно користите `--include-secrets` када је потребна преносива резервна копија са акредитивима:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` решава референце везаних кључева пре извоза и не успева ако се не може прочитати било који референтни акредитив. `--no-secrets` увек има предност. Датотеке за извоз се пишу атомски у режиму `0600`. Третирајте експлицитни извоз који носи тајну као тајни материјал. На системима без главе без употребљивог OS привезка за кључеве, CLI се враћа на `config.json` са режимом `0600` и штампа једнократно упозорење; подразумевани извоз остаје редигован у овом режиму.

---

## Брза провера целокупног процеса

Животни циклус који можете директно копирати и налепити ради провере удаљеног подешавања
од почетка — повежите се, направите токен ограниченог опсега, усмерите команду, вратите
се назад и уклоните подешавање. Замените `192.168.0.15` адресом хоста/IP адресом свог
сервера (Tailscale, LAN или јавни `https://…` URL).

```bash
# 1. Повезивање (лозинка → администраторски токен, сачуван као контекст који постаје активан)
omniroute connect 192.168.0.15                 # или: --key oma_live_xxxx  (без лозинке)
omniroute contexts current                     # приказује удаљени сервер + опсег

# 2. Коришћење — команде за управљање сада се извршавају на удаљеном серверу
omniroute tokens create --name laptop --scope read   # прави токен ужег опсега
omniroute tokens list                                 # маскирана листа са удаљеног сервера

# 3. Пребацивање у оба смера
omniroute contexts use default                 # → локално
omniroute contexts use 192-168-0-15            # → поново удаљено (назив из `contexts list`)

# 4. Уклањање. НАПОМЕНА: `contexts remove` брише само ЛОКАЛНИ акредитив —
#    НЕ опозива токен на серверу. Прво га опозовите на серверу ако желите
#    да заиста онемогућите приступ.
omniroute tokens revoke <id|prefix>            # онемогућава приступ на серверу
omniroute contexts remove 192-168-0-15 --yes   # уклања локални контекст (чак и ако је активан → враћа се на default), без упита
```

> `--yes` чини `contexts remove` неинтерактивним (обавезно у скриптама/CI окружењу;
> без њега неинтерактивна љуска безбедно одбија радњу уместо да се заглави). Уклањањем
> **активног** контекста аутоматски се прелази на `default`.

---

## Безбедносне напомене

- Отворени текст токена приказује се само једном; чува се само SHA-256 хеш (исто као код API кључева).
- `omniroute connect` поново користи закључавање услед покушаја пријаве методом грубе силе и евидентирање активности.
- За пренос је пожељно користити HTTPS или Tailnet; за самостални назив хоста подразумевано се користи `http://`
  ради једноставније употребе на LAN/Tailscale мрежама — проследите пуну `https://…` URL адресу да бисте користили TLS.
- Препоручена локална контекстуална датотека је `~/.omniroute/config.json` (`chmod 600`)
  и садржи само `credentialRef`; сам токен се чува у системском
  складишту акредитива (`keytar`) и никада се не исписује у евиденцијама. Инсталације без графичког окружења и без
  функционалног изворног складишта акредитива користе исту датотеку са дозволама `0600` као експлицитну резервну опцију и
  једном приказују упозорење. Након инсталирања позадинског система за складиште акредитива користите
  `omniroute contexts migrate --yes`.

---

## API крајње тачке (референца)

| Метод  | Путања                | Аутентификација             | Опсег                         |
| ------ | --------------------- | --------------------------- | ----------------------------- |
| POST   | `/api/cli/connect`    | лозинка; 2FA ако је укључен | — (јавно, заштићено лозинком) |
| GET    | `/api/cli/whoami`     | приступни токен             | читање                        |
| GET    | `/api/cli/tokens`     | приступни токен             | администраторски              |
| POST   | `/api/cli/tokens`     | приступни токен             | администраторски              |
| DELETE | `/api/cli/tokens/:id` | приступни токен             | администраторски              |

Погледајте [openapi.yaml](../openapi.yaml) за комплетне шеме.
