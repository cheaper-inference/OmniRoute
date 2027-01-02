# Tunnels Guide (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Източник на истината:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute може да изложи своя локален сървър (`http://localhost:20128`) на обществения интернет чрез три тунелни бекенда. Това е полезно за:

- OAuth обратни извиквания от облачни доставчици (Antigravity, Gemini, Cursor), които се нуждаят от публично достъпно пренасочване URL.
- Споделяне на вашето локално копие със съотборници без внедряване на VM.
- Мобилно, дистанционно или междумрежово тестване.

И трите бекенда се управляват в процеса — OmniRoute starts/stops основния двоичен файл или SDK от таблото за управление или REST API. Не се изисква настройка на обратен прокси или systemd.

## Кратък преглед на бекендите

| Бекенд                      | Устойчивост                                               | Цена                        | Настройка                                             |
| --------------------------- | --------------------------------------------------------- | --------------------------- | ----------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Временен (URL адресът се променя при всяко рестартиране)  | Безплатен                   | Не е нужна — автоматично инсталира `cloudflared`      |
| **ngrok**                   | Стабилен при конфигуриран платен план или фиксиран домейн | Безплатен план + платени    | Изисква ngrok акаунт + authtoken                      |
| **Tailscale Funnel**        | Стабилен за всеки възел във вашата tailnet                | Безплатен за лична употреба | Изисква инсталация и вход в Tailscale + ACL за Funnel |

Реализациите се намират в `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` и `src/lib/tailscaleTunnel.ts`. И трите връщат обект
`status` с еднаква структура и полета `phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl` и `lastError`, така че таблото за управление да може да ги визуализира
по един и същ начин.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` изпълнява `cloudflared` като дъщерен процес. Той
поддържа два режима, избирани според това дали е предоставена конфигурация за
именуван тунел:

- **Бърз тунел (по подразбиране).** Изпълнява `cloudflared tunnel --url
http://localhost:<apiPort>` и извлича присвоения URL адрес `*.trycloudflare.com`
  от стандартния изход. URL адресите са временни и се променят при всяко
  рестартиране.
- **Именуван тунел (по избор).** Когато `CLOUDFLARED_CONFIG` сочи към локално
  управляван `config.yml` на cloudflared, OmniRoute изпълнява `cloudflared tunnel --no-autoupdate
--config <path> run`, което ви предоставя **стабилно именувано име на хост**.
  Конфигурацията задава UUID на тунела, `credentials-file` и маршрутизирането
  чрез `ingress`, така че не се подава `--url` и не се изисква токен от таблото
  за управление на Zero Trust. `run` прочита идентификационните данни от
  абсолютния път `credentials-file` в конфигурацията — не е необходим
  `cert.pem` (той се използва само за управление на жизнения цикъл на тунела).

Основни характеристики:

- **Автоматична инсталация.** При първо използване OmniRoute изтегля най-новия
  изпълним файл `cloudflared` от официалните издания в GitHub (управляваната
  инсталация се намира в `DATA_DIR/cloudflared/`). SHA256 на изтегления файл се
  проверява спрямо манифеста на изданието преди изпълнение.
- **Наблюдение на процеса.** PID на cloudflared и определеният URL адрес се
  съхраняват в `quick-tunnel-state.json`, така че таблото за управление да може
  да възстанови състоянието след презареждане.

### Настройване на именуван тунел (стабилно име на хост)

1. Създайте локално управляван тунел чрез CLI на cloudflared (еднократно):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Създайте `~/.cloudflared/config.yml`, който маршрутизира името на вашия хост
   към локалния API порт на OmniRoute (по подразбиране 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Насочете OmniRoute към конфигурацията и (ре)стартирайте тунела:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # по избор — заменя името на хост, което OmniRoute отчита; в противен случай се прочита от
   # първото правило за ingress в конфигурацията:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Активирайте тунела по същия начин като бърз тунел (чрез REST / таблото за
   управление / CLI по-долу). Именуваният тунел не извежда публичен URL адрес за
   автоматично извличане, затова готовността се установява чрез регистрираната
   връзка на cloudflared с граничната мрежа, а `publicUrl`/`apiUrl` се отчитат от
   `CLOUDFLARED_HOSTNAME` (или от името на хост в първото правило за ingress в
   конфигурацията).

### Активиране / деактивиране чрез REST

Крайната точка използва тяло `{action: "enable" | "disable"}`, а не отделни
пътища `start`/`stop`. Изисква се удостоверяване за управление (администраторска
сесия или администраторски API ключ).

```bash
# Активиране
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Състояние
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Деактивиране
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Или чрез таблото за управление: **Настройки → Тунели → Cloudflare**.

### Незадължителни променливи на средата

| Променлива                                           | Предназначение                                                                                                                                                                       |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `CLOUDFLARED_BIN`                                    | Заменя пътя до изпълнимия файл. Ако е зададен и валиден, OmniRoute го използва, вместо да го изтегля.                                                                                |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Транспортен протокол (по подразбиране `http2`; също `quic`, `auto`).                                                                                                                 |
| `CLOUDFLARED_CONFIG`                                 | Път до локално управляван `config.yml` на cloudflared. Когато е зададен, OmniRoute стартира **именуван/постоянен** тунел (`tunnel --config <path> run`) вместо бърз тунел.           |
| `CLOUDFLARED_HOSTNAME`                               | Заменя докладваното публично име на хост на именувания тунел (напр. `ai.example.com`). Когато не е зададено, се прочита от първото име на хост в `ingress` от конфигурационния файл. |

## 2. ngrok

`src/lib/ngrokTunnel.ts` използва**`@ngrok/ngrok` SDK** (в процес, без CLI подпроцес). Родният модул се импортира лениво при първото стартиране, така че платформи без предварително изградени двоични файлове да не прекъсват приложението при зареждане.

### Предпоставки

1. Регистрирайте се в <https://ngrok.com>.
2. Копирайте вашия authtoken от таблото за управление ngrok.
3. Предоставете го или чрез:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, или
   - Табло за управление:** Настройки → Тунели → ngrok** , или
   - REST тяло (еднократно): `{"action":"enable","authToken":"<token>"}`, приема се само от тази машина или нейната локална мрежа (loopback или частен LAN, никога чрез обратен прокси). Отдалечено табло за управление позволява тунела със `NGROK_AUTHTOKEN` на сървъра.

Ако нито едно от тях не е конфигурирано, състоянието връща `phase: "needs_auth"`.

### Активиране / деактивиране чрез REST

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Отговорът включва присвоения `publicUrl` (напр. `https://abcd-1234.ngrok-free.app`). Персонализираните домейни, региони и правила за политика трябва да бъдат конфигурирани в ngrok таблото за управление — OmniRoute само препраща локалната цел URL към SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` организира системата `tailscale` CLI, за да разкрие локалния API порт чрез** фуния** (изход на Tailscale за публичен интернет за обслужване). Поддържа пълния жизнен цикъл: инсталиране, влизане, стартиране на демон, активиране, деактивиране.

Реализацията извиква `tailscale funnel --bg <port>` (фонов режим). Общественият URL има формата `https://<machine>.<tailnet>.ts.net/`.

### Предпоставки

1. Инсталирайте Tailscale (или оставете OmniRoute да го направи — вижте крайната точка `install` по-долу).
2. Влезте (`tailscale login` или чрез OmniRoute крайната точка на `login` ).
3. Активирайте Funnel за вашата tailnet в административната конзола Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

На Linux и macOS демонът (`tailscaled`) изисква `sudo` за управление. Крайните точки POST приемат незадължително поле `sudoPassword`, което се препраща към MITM кеша за пароли на OmniRoute(`getCachedPassword` / `setCachedPassword`) за времетраенето на повикването. Windows използва услугата по подразбиране за инсталиране на `C:\Program Files\Tailscale\tailscale.exe`.

### Какво се променя при активиране и спиране

OmniRoute управлява един запис в Tailscale: `/` на порт 443, сочещ към собствения си API порт.

**Активирайте** отваря този запис. Когато порт 443 вече се използва от друг запис Tailscale или когато текущите записи не могат да бъдат прочетени, той отговаря `409` с причината и не променя нищо.

**Спрете** затваря този запис, след което чете записите отново, за да го потвърди. Ако това не може да бъде потвърдено, той отговаря `500`, тунелът остава маркиран като активиран и можете да проверите състоянието с `tailscale funnel status`. Отговорът има още две полета:

| Поле     | Стойност         | Значение                                                                       |
| -------- | ---------------- | ------------------------------------------------------------------------------ |
| `funnel` | `closed`         | Фунията е затворена                                                            |
| `funnel` | `closed_port`    | Фунията е затворена и Фунията вече е изключена за целия порт 443               |
| `funnel` | `open_elsewhere` | Записът на OmniRoute е затворен, но друг поддържа порт 443 отворен             |
| `daemon` | `stopped`        | OmniRoute започна `tailscaled` и свърши                                        |
| `daemon` | `not_ours`       | OmniRoute не стартира `tailscaled`, така че продължава да работи               |
| `daemon` | `needs_password` | OmniRoute стартира `tailscaled`, но има нужда от `sudoPassword`, за да го спре |
| `daemon` | `unverified`     | Не е сигурно, че OmniRoute е започнала `tailscaled` или че е приключила        |
| `daemon` | `kept_in_use`    | OmniRoute стартира `tailscaled`, но чрез него се обслужва нещо друго           |

На Windows Tailscale е услуга на цялата машина и OmniRoute никога не я спира.

### REST крайни точки

Tailscale има по-богата повърхност от другите бекендове, тъй като инсталирането, влизането, демонът и тунелът са отделни проблеми.

| Крайна точка                          | Метод  | Цел                                                                       |
| ------------------------------------- | ------ | ------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Обобщено състояние на тунела (`phase`, `tunnelUrl`, `apiUrl` и др.)       |
| `/api/tunnels/tailscale/check`        | `GET`  | Проверка на по-ниско ниво: инсталирана? влязъл в системата? демон работи? |
| `/api/tunnels/tailscale/install`      | `POST` | Инсталирайте Tailscale (SSE-поточно предавани събития) — Linux/macOS      |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Стартирайте `tailscaled` на Linux/macOS                                   |
| `/api/tunnels/tailscale/login`        | `POST` | Започнете процеса на влизане; връща `authUrl` за отваряне в браузър       |
| `/api/tunnels/tailscale/enable`       | `POST` | Стартирайте фунията за порта API                                          |
| `/api/tunnels/tailscale/disable`      | `POST` | Спрете фунията                                                            |

Всички Tailscale крайни точки изискват удостоверяване за управление (вижте `routeUtils.ts :: requireTailscaleAuth`).

Пример за активиране:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Ако фунията не е активирана в администраторската конзола, отговорът включва `funnelNotEnabled: true` плюс `enableUrl` за отваряне в браузър.

### Незадължителни env vars

| Променлива      | Цел                                |
| --------------- | ---------------------------------- |
| `TAILSCALE_BIN` | Замени двоичния път на `tailscale` |

## Резюме на крайната точка

| Крайна точка                          | Метод  | Тяло                                | авт        |
| ------------------------------------- | ------ | ----------------------------------- | ---------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | управление |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | управление |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | управление |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | управление |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | управление |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | управление |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | управление |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | управление |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | управление |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | управление |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | управление |

Няма централна `/api/settings/tunnels` крайна точка — всеки бекенд е независим.

ngrok `POST` приема `authToken` в тялото само от loopback или частния LAN; отдалечен повикващ получава `403` и активира тунела с `NGROK_AUTHTOKEN` на сървъра.

## Съображения за OAuth обратните извиквания

Когато предоставяте достъп до OmniRoute чрез тунел, таблото за управление и OAuth потоците трябва
да изграждат URL адресите за обратно извикване спрямо **публичното** име на хоста, а не спрямо `localhost`. В противен случай
OAuth доставчикът пренасочва потребителя обратно към URL адрес, до който сървърите му нямат достъп,
и установяването на връзката е неуспешно.

Редакциите в таблото за управление и запазването на настройките не изискват фиксиране на името на тунелния хост в
`NEXT_PUBLIC_BASE_URL`. Удостовереното табло за управление изпраща опасните заявки към същия origin
със CSRF токен, обвързан със сесията, така че временните хостове на Cloudflare Quick Tunnel
могат да продължат да се използват за обичайно управление чрез потребителския интерфейс след влизане.

Задайте:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

и рестартирайте OmniRoute, преди да стартирате OAuth. При временните Cloudflare Quick
Tunnels URL адресът се променя след всеки рестарт, затова за OAuth в продукционна среда предпочитайте ngrok със запазен
домейн или Tailscale Funnel.

## Състояние и наблюдение

Таблото за управление показва състоянието на тунела в **Настройки → Тунели**:

- Активните бекенд системи и текущата `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Текущия публичен URL адрес и извлечения API URL адрес (`<publicUrl>/v1`).
- Локалния целеви URL адрес, към който тунелът препраща.
- Последното съобщение за грешка, ако има такова.

За програмно наблюдение извършвайте периодични заявки към отделните за всяка бекенд система крайни точки с `GET`. Едновременното изпълнение на повече
от една бекенд система е разрешено; OmniRoute ще проследява всяка от тях
независимо.

## Отстраняване на неизправности

### "cloudflared двоичен файл не е намерен"

OmniRoute се опитва да се инсталира автоматично при първо използване. Ако инсталацията е блокирана (ограничена мрежа, няма достъп до GitHub ), изтеглете `cloudflared` ръчно от
<https://github.com/cloudflare/cloudflared/releases> и задайте
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: изисква се удостоверителен токен"

`phase: "needs_auth"` означава, че не е намерен authtoken. Задайте `NGROK_AUTHTOKEN` в `.env`, конфигурирайте го чрез таблото за управление или, от тази машина или нейната локална мрежа, подайте `authToken` в тялото на enable POST.

### "tailscale: фунията не е активирана"

Когато отговорът за разрешаване включва `funnelNotEnabled: true`, фунията е деактивирана за вашата мрежа. Отворете върнатия `enableUrl` (или страницата с функции на администраторската конзола) и включете Funnel.

### „Порт 443 вече се използва от друг запис Tailscale “

Стартирайте `tailscale serve status` за да видите какво използва порт 443. Преместете този запис на друг порт или го изключете, след което активирайте фунията отново.

### Тунелните URL промени прекъсват OAuth

Използвайте ngrok със запазен домейн или Tailscale Funnel (и двата стабилни за възел). Cloudflare бързите тунели са ефимерни по дизайн и не се препоръчват за дълготрайни OAuth обратни извиквания.

### Отказано е разрешение на Linux/macOS за Tailscale

`tailscaled` се нуждае от root. Осигурете `sudoPassword` на съответната POST крайна точка или стартирайте демона сами (`sudo systemctl start tailscaled`).

## Вижте също

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — изходящо прокси (1proxy, SOCKS5, HTTP) за
  изходящ трафик.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — пълен списък на променливите на средата, включително
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — алтернативи на тунелирането за стабилен
  публичен хостинг.
- Изходен код: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
