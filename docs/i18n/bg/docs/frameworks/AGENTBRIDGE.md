# AgentBridge (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge е MITM (Man-in-the-Middle) прокси на OmniRoute. Той прихваща HTTPS трафик от IDE AI агенти, записва го в Traffic Inspector и изпраща заявките, които имат картографиране на модела чрез механизма за маршрутизиране на OmniRoute. Картографирането на модели работи за Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code и отворен код. За Kiro AgentBridge прихваща само `api.anthropic.com`, а не хостовете, които Kiro публикува. Cursor и Zed са само за улавяне и Trae все още се разследва. §4 съдържа подробности за всеки агент.

**Местоположение на таблото:** `/dashboard/tools/agent-bridge`** Група от страничната лента:** Инструменти (след Cloud Agents)** Вижте също:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — наблюдава целия прихванат трафик в реално време; `docs/security/MITM-TPROXY-DECRYPT.md` (git; не е компилиран в `/docs`) — Linux TPROXY прозрачен режим на декриптиране, задвижван от `/api/tools/agent-bridge/tproxy` маршрута.

---

## §1 Преглед

### Какво е AgentBridge?

Когато IDE агент (напр. GitHub Copilot, Cursor, Claude Code) направи API повикване, той се свързва директно с доставчика AI нагоре (OpenAI, Anthropic и т.н.). AgentBridge прихваща тази връзка прозрачно на ниво TLS — без да изисква промяна на конфигурацията на агента. Заявка, чийто модел има запазено картографиране, отива към OmniRoute; всяка друга заявка продължава към първоначалния доставчик непроменена.

Това означава, че можете:

- **Пренасочване на агент към друг доставчик** (за агентите, които поддържат картографиране, вижте §4): Copilot иска OpenAI модел? Изпратете го до Anthropic Claude, Gemini или някой от 590 доставчика на OmniRoute.
- **Прилагане на съпоставяния на модели** : `gemini-3-flash` → `claude-sonnet-4.7`, без смяна на агента.
- **Наблюдавайте целия трафик на агенти** : всяко прихванато искане се публикува на [инспектора по пътищата](./TRAFFIC_INSPECTOR.md).
- **Приложете OmniRoute устойчивост** : комбинирано маршрутизиране, прекъсвачи, резервни варианти и проследяване на разходите работят и за картографираните заявки.

### Позициониране срещу пазара

| Характеристика                   | 9 рутер | анти-апи | llm-прехващач | **OmniRoute AgentBridge** |
| -------------------------------- | :-----: | :------: | :-----------: | :-----------------------: |
| Antigravity                      |    ✓    |    ✓     |       —       |             ✓             |
| GitHub Copilot                   |    ✓    |    ✓     |       —       |             ✓             |
| Kiro (AWS)                       |    ✓    |    ✓     |       —       |    Ограничен (виж §4)     |
| OpenAI Codex                     |    —    |    ✓     |       —       |             ✓             |
| Cursor IDE                       |    ✓    |    ✓     |       —       |      Само заснемане       |
| Zed Industries                   |    —    |    ✓     |       —       |      Само заснемане       |
| Claude Code                      |    —    |    —     |       ✓       |             ✓             |
| Отворен код                      |    —    |    —     |       ✓       |             ✓             |
| Трей                             |    —    |    —     |       —       |      🔍 Разследване       |
| Табло UI                         |    ✓    |    ✗     |       ✗       |             ✓             |
| Пътен инспектор                  |    ✗    |    ✗     |       ✓       |             ✓             |
| OmniRoute маршрутизиране         |    ✗    |    ✗     |       ✗       |             ✓             |
| Картографиране на модел UI       |    ✗    |    ✗     |       ✗       |             ✓             |
| Обходен списък                   |    ✗    |    ✗     |       ✓       |             ✓             |
| CA сертификат нагоре по веригата |    ✗    |    ✗     |       ✓       |             ✓             |

---

## §2 Архитектура

### 2.1 Преглед на компонентите

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### 2.2 MITM сървър (`src/mitm/server.cjs`)

Основният MITM сървър работи като Node.js CJS дъщерен процес (за да се избегне пренаписването на съществуващата CJS кодова база). то:

- Слуша на порт 443 (изисква привилегия или `authbind`/`setcap`)
- Получава CONNECT тунели от OS (чрез `/etc/hosts` DNS пренасочване)
- Генерира per-SNI TLS сертификати, подписани от AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Разрешава целевия агент чрез Host header чрез `targets/index.ts` регистър
- Изпраща до слоя манипулатор TypeScript чрез HTTP към `http://127.0.0.1:20128`

`TARGET_HOSTS` се зарежда от `DATA_DIR/mitm/targets.json` (написано от `targets/index.ts` при зареждане), което позволява динамични актуализации без рестартиране на CJS сървъра.

> **Root-CA модел (#6684).** Описанието на per-SNI-cert-signed-by-a-CA по-горе е моделът на постоянен root-CA, добавен в #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, повторно използване на CA/leaf крипто, вече доказано за TPROXY в `src/mitm/tproxy/dynamicCert.ts`) — той заменя по-стария единичен статичен самоподписан лист (`src/mitm/cert/generate.ts`, все още обхват само на антигравитационните хостове), който гол `server.crt`/`server.key` двойка на диска показва.** Миграционно поведение** : нова инсталация (без предишен `server.crt`) автоматично получава root-CA модела; инсталация, която вече се е доверила на стария статичен лист, продължава да го използва, докато операторът не зададе `MITM_ROOT_CA_ENABLED=true` и рестартира моста (`src/mitm/cert/migration.ts` е функцията за чисто вземане на решения — надежден MITM CA, който може да подпише лист за** всякакви** хостът е значително по-мощен от стария лист с фиксиран SAN, така че превключвателят никога не е безшумен за вече доверена инсталация). Сертификатът CA инсталира в същия слот `omniroute-mitm.crt` trust-store, използван от стария лист (`cert/install.ts::installCaCert`) — не е необходимо почистване на двойно доверие.

### 2.3 Основа на манипулатора (`src/mitm/handlers/base.ts`)

Всички манипулатори на агенти разширяват `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Всеки манипулатор извиква `hookBufferStart()` преди прокси и `hookBufferUpdate()`, когато завърши. Тези избутват `InterceptedRequest` записи в `globalTrafficBuffer` (вижте [Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Регистър на целите (`src/mitm/targets/`)

Всеки агент има декларативен целеви файл:

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

Регистърът (`targets/index.ts`) експортира `ALL_TARGETS` и излъчва `DATA_DIR/mitm/targets.json` при зареждане.

### 2.5 Списък за преминаване и заобикаляне (`src/mitm/passthrough.ts`)

**Обходен списък** (маркирано първо, с предимство пред съвпадението на целта):

- Модели по подразбиране: банкови хостове, `.gov.`, OAuth/SSO доставчици (Okta, Auth0) и др.
- Потребителски модели: съхранени в DB таблица `agent_bridge_bypass`
- Заобиколените хостове получават прозрачен TCP тунел — TLS** никога не е дешифриран**

**Преминаване по подразбиране** (няма съвпадение на целта и не е в байпас):

- Също така получава TCP тунел — връзките никога не се прекъсват
- Предотвратява AgentBridge да наруши общия системен HTTPS трафик

Приоритет на маршрутизиране:

```
bypass list → target match → passthrough
```

### 2.6 Upstream CA сертификат (`src/mitm/upstreamTrust.ts`)

За корпоративни мрежови среди с персонализиран CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Когато е зададено, конфигурира глобалния диспечер на `undici` с допълнителен CA сертификат, позволявайки AgentBridge да достигне до доставчици нагоре по веригата чрез корпоративни TLS терминиращи проксита.

### 2.7 Тайно маскиране (`src/mitm/maskSecrets.ts`)

Независимият скенер за чиста стая се прилага към тела на заявки и заглавки на идентификационни данни** преди** те влизат в буфера на Traffic Inspector или във всеки дневник. Той извършва едно линейно преминаване:

- `sk-` / `ak-` / `pk-` токени с префикс (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>` идентификационни данни, с предимство на цял токен
- Общи дълги непрозрачни токени (≥ 40 знака), включително пунктирани и подплатени форми

`sanitizeHeaders()` запазените имена с малки букви, обединява детерминистично стойностите на масива, премахва споделения списък за отказ hop-by-hop/framing (включително прокси удостоверяване), редактира напълно `cookie` и `set-cookie` и делегира стойности на идентификационни данни на скенера.

---

## §3 Настройка

### 3.1 Start/stop сървърът MITM

Използвайте AgentBridge сървърната карта на `/dashboard/tools/agent-bridge`:

| Действие                          | Описание                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Стартирайте сървъра               | Създава `src/mitm/server.cjs` на порт 443. Под root-CA модела създава `ca.crt` при първо стартиране и се доверява на активния сертификат, когато е налична sudo парола                                                                                                                                                                                                             |
| Спрете сървъра                    | Грациозно затваря дъщерния процес                                                                                                                                                                                                                                                                                                                                                  |
| Рестартирайте сървъра             | Спиране на стартиране + (взема целеви промени и регенериран сертификат)                                                                                                                                                                                                                                                                                                            |
| Сертификат за доверие             | Инсталира активния сертификат в довереното хранилище OS : `DATA_DIR/mitm/ca.crt` под модела root-CA, `DATA_DIR/mitm/server.crt` при инсталация на наследен лист                                                                                                                                                                                                                    |
| Изтеглете Cert                    | Изтегля активния сертификат за ръчна инсталация (`omniroute-mitm-ca.crt` = `ca.crt` или `omniroute-mitm.crt` = `server.crt` при инсталация на наследен лист)                                                                                                                                                                                                                       |
| Повторно генериране на сертификат | Никога не променя модела на сертификата. Legacy-leaf install: създава нов `server.crt`/`server.key` (рестартирайте сървъра, за да го обслужвате). Root-CA модел: върти `ca.crt`/`ca.key`, отказано, докато сървърът работи; доверен стар CA е ненадежден първи (нуждае се от паролата sudo) или ротацията се прекъсва. След това клиентите трябва отново да се доверят на новия CA |

### 3.2 Доверете се на сертификата

Сертификатът AgentBridge CA трябва да бъде доверен от OS, преди IDEs да приеме MITM връзката.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (ключодържател):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Или използвайте бутона „Trust Cert“ в таблото за управление (изпълнява подходящата команда за вашия OS, с sudo подкана, ако е необходимо).

#### Базираната на електрони IDEs игнорира OS trust store (`NODE_EXTRA_CA_CERTS`)

Някои IDEs — особено**Antigravity IDE** , и други Electron / VS Приложения, извлечени от код, — обединяват своя собствена среда за изпълнение Node.js която** не се консултира с OS trust store** за изходящ `fetch` /HTTPS. Доверяването на CA на ниво OS/NSS е достатъчно за родния файл на IDE** бекенд** (напр. езиков сървър Go, който използва пакета OS CA. Беше съобщено, че този в Antigravity 2.25.0 на macOS отхвърля доверен на OS CA, вижте Известни ограничения в §5), но**Electron интерфейс** все още ще се провали TLS — се появява, тъй като приложението е _излязло_ или показва _"грешка при свързване"_, въпреки че MITM регистрационният файл показва извикванията за стартиране на бекенда, връщащи `200`. Необходими са две стъпки и двете имат значение:

1. Насочете изрично времето за изпълнение към CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Стартирайте IDE от тази обвивка.** Стартирането му от иконата на работния плот / Dock / менюто "Старт" го прави** не** наследява износа на shell и `~/.config/environment.d/*.conf` се прилага само след ново графично влизане. Пълно излизане от IDE първо — Electron's singleton lock означава, че второто стартиране просто фокусира съществуващия процес и новата среда се игнорира.

Стъпката на OS-trust + NSS по-горе остава необходима (мрежовият стек на Chromium, използван от някои потоци за удостоверяване, чете NSS хранилището за всеки потребител и има свои собствени статични пинове за `*.googleapis.com`, които локално доверен CA отменя). `NODE_EXTRA_CA_CERTS` покрива пътя на Node `fetch` върху него.

### 3.3 DNS маршрутизиране

За всеки агент, който искате да прихванете, неговият(ите) API хост(ове) трябва да се преобразува в `127.0.0.1`. AgentBridge управлява автоматично `/etc/hosts` записи, когато превключите DNS за агент в съветника за настройка.

Примерни `/etc/hosts` записи за GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Картографиране на модела

Използвайте таблицата за съпоставяне на модела във всяка карта на агент, за да дефинирате целевите съпоставяния на източника → :

| Изходен модел (местен агент) | Целеви модел (OmniRoute) |
| ---------------------------- | ------------------------ |
| `gpt-4o`                     | `claude-sonnet-4.7`      |
| `*` (заместващ знак)         | `claude-haiku-4.7`       |

Заместващият знак `*` картографира всеки неразпознат модел към посочената цел. Продължава в `agent_bridge_mappings` таблицата.

Проксито прилага съпоставяне само към пътищата, изброени в `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), сравнени като цели пътища. Antigravity е изключение: всеки път, който съдържа `:generateContent` или `:streamGenerateContent` съвпада. Всяка друга заявка отива към собствения доставчик на агента непроменена. Маркирани агенти** Само заснемане** в §4 нямат такъв път: техните заявки се появяват в Traffic Inspector, но картографирането няма ефект върху тях.

За Antigravity съпоставяне, запазено тук, има предимство пред това, което CLI кодовата страница или синхронизирането на модела съхранява за същия модел, а `*` запазен тук, пред който и да е от техните. Усилието за разсъждение, зададено на CLI кодовата страница, все още се прилага, докато съпоставянията на Antigravity картата не бъдат запазени отново.

> **Съвет — открийте истинския модел на агента IDs.** IDE може да изпрати имена на модели, които се различават от неговите UI етикети и които се променят между основните версии. например**Antigravity 2** изпраща `gemini-3.1-pro-low`, `gemini-pro-agent` и `gemini-3.1-flash-lite` по кабела — а не `gemini-2.5-pro` показан в по-стари документи. Изпратете един чат без съответстващо картографиране на място: MITM регистрира точния входящ `model:` и предава заявката. Картирайте тази литерална стойност, след което следващата заявка се прихваща и насочва към вашата цел.

### 3.5 Бележка за риск

AgentBridge прихваща идентификационни данни (OAuth токени, API ключове), които IDE използва за удостоверяване с доставчици нагоре по веригата. Това са** маскиран преди влизане** (вижте §2.7), но са видими за MITM слоя на OmniRoute. Първото активиране на всеки агент показва модално съобщение за риск, което може да бъде отхвърлено.

### 3.6 Поддръжка и диагностика

Таблото за управление излага a** Поддръжка и диагностика** карта (`AgentBridgeMaintenanceCard`, в `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`), която показва оперативни MITM маршрути, които преди това не са имали UI. Неговото подзаглавие: _"Самотествайте тръбопровода за улавяне, отменете остатъчното състояние на системата и преместете вашата настройка между машини."_ Помощниците на клиента на картата живеят в `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Бутон                            | Маршрут                                | Какво прави                                                                                                                                                                                  |
| -------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Диагностицирайте**             | `GET /api/tools/agent-bridge/diagnose` | Изпълнява самодиагностиката на конвейера за улавяне и показва отчет за проверка (✓/✗ + съвет за коригиране).                                                                                 |
| **Ремонт**                       | `POST /api/tools/agent-bridge/repair`  | Отменя осиротялото MITM системно състояние (DNS spoof записи, root CA, системен прокси), оставени след срив или SIGKILL. Idempotent — съобщава „Нищо за ремонт“, когато състоянието е чисто. |
| **Премахнете CA**                | `DELETE /api/tools/agent-bridge/cert`  | Премахва доверието и премахва MITM root CA от OS trust store (явно, идемпотентно). Показва се само когато CA в момента е надежден; изисква вграден "Remove CA?" потвърждение.                |
| **Експортиране на конфигурация** | `GET /api/tools/agent-bridge/config`   | Изтегля преносимата конфигурация JSON (вижте §3.7).                                                                                                                                          |
| **Импортиране на конфигурация**  | `POST /api/tools/agent-bridge/config`  | Качва предварително експортирана конфигурация JSON (вижте §3.7).                                                                                                                             |

Всяка агентска карта също има своя собствена** Възстановяване по подразбиране** бутон (`POST /api/tools/agent-bridge/agents/{id}/reset`) — отмяна с едно щракване за всеки агент, която отменя фалшификацията само на хостовете на този агент, изчиства съпоставянията на запазените му модели и нулира състоянието му `dns_enabled`/`setup_completed`, така че IDE говори отново с реалния възходящ поток, след като бъде рестартиран напълно. Това го прави** не** докоснете споделения MITM сървър или root CA (други агенти може все още да зависят от тях) — те остават достъпни чрез сървърната карта и** Премахнете CA** действие по-горе. На Windows той също така изпълнява най-добрия начин `ipconfig /flushdns`, тъй като Windows DNS клиентът кешира записи във файлове с хостове и няма да изпусне току-що премахната измама в противен случай.

**Диагностични проверки** (`summarizeDiagnostics()` в `src/mitm/inspector/diagnostics.ts`). Маршрутът изпълнява ефективната сонда за всеки и подава булевите стойности в чистия обобщител; връща се единична присъда `healthy` плюс подсказка за неуспех:

| Проверете името    | Какво проверява                                          | Подсказка за неуспех                                                                                                                                                    |
| ------------------ | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Процесът на MITM сървъра е активен                       | „ MITM сървърът не работи. Стартирайте го от раздела AgentBridge.“                                                                                                      |
| `server-reachable` | MITM сървърът приема връзки на своя порт (TCP сонда)     | „ MITM сървърът не приема връзки на своя порт. Проверете дали портът е свободен и имате права да го обвържете.“                                                         |
| `cert-exists`      | Сертификатът MITM е генериран на диск                    | „Все още не е генериран MITM сертификат. Генерирайте такъв от раздела AgentBridge.“                                                                                     |
| `cert-trusted`     | MITM root CA е в OS trust store                          | „ MITM root CA не се доверява на OS store, така че прихващането TLS ще се провали. Доверете се на сертификата от раздела AgentBridge.“                                  |
| `dns-configured`   | Имената на целевите хостове са подправени в `/etc/hosts` | „Целевите имена на хостове не се фалшифицират в /etc/hosts, така че трафикът никога не достига до проксито. Активирайте DNS за агента(ите), който искате да заснемете.“ |

**Банер за осиротяло състояние:** когато страницата открие състояние, оставено след срив (DNS spoof / CA / системен прокси), картата показва кехлибарен банер — _"Предишна сесия остави системно състояние (DNS spoof, CA или системен прокси). Стартирайте Repair, за да го почистите."_ — и подчертава** Ремонт** бутон. `Repair` е аналогът на приложния слой на `--cleanup` флага на ProxyBridge(той делегира на `repairMitm()` в `src/mitm/manager.ts`).

> MITM root CA се поддържа инсталиран в stop/start, за да се избегнат повтарящи се подкани на sudo (същото поведение като mitmproxy/Charles), така че премахването му е изрично** Премахнете CA** действие, а не нещо, което се случва автоматично при спиране.

### 3.7 Преносима конфигурация import/export

AgentBridge може да сериализира** регулируем от оператор** състояние във версионен JSON blob, така че настройката да може да се копира на различни машини. Сериализаторът е `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), валидиран от `AgentBridgeConfigSchema`.

Експортът включва точно три части (вградените настройки по подразбиране са умишлено**NOT** експортирани, така че импортирането никога не ги дублира или ги бори):

| Поле             | Източник                                                                | Бележки                                                                      |
| ---------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `bypassPatterns` | дефинирани от потребителя модели за байпас (`agent_bridge_bypass`)      | bank/gov/okta моделите по подразбиране са изключени                          |
| `customHosts`    | Персонализирани хостове на Traffic Inspector (`inspector_custom_hosts`) | всеки: `{ host, kind: "llm"\|"app"\|"custom", label? }`                      |
| `agentMappings`  | съпоставяния на модел на агент (`agent_bridge_mappings`)                | `{ [agentId]: [{ source, target }] }` за всеки агент, който има съпоставяния |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Импортиране на поведение** (`POST /api/tools/agent-bridge/config`): модели за заобикаляне и съпоставяне за всеки агент** замени на едро** ; добавени са персонализирани хостове** идемпотентно** (`INSERT OR IGNORE`). Файл, който картографира един и същ модел повече от веднъж за един агент, се отказва с `400` и нищо не се съхранява. Отговорът съобщава колко от всеки са били приложени:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Какво е**NOT** в конфигурацията: състояние на работа на сървъра, пътища на сертификати, състояние на DNS за всеки агент, път CA нагоре и настройки TPROXY — това са състояние host/runtime, а не преносими предпочитания.

---

## §4 Справка за всеки агент

| #   | агент              | Статус             | Домакините засечеха                                                | Картографирането на модела се отнася за                                     | Тип удостоверяване |
| --- | ------------------ | ------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | ------------------ |
| 1   | **Antigravity**    | Поддържа се ✅     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Firebase OAuth     |
| 2   | **Kiro (AWS)**     | Ограничен (1)      | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4          |
| 3   | **GitHub Copilot** | Поддържа се ✅     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth       |
| 4   | **OpenAI Codex**   | Поддържа се ✅ (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | OpenAI ключ        |
| 5   | **Cursor IDE**     | Само заснемане (3) | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth       |
| 6   | **Zed Industries** | Само заснемане (4) | `api.zed.dev`                                                      | —                                                                           | Zed OAuth          |
| 7   | **Claude Code**    | Поддържа се ✅ (1) | `api.anthropic.com` (включване)                                    | `/v1/messages`                                                              | Anthropic ключ     |
| 8   | **Отворен код**    | Поддържа се ✅     | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` под `/zen/v1` и `/zen/go/v1` | API ключ           |
| 9   | **Трей**           | 🔍 Разследване     | TBD — виж §8                                                       | —                                                                           | TBD                |
| 10  | **GHE Copilot**    | Поддържа се ✅ (5) | хостовете на вашата GHE Copilot връзка                             | същите пътища като GitHub Copilot                                           | GitHub OAuth       |

Колоната за картографиране беше проверена чрез изпращане на всеки път през проксито с фалшиви сървъри, а не със собствените приложения на агентите.

1. Kiro и Claude Code споделят `api.anthropic.com`. Заявка, чийто `User-Agent` започва с `claude-cli/` или `claude-code/` принадлежи на Claude Code; всяка друга заявка към този хост принадлежи на Kiro. Докато Claude Code картата няма съпоставяне с цел, Claude Code използва съпоставянията на Kiro картата, така че спирането им за Claude Code изисква изчистване на двете карти. [документацията на защитната стена](https://kiro.dev/docs/privacy-and-security/firewalls/) на Kiro не изброява `api.anthropic.com`; изброява `runtime.<region>.kiro.dev` и `q.<region>.amazonaws.com`, които AgentBridge не прихваща.
2. само HTTP заявки. Codex първо опитва WebSocket ; проксито го отказва с `426` и Codex след това използва HTTP за сесията (прочетете в източника на Codex 0.180.0). Zstd тяло, което се разширява над 16 MiB не се картографира.
3. Cursor IDE говори с `api2.cursor.sh` през Connect/gRPC protobuf, който проксито не чете.
4. собственият Zed доставчик на OmniRoute извиква `cloud.zed.dev`, който AgentBridge не прихваща.
5. **Стартирайте DNS** не добавя тези хостове към `/etc/hosts`, защото агентът няма фиксиран хост. Добавете записите сами.

### Стъпки на съветника за настройка (на агент)

Всяка карта на агент има съветник за настройка в 3 стъпки:

1. **Проверете предпоставките** — сървърът работи? Доверен ли е сертификатът? IDE инсталиран (автоматично разпознат)?
2. **Активирайте DNS** — Добавя `/etc/hosts` записи (изисква sudo). Показва кои точно редове ще бъдат добавени.
3. **Картографски модели** — Допълнителна таблица за картографиране на модела. Приемат се заместващи знаци.

### Откриване на агент

За агенти 1–8 AgentBridge се опитва да открие автоматично инсталацията IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Откриването използва специфични за ОС пътища и двоични проверки (напр. `code --list-extensions | grep github.copilot` за Copilot, `~/.config/antigravity/` за Antigravity).

---

## §5 Сигурност

### Прилагат се твърди правила

| правило                           | Приложение                                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Всички грешки на манипулатора се дезинфекцират преди отговор или влизане в буфера                       |
| **#13** Shell env-предаване       | `/etc/hosts` редакциите използват `env` опция — без низова интерполация на пътища                       |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` е LOCAL_ONLY + SPAWN_CAPABLE — обратна връзка, наложена преди удостоверяване |

### Списък за байпас за чувствителни хостове

Списъкът за заобикаляне гарантира, че финансовите институции, доставчиците на OAuth/SSO и други чувствителни хостове са** никога не е дешифриран** . Техният TLS трафик преминава като прозрачен TCP тунел — OmniRoute никога не вижда обикновения текст.

Моделите за байпас по подразбиране включват:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (системни услуги на Apple)

Добавените от потребителя шаблони за байпас се съхраняват в `agent_bridge_bypass` таблица и имат предимство пред всичко.

### Тайно маскиране

`maskSecrets()` от `src/mitm/maskSecrets.ts` се прилага:

- На всяко тяло на заявка преди `TrafficBuffer.push()`
- На всеки хедър преди регистриране или излъчване

Модели: `sk-`/`ak-`/`pk-` префиксни токени, `Bearer` токени и общи токени ≥ 40 знака.

### CA сертификат нагоре по веригата

Когато `AGENTBRIDGE_UPSTREAM_CA_CERT` е настроен, файлът се чете при стартиране. Ако пътят съществува, но файлът е нечетим, AgentBridge регистрира ясна грешка и отказва да стартира (предотвратява тихите грешки TLS в корпоративни среди).

### Известни ограничения

- **Порт 443 изисква привилегия** : На Linux, AgentBridge се нуждае от `setcap 'cap_net_bind_service=+ep'` на двоичния възел или стартира чрез `authbind`. Съветникът за настройка показва инструкции, специфични за операционната система.
- **изисква се рестартиране IDE** : След пренасочване DNS, IDE трябва да се рестартира, за да влезе в сила новата резолюция на хоста.
- **Твърдо кодирани OAuth токени** : Някои агенти (Kiro, Antigravity) съхраняват OAuth токени за опресняване локално. Те са прозрачни за AgentBridge — той вижда токена на носителя във всяка заявка, който се маскира преди влизане.
- **Electron интерфейсите се нуждаят от `NODE_EXTRA_CA_CERTS`** : IDEs, чийто интерфейс работи на пакетно Node/Electron време за изпълнение, игнорира OS/NSS trust store и трябва да бъде стартиран от обвивка с набор `NODE_EXTRA_CA_CERTS` (вижте §3.2). Симптом при липса: IDE бекендът удостоверява (MITM показва `200` s), но UI остава излязъл.
- **Antigravity 2.25.0 на macOS: езиковият сървър не приема моста CA** : в доклад за Antigravity 2.25.0 (#18016), Go `language_server` се проваля с `x509: certificate signed by unknown authority` докато `security verify-cert` и `curl` приемат мостовия сертификат на една и съща машина. Двоичният файл носи вграден Google root списък и няма флаг за персонализирани корени. Неговите низове наименуват `ca_cert_path` поле, но не е намерено нищо, което да го задава. Не е известен поддържан начин тази компилация да приеме моста CA, така че AgentBridge не може да го прихване. Други версии Antigravity и други платформи не са проверени.
- **Съпоставянето не може да е насочено към доставчик, който OmniRoute достига на собствения хост на агента** : например Codex картографиран към `codex/` модел (`chatgpt.com`), когато OmniRoute работи на машината, чийто DNS е пренасочен. собствената заявка на OmniRoute след това се връща към проксито. Не успява на сертификата. Ако OmniRoute е стартиран с `NODE_EXTRA_CA_CERTS` сочещ към моста CA, заявката преминава или се повтаря безкрайно, когато моделът, който OmniRoute иска, също е картографиран. Карта към доставчик на друг хост.
- **Множеството инсталации на една и съща IDE са независими** : системна инсталация (напр. `/usr/share/antigravity/antigravity`) и локална потребителска „Пълна“ инсталация (напр. `~/AntigravityIDE_Full/antigravity-ide`) са отделни процеси със собствени времена на изпълнение — всеки от които трябва да се стартира отново с инжектиран CA. Идентифицирайте кой работи по неговия двоичен път, преди да стартирате отново.
- **Самоличността се задава от системната подкана на агента, а не от маршрутизирания модел** : когато пренасочите модела на агент към различен доставчик, отговорът все още претендира за самоличността на агента (напр. Antigravity отговаря „Захранвам се от Gemini“), защото IDE инжектира това в системния ред. Потвърдете истинския бекенд в `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), а не като попитате модела кой е той.

---

## §6 Отстраняване на неизправности

### Порт 443 конфликт

Ако друг процес вече слуша на порт 443 (уеб сървър, VPN и т.н.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Или преместете другата услуга на друг порт. Самата AgentBridge не може да се движи: DNS пренасочването изпраща хостовете на агента към `127.0.0.1`, но запазва целевия порт, така че проксито трябва да слуша на 443. OmniRoute винаги го стартира там и `MITM_LOCAL_PORT` не променя това.

### Сертификатът не е надежден

Ако IDE показва TLS грешки след стартиране AgentBridge:

1. Проверете дали сертификатът е инсталиран: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) или `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Някои приложения поддържат собствен хранилище за доверие (Firefox, Chrome на Linux). Стартирайте "Trust Cert" отново и проверете NSS/Firefox-specific cert store.
3. Рестартирайте IDE, след като се доверите — по време на полет, TLS сесиите използват старото състояние на доверие.

### IDE излезе/"грешка при свързване" въпреки доверен CA

Симптом: след пренасочване на DNS и доверие на CA, се отваря базиран на Electron IDE (напр. Antigravity)** излязъл** или показва authentication/connection грешка, но регистрационният файл MITM показва извикванията за стартиране (`loadCodeAssist`, `fetchAvailableModels`, …), връщащи `200`.

Причина: IDE** пакетът Node/Electron runtime игнорира OS trust store** . Родният бекенд (сървър на език Go) се доверява на OS CA и удостоверява, но интерфейсът на Electron не — така че UI смята, че е офлайн.

Ако регистърът на езиковия сървър (`~/Library/Logs/Antigravity/language_server.log` на macOS) показва `x509: certificate signed by unknown authority`, самият бекенд отхвърля CA и корекцията по-долу не се прилага. Вижте Известни ограничения в §5.

Коригиране (и двете стъпки): експортиране `NODE_EXTRA_CA_CERTS=<ca.crt>`** и рестартирайте IDE от тази обвивка** , а не от иконата на работния плот. Пълно излизане от IDE първо — Electron's singleton lock означава, че второто стартиране просто фокусира съществуващия процес и новата среда се игнорира. Вижте §3.2. Това отразява отворен отчет нагоре по веригата, където самостоятелен агент работи чрез MITM, но вариантът IDE се проваля при същата настройка.

### DNS не се разпространява

Проверете дали `/etc/hosts` е актуализиран:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Изчистване на DNS кеша:

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE не е открит

Автоматичното откриване използва общи инсталационни пътища. Ако откриването е неуспешно, но IDE е инсталиран:

- Проверете дали IDE двоичният файл е на нестандартно място
- Съветникът за настройка все още работи — dection error просто означава, че значката няма да показва пътя за инсталиране

### Грешки на манипулатора (неуспешно извличане нагоре)

Ако AgentBridge прихване, но всички заявки са неуспешни:

1. Проверете дали поне един доставчик е свързан към `/dashboard/providers`
2. Проверете регистрационните файлове на OmniRoute сървъра: `APP_LOG_LEVEL=debug` в `.env`
3. Проверете `OMNIROUTE_BASE_URL` точките към правилната крайна точка на рутера (по подразбиране: `http://127.0.0.1:20128`)

---

## §7 API справка

Всички маршрути са `LOCAL_ONLY` (само за обратна връзка, наложени преди удостоверяване) и `SPAWN_CAPABLE`. Вижте `src/server/authz/routeGuard.ts`.

Основен път: `/api/tools/agent-bridge/`

| Метод               | Пътека                                         | Описание                                                                                                                            |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Глобално състояние на сървъра + за всеки агент detection/status                                                                     |
| GET                 | `/api/tools/agent-bridge/agents`               | Списък на регистрирани агенти (id, име, хостове, жизнеспособност, състояние)                                                        |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Състояние на един агент (целева конфигурация + откриване + съхранено състояние)                                                     |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Актуализирайте `setup_completed` за агент                                                                                           |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Изпълнете сонда за откриване за агент (`installed`, `version?`, `path?`)                                                            |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS за агент (`{enabled: boolean}`)                                                                                  |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Съпоставяне на модели за агент                                                                                                      |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Замяна на съпоставянията на модела                                                                                                  |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Възстановяване на подразбиране: разменете DNS на този агент, изчистете съпоставянията му, нулирайте състоянието му (вижте §3.6)     |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart сървър (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                   |
| GET                 | `/api/tools/agent-bridge/cert`                 | Състояние на сертификата (`exists`, `trusted`, `path`)                                                                              |
| POST                | `/api/tools/agent-bridge/cert`                 | Доверете се (инсталирайте) на MITM root CA                                                                                          |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Отменете доверието (премахнете) корена MITM CA — идемпотент (вижте §3.6)                                                            |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Повторно генериране на активния сертификат без промяна на модела на сертификата (наследен лист или ротация на root-CA — вижте §3.1) |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Предавайте поточно активния PEM сертификат за изтегляне (`ca.crt` под root-CA модел, `server.crt` при инсталация на наследен лист)  |
| GET                 | `/api/tools/agent-bridge/bypass`               | Избройте шаблони за заобикаляне (`default` + `user`)                                                                                |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Замяна на дефинирани от потребителя байпас модели на едро; сървърът ги чете, когато стартира                                        |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Премахнете един дефиниран от потребителя шаблон за байпас                                                                           |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Самотест на улавяне на тръбопровод (вижте §3.6)                                                                                     |
| POST                | `/api/tools/agent-bridge/repair`               | Отмяна на осиротялото състояние MITM система (вижте §3.6)                                                                           |
| GET                 | `/api/tools/agent-bridge/config`               | Експортиране на преносима конфигурация JSON (вижте §3.7)                                                                            |
| POST                | `/api/tools/agent-bridge/config`               | Импортирайте преносима конфигурация JSON (вижте §3.7)                                                                               |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Конфигурирайте CA пътя нагоре по веригата                                                                                           |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Валидирайте + продължаване на пътя CA нагоре по веригата                                                                            |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Само валидиране (сухо изпълнение) CA път — нагоре не съществува                                                                     |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY режим на заснемане с прозрачно декриптиране — вижте `docs/security/MITM-TPROXY-DECRYPT.md` (git; не е компилиран в `/docs`)  |

Пълни OpenAPI схеми: `docs/openapi.yaml` → етикет `AgentBridge`.

---

## §8 Пътна карта

### Разследване на Трае

Trae е сравнително нов помощник за кодиране AI. Преди внедряване на манипулатор:

1. Идентифицирайте binary/extension в VS Code / JetBrains marketplaces или като самостоятелно приложение
2. Уловете трафик с mitmproxy, за да откриете API хостове и форми на крайни точки
3. Определете механизъм за удостоверяване
4. Оценете go/no-go въз основа на откриваемостта TOS и API

Докато разследването приключи, картата Trae в таблото за управление показва значка „Разследване“ с връзка „Докладване за жизнеспособност“. Манипулаторът на `src/mitm/handlers/trae.ts` хвърля структурирана `Not yet implemented` грешка.

### Неизпълнени агенти (MITM изисква — без персонализирана базова поддръжка URL )

Следните инструменти не поддържат персонализирана база URLs в текущите си версии, което прави MITM единственият път за прихващане. Предстои оценка на жизнеспособността:

- **Windsurf** (Codeium/Cognition)
- **усилвател** (Sourcegraph)
- **Amazon Q / Kiro CLI** (AWS Bedrock — отделно от Kiro IDE)
- **Cowork** (настолен компютър Anthropic )

Забележка: GitHub Copilot CLI ≥ v1.0.19 поддържа `COPILOT_PROVIDER_BASE_URL` — използвайте директна конфигурация вместо MITM за този инструмент.
