# AgentBridge (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge — це проксі MITM (Людина посередині) OmniRoute. Він перехоплює трафік HTTPS від агентів IDE AI, записує його в Traffic Inspector і надсилає запити, які мають відображення моделі, через систему маршрутизації OmniRoute. Відображення моделі працює для Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code та відкритого коду. Для Kiro AgentBridge перехоплює лише `api.anthropic.com`, а не хости, які публікує Kiro. Cursor і Zed призначені лише для захоплення, і Trae все ще перебуває під слідством. У §4 міститься інформація про кожного агента.

**Розташування приладової панелі:** `/dashboard/tools/agent-bridge`** Група бічної панелі:** Інструменти (після хмарних агентів)** Дивіться також:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — відстежує весь перехоплений трафік у режимі реального часу; `docs/security/MITM-TPROXY-DECRYPT.md` (git; не скомпільовано в `/docs`) — Linux TPROXY прозорий режим захоплення з дешифруванням, керований маршрутом `/api/tools/agent-bridge/tproxy`.

---

## §1 Огляд

### Що таке AgentBridge?

Коли агент IDE (наприклад, GitHub Copilot, Cursor, Claude Code) здійснює виклик API, він підключається безпосередньо до постачальника AI вище за течією (OpenAI, Anthropic тощо). AgentBridge прозоро перехоплює це з’єднання на рівні TLS — не вимагаючи жодної зміни конфігурації агента. Запит, модель якого має збережене відображення, надсилається до OmniRoute; будь-який інший запит продовжує надсилатися до початкового постачальника без змін.

Це означає, що ви можете:

- **Перенаправити агента до іншого постачальника** (для агентів, які підтримують відображення, див. §4): Copilot запитує модель OpenAI ? Надішліть його до Anthropic Claude, Gemini або будь-якого з 590 постачальників OmniRoute.
- **Застосуйте відображення моделей** : `gemini-3-flash` → `claude-sonnet-4.7`, без зміни агента.
- **Спостерігайте за всім агентським трафіком** : кожен перехоплений запит публікується [інспектору дорожнього руху](./TRAFFIC_INSPECTOR.md).
- **Застосуйте стійкість OmniRoute** : комбінована маршрутизація, автоматичні вимикачі, резервні варіанти та відстеження витрат також працюють для відображених запитів.

### Позиціонування проти ринку

| Особливість             | 9роутер | анти-апі | llm-перехоплювач | **OmniRoute AgentBridge** |
| ----------------------- | :-----: | :------: | :--------------: | :-----------------------: |
| Antigravity             |    ✓    |    ✓     |        —         |             ✓             |
| GitHub Copilot          |    ✓    |    ✓     |        —         |             ✓             |
| Kiro (AWS)              |    ✓    |    ✓     |        —         |    Обмежений (див. §4)    |
| OpenAI Codex            |    —    |    ✓     |        —         |             ✓             |
| Cursor IDE              |    ✓    |    ✓     |        —         |      Лише захоплення      |
| Zed Industries          |    —    |    ✓     |        —         |      Лише захоплення      |
| Claude Code             |    —    |    —     |        ✓         |             ✓             |
| Відкрити код            |    —    |    —     |        ✓         |             ✓             |
| Тре                     |    —    |    —     |        —         |     🔍 Розслідування      |
| Приладова панель UI     |    ✓    |    ✗     |        ✗         |             ✓             |
| Інспектор руху          |    ✗    |    ✗     |        ✓         |             ✓             |
| маршрутизація OmniRoute |    ✗    |    ✗     |        ✗         |             ✓             |
| Відображення моделі UI  |    ✗    |    ✗     |        ✗         |             ✓             |
| Обхідний список         |    ✗    |    ✗     |        ✓         |             ✓             |
| Вихідний сертифікат CA  |    ✗    |    ✗     |        ✓         |             ✓             |

---

## §2 Архітектура

### 2.1 Огляд компонентів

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

### 2.2 сервер MITM (`src/mitm/server.cjs`)

Основний сервер MITM працює як дочірній процес Node.js CJS (щоб уникнути переписування існуючої кодової бази CJS ). Це:

- Прослуховує порт 443 (потрібні привілеї або `authbind`/`setcap`)
- Отримує тунелі CONNECT від OS (через перенаправлення `/etc/hosts` DNS )
- Генерує сертифікати TLS для SNI, підписані AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Вирішує цільовий агент за допомогою заголовка Host через реєстр `targets/index.ts`
- Надсилає на рівень обробки TypeScript через HTTP до `http://127.0.0.1:20128`

`TARGET_HOSTS` завантажується з `DATA_DIR/mitm/targets.json` (написано `targets/index.ts` під час завантаження), дозволяючи динамічні оновлення без перезапуску сервера CJS.

> **Модель Root-CA (#6684).** Опис per-SNI-cert-signed-a-CA вище — це постійна модель кореневого CA, додана в #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, повторне використання криптографії CA/leaf уже перевіреної для TPROXY у `src/mitm/tproxy/dynamicCert.ts`) — вона замінює старіший єдиний статичний самопідписаний лист (`src/mitm/cert/generate.ts`, все ще доступний лише для антигравітаційних хостів), що голий `server.crt`/`server.key` пара на диску вказує.** Міграційна поведінка** : нове встановлення (без попереднього `server.crt`) автоматично отримує модель root-CA; інсталяція, яка вже довіряла старому статичному аркушу, продовжує використовувати його, доки оператор не встановить `MITM_ROOT_CA_ENABLED=true` і не перезапустить міст (`src/mitm/cert/migration.ts` це чиста функція прийняття рішень — довірений MITM CA, який може підписувати аркуш для** будь-який** хост значно потужніший, ніж старий фіксований лист SAN, тому комутатор ніколи не мовчить під час уже довіреної інсталяції). Сертифікат CA встановлює в той самий слот довірчого сховища `omniroute-mitm.crt` який використовував старий лист (`cert/install.ts::installCaCert`). — не потребує очищення подвійної довіри.

### 2.3 База обробника (`src/mitm/handlers/base.ts`)

Усі обробники агентів розширюють `MitmHandlerBase`:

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

Кожен обробник викликає `hookBufferStart()` перед проксі-сервером і `hookBufferUpdate()` після завершення. Ці надсилають записи `InterceptedRequest` до `globalTrafficBuffer` (див. [Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Реєстр цілей (`src/mitm/targets/`)

Кожен агент має декларативний цільовий файл:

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

Реєстр (`targets/index.ts`) експортує `ALL_TARGETS` і випускає `DATA_DIR/mitm/targets.json` під час завантаження.

### 2.5 Перехідний і обхідний список (`src/mitm/passthrough.ts`)

**Обхідний список** (позначається спочатку, з перевагою над цільовим збігом):

- Шаблони за замовчуванням: банківські хости, постачальники `.gov.`, OAuth/SSO (Okta, Auth0) тощо.
- Шаблони користувачів: зберігаються в таблиці DB `agent_bridge_bypass`
- Обхідні хости отримують прозорий TCP тунель — TLS** ніколи не розшифровувався**

**Перехід за замовчуванням** (цільовий збіг відсутній і не в обхід):

- Також отримує тунель TCP З’єднання — ніколи не розриваються
- Перешкоджає AgentBridge порушувати загальний системний трафік HTTPS

Пріоритет маршрутизації:

```
bypass list → target match → passthrough
```

### 2.6 Вихідний сертифікат CA (`src/mitm/upstreamTrust.ts`)

Для корпоративних мереж із спеціальним CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Якщо встановлено, налаштовує глобальний диспетчер `undici` з додатковим сертифікатом CA, що дозволяє AgentBridge зв’язуватися з постачальниками вихідних даних через корпоративні проксі-сервери завершення TLS.

### 2.7 Секретне маскування (`src/mitm/maskSecrets.ts`)

Незалежний сканер чистих приміщень застосовується до тіл запитів і заголовків облікових даних** раніше** вони потрапляють у буфер Traffic Inspector або будь-який журнал. Він виконує один лінійний прохід:

- токени з префіксом `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- облікові дані RFC 6750 `Authorization: Bearer <token>` з пріоритетом цілого маркера
- Загальні довгі непрозорі токени (≥ 40 символів), включаючи пунктирні та розбиті форми

`sanitizeHeaders()` збережені імена в нижній регістр, детерміновано об’єднує значення масиву, видаляє спільний список заборони hop-by-hop/framing (включаючи автентифікацію проксі), повністю редагує `cookie` і `set-cookie` і делегує значення облікових даних сканеру.

---

## §3 Налаштування

### 3.1 Start/stop сервер MITM

Використовуйте серверну картку AgentBridge на `/dashboard/tools/agent-bridge`:

| Дія                  | опис                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Запустіть сервер     | Створює `src/mitm/server.cjs` на порту 443. У моделі root-CA він створює `ca.crt` під час першого запуску та довіряє активному сертифікату, коли доступний пароль sudo                                                                                                                                                                                                                     |
| Зупинити сервер      | Витончено вимикає дочірній процес                                                                                                                                                                                                                                                                                                                                                          |
| Перезапустіть сервер | Зупинити запуск + (підбирає цільові зміни та відновлений сертифікат)                                                                                                                                                                                                                                                                                                                       |
| Сертифікат довіри    | Встановлює активний сертифікат у довірче сховище OS : `DATA_DIR/mitm/ca.crt` у моделі root-CA, `DATA_DIR/mitm/server.crt` у старій установці                                                                                                                                                                                                                                               |
| Завантажити Cert     | Завантажує активний сертифікат для інсталяції вручну (`omniroute-mitm-ca.crt` = `ca.crt` або `omniroute-mitm.crt` = `server.crt` під час інсталяції застарілої версії)                                                                                                                                                                                                                     |
| Відновити сертифікат | Ніколи не змінює модель сертифіката. Встановлення застарілого листа: карбує новий `server.crt`/`server.key` (перезапустіть сервер, щоб його обслуговувати). Модель Root-CA: обертає `ca.crt`/`ca.key`, відмовлено під час роботи сервера; надійний старий CA спочатку є ненадійним (потрібен пароль sudo), або ротація переривається. Після цього клієнти повинні знову довіряти новому CA |

### 3.2 Довіряти сертифікату

OS має довіряти сертифікату AgentBridge CA, перш ніж IDEs прийме з’єднання MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (брелок):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Або скористайтеся кнопкою «Trust Cert» на інформаційній панелі (запускає відповідну команду для вашого OS, із запитом sudo, якщо потрібно).

#### IDEs на основі електронів ігнорує надійне сховище OS (`NODE_EXTRA_CA_CERTS`)

Особливо деякі IDEs —**Antigravity IDE** та інші програми Electron / VS, отримані з коду, — об’єднують власне середовище виконання Node.js яке** не звертається до довірчого магазину OS** для вихідного `fetch` /HTTPS. Довіри до CA на рівні OS/NSS достатньо для рідного IDE** бекенд** (наприклад, мовний сервер Go, який використовує пакет OS CA. Повідомлялося, що сервер Antigravity 2.25.0 на macOS відхиляє довірений ОС CA, див. Відомі обмеження в §5), але** інтерфейс Electron** все одно не вийде TLS —, це з’являється, оскільки програма _вийшла з системи_ або показує _"помилку підключення"_, навіть якщо журнал MITM показує виклики початкового завантаження серверної частини, які повертають `200`. Потрібні два кроки, і обидва важливі:

1. Явно вкажіть середовище виконання на CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Запустіть IDE з цієї оболонки.** Запуск із значка на робочому столі / Dock / меню «Пуск» робить** ні** успадковує експорт оболонки, а `~/.config/environment.d/*.conf` застосовується лише після нового графічного входу. Повністю вийти IDE спочатку — Electron's singleton lock означає, що другий запуск лише фокусує існуючий процес, а нове середовище ігнорується.

Наведений вище крок довіри до ОС + NSS залишається необхідним (мережевий стек Chromium, який використовується деякими потоками автентифікації, зчитує сховище NSS для кожного користувача та має власні статичні контакти для `*.googleapis.com`, які замінює локально довірений CA ). `NODE_EXTRA_CA_CERTS` покриває шлях Node `fetch` поверх нього.

### 3.3 маршрутизація DNS

Для кожного агента, якого ви хочете перехопити, його(і) хост(и) API повинен(и) мати дозвіл на `127.0.0.1`. AgentBridge автоматично керує записами `/etc/hosts`, коли ви перемикаєте DNS для агента в майстрі налаштування.

Приклади записів `/etc/hosts` для GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Відображення моделі

Використовуйте таблицю зіставлення моделі в кожній картці агента, щоб визначити вихідні цільові зіставлення → :

| Вихідна модель (власний агент) | Цільова модель (OmniRoute) |
| ------------------------------ | -------------------------- |
| `gpt-4o`                       | `claude-sonnet-4.7`        |
| `*` (знак підстановки)         | `claude-haiku-4.7`         |

Wildcard `*` відображає будь-яку нерозпізнану модель на вказану ціль. Зберігається в таблиці `agent_bridge_mappings`.

Проксі-сервер застосовує відображення лише до шляхів, перелічених у `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), у порівнянні як цілі шляхи. Antigravity є винятком: будь-який шлях, який містить `:generateContent` або `:streamGenerateContent` відповідає. Будь-який інший запит надходить до постачальника агента без змін. Агенти позначені** Лише захоплення** у §4 не мають такого шляху: їхні запити з’являються в Traffic Inspector, але відображення на них не впливає.

Для Antigravity зіставлення, збережене тут, має пріоритет над тим, яке зберігає кодова сторінка CLI або модель синхронізації для тієї самої моделі, а збережене тут `*` над будь-яким їхнім. Обґрунтування, встановлене на сторінці коду CLI продовжує застосовуватися, доки зіставлення картки Antigravity не буде збережено знову.

> **Підказка — виявити реальну модель агента IDs.** IDE може надсилати назви моделей, які відрізняються від міток UI і змінюються між основними версіями. Наприклад**Antigravity 2** надсилає `gemini-3.1-pro-low`, `gemini-pro-agent` і `gemini-3.1-flash-lite` по дроту — а не `gemini-2.5-pro` показаний у старих документах. Надішліть один чат без відповідного зіставлення: MITM реєструє точний вхідний `model:` і передає запит. Зіставте це літеральне значення, тоді наступний запит перехоплюється та направляється до вашої цілі.

### 3.5 Повідомлення про ризик

AgentBridge перехоплює облікові дані (токени OAuth, ключі API ), які IDE використовує для автентифікації з провайдерами вищестоящого зв’язку. Це** замаскований перед входом** (див. §2.7), але вони видимі для рівня MITM OmniRoute. Перша активація кожного агента показує модальне сповіщення про ризик, яке можна відхилити.

### 3.6 Технічне обслуговування та діагностика

Панель приладів показує a** Технічне обслуговування та діагностика** картка (`AgentBridgeMaintenanceCard`, у `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) , яка відображає робочі маршрути MITM, які раніше не мали UI. Його підзаголовок: _"Самостійно перевірте конвеєр захоплення, скасуйте залишковий стан системи та перемістіть свої налаштування між машинами."_ Помічники карткового клієнта живуть у `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Кнопка                        | Маршрут                                | Що воно робить                                                                                                                                                                                         |
| ----------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Діагностувати**             | `GET /api/tools/agent-bridge/diagnose` | Запускає самоперевірку конвеєра захоплення та показує звіт про перевірку ( підказка щодо виправлення ✓/✗ + ).                                                                                          |
| **Ремонт**                    | `POST /api/tools/agent-bridge/repair`  | Скасовує загублений стан системи MITM (підроблені записи DNS, кореневий CA, системний проксі), залишений через збій або SIGKILL. Ідемпотентний — повідомляє «Нема чого ремонтувати», коли стан чистий. |
| **Видаліть CA**               | `DELETE /api/tools/agent-bridge/cert`  | Змінює довіру та видаляє кореневий MITM CA зі сховища довіри OS (явний, ідемпотентний). Відображається лише тоді, коли CA наразі є надійним; вимагає вбудованого "Видалити CA?" підтвердження.         |
| **Експортувати конфігурацію** | `GET /api/tools/agent-bridge/config`   | Завантажує портативну конфігурацію JSON (див. §3.7).                                                                                                                                                   |
| **Імпорт конфігурації**       | `POST /api/tools/agent-bridge/config`  | Завантажує попередньо експортовану конфігурацію JSON (див. §3.7).                                                                                                                                      |

У кожного агента теж є своя картка** Відновити за замовчуванням** кнопка (`POST /api/tools/agent-bridge/agents/{id}/reset`) — скасування для кожного агента одним клацанням, яке відмінює підробку лише хостів цього агента, очищає його збережені відображення моделі та скидає його стан `dns_enabled`/`setup_completed`, тому IDE знову спілкується з реальним вихідним потоком після повного перезапуску. Це робить** ні** торкніться спільного сервера MITM або кореневого CA (інші агенти все ще можуть залежати від них) —, які залишаються доступними через картку сервера та** Видаліть CA** дія вище. На Windows також виконується `ipconfig /flushdns`, оскільки клієнт Windows DNS кешує записи файлів хостів і в іншому випадку не скине щойно видалену підробку.

**Діагностичні перевірки** (`summarizeDiagnostics()` в `src/mitm/inspector/diagnostics.ts`). Маршрут запускає ефективне тестування для кожного і передає логічні значення в чистий підсумовувач; повертається єдиний вердикт `healthy` плюс підказка про помилку:

| Перевірити назву   | Що він перевіряє                                            | Підказка про невдачу                                                                                                                            |
| ------------------ | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Процес сервера MITM активний                                | «Сервер MITM не працює. Запустіть його з вкладки AgentBridge ».                                                                                 |
| `server-reachable` | Сервер MITM приймає підключення через свій порт (зонд TCP ) | «Сервер MITM не приймає з’єднання на своєму порту. Переконайтеся, що порт вільний і ви маєте права прив’язувати його».                          |
| `cert-exists`      | Сертифікат MITM створено на диску                           | «Ще не створено жодного сертифіката MITM. Згенеруйте його на вкладці AgentBridge ».                                                             |
| `cert-trusted`     | Корінь MITM CA знаходиться в довіреному сховищі OS          | «Кореневий CA MITM не є надійним для сховища OS, тому перехоплення TLS не вдасться. Довіряйте сертифікату з вкладки AgentBridge ».              |
| `dns-configured`   | Імена цільових хостів підроблені в `/etc/hosts`             | «Цільові імена хостів не підроблюються в /etc/hosts, тому трафік ніколи не досягає проксі. Увімкніть DNS для агентів, яких ви хочете захопити». |

**Прапор осиротілої держави:** коли сторінка виявляє стан, який залишився внаслідок збою (DNS spoof / CA / system proxy), картка показує жовтий банер — _"Попередній сеанс залишив стан системи (DNS spoof, CA або системний проксі). Запустіть Repair, щоб очистити це."_ — і висвітлює** Ремонт** кнопку. `Repair` є прикладним аналогом прапора `--cleanup` ProxyBridge(він делегує `repairMitm()` у `src/mitm/manager.ts`).

> Корінь MITM CA зберігається встановленим у stop/start, щоб уникнути повторних підказок sudo (така ж поведінка, що mitmproxy/Charles), тому його видалення є явним** Видаліть CA** дію, а не щось, що відбувається автоматично після зупинки.

### 3.7 Портативна конфігурація import/export

AgentBridge може серіалізувати** настроюється оператором** у версійний blob JSON, щоб налаштування можна було тиражувати на різних машинах. Серіалізатор — `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), перевірений `AgentBridgeConfigSchema`.

Експорт містить рівно три частини (вбудовані параметри за замовчуванням навмисно**NOT** експортовано, тому імпорт ніколи не дублює та не бореться з ними):

| Поле             | Джерело                                                         | Примітки                                                                        |
| ---------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `bypassPatterns` | шаблони обходу, визначені користувачем (`agent_bridge_bypass`)  | типові шаблони bank/gov/okta виключено                                          |
| `customHosts`    | Спеціальні хости Traffic Inspector (`inspector_custom_hosts`)   | кожен: `{ host, kind: "llm"\|"app"\|"custom", label? }`                         |
| `agentMappings`  | зіставлення моделі для кожного агента (`agent_bridge_mappings`) | `{ [agentId]: [{ source, target }] }` для кожного агента, який має відображення |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Імпорт поведінки** (`POST /api/tools/agent-bridge/config`): шаблони обходу та відображення для кожного агента** замінити оптом** ; додано спеціальні хости** ідемпотентно** (`INSERT OR IGNORE`). Файл, який відображає ту саму модель більше одного разу для одного агента, відхиляється за допомогою `400`, і нічого не зберігається. У відповіді повідомляється, скільки кожного було застосовано:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Що є**NOT** у конфігурації: запущений стан сервера, шляхи сертифікатів, стан DNS для кожного агента, вихідний шлях CA і налаштування TPROXY — це стан host/runtime, а не параметри переносу.

---

## §4 Посилання на кожного агента

| #   | Агент              | Статус               | Господарі перехопили                                               | Відображення моделі застосовується до                                       | Тип авторизації |
| --- | ------------------ | -------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | --------------- |
| 1   | **Antigravity**    | ✅ підтримується     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Firebase OAuth  |
| 2   | **Kiro (AWS)**     | Обмежений (1)        | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4       |
| 3   | **GitHub Copilot** | ✅ підтримується     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth    |
| 4   | **OpenAI Codex**   | Підтримується ✅ (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | ключ OpenAI     |
| 5   | **Cursor IDE**     | Лише захоплення (3)  | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth    |
| 6   | **Zed Industries** | Лише захоплення (4)  | `api.zed.dev`                                                      | —                                                                           | Zed OAuth       |
| 7   | **Claude Code**    | Підтримується ✅ (1) | `api.anthropic.com` (згода)                                        | `/v1/messages`                                                              | ключ Anthropic  |
| 8   | **Відкрити код**   | ✅ підтримується     | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` під `/zen/v1` і `/zen/go/v1` | ключ API        |
| 9   | **Тре**            | 🔍 Розслідування     | TBD — див. §8                                                      | —                                                                           | TBD             |
| 10  | **GHE Copilot**    | Підтримується ✅ (5) | хости вашого підключення GHE Copilot                               | ті самі шляхи, що й GitHub Copilot                                          | GitHub OAuth    |

Стовпець зіставлення було перевірено шляхом надсилання кожного шляху через проксі-сервер із підробленими серверами, а не з власними програмами агентів.

1. Kiro та Claude Code мають спільний доступ до `api.anthropic.com`. Запит, чий `User-Agent` починається з `claude-cli/` або `claude-code/` належить до Claude Code; будь-який інший запит до цього хоста належить Kiro. Хоча карта Claude Code не має зіставлення з ціллю, Claude Code використовує зіставлення карти Kiro, тому їх зупинка для Claude Code вимагає очищення обох карт. у власній [документації брандмауера](https://kiro.dev/docs/privacy-and-security/firewalls/) Kiro немає списку `api.anthropic.com`; він містить список `runtime.<region>.kiro.dev` та `q.<region>.amazonaws.com`, які AgentBridge не перехоплює.
2. лише запити HTTP. Codex спочатку пробує WebSocket ; проксі-сервер відхиляє його за допомогою `426`, а Codex потім використовує HTTP для сеансу (читайте в джерелі Codex 0.180.0). Тіло zstd, яке розширюється понад 16 MiB не відображається.
3. Cursor IDE спілкується з `api2.cursor.sh` через Connect/gRPC protobuf, який проксі не читає.
4. Власний провайдер OmniRoute Zed `cloud.zed.dev`, який AgentBridge не перехоплює.
5. **Запустіть DNS** не додає ці хости до `/etc/hosts`, оскільки агент не має фіксованого хоста. Додайте записи самостійно.

### Кроки майстра налаштування (для кожного агента)

Кожна картка агента має триетапний майстер налаштування:

1. **Перевірте передумови** Сервер — працює? Сертифікат надійний? IDE встановлено (автоматично визначено)?
2. **Увімкнути DNS** — Додає записи `/etc/hosts` (потрібно sudo). Показує, які саме рядки буде додано.
3. **Картографічні моделі** — Додаткова таблиця відображення моделі. Приймаються символи підстановки.

### Виявлення агента

Для агентів 1–8 AgentBridge намагається автоматично виявити встановлення IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Виявлення використовує специфічні для ОС шляхи та двійкові перевірки (наприклад, `code --list-extensions | grep github.copilot` для Copilot, `~/.config/antigravity/` для Antigravity).

---

## §5 Безпека

### Застосовуються жорсткі правила

| правило                           | застосування                                                                                           |
| --------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **#12** `sanitizeErrorMessage`    | Усі помилки обробника очищаються перед відповіддю або входом у буфер                                   |
| **#13** Передача оболонки env     | Редагування `/etc/hosts` використовує опцію `env` — без інтерполяції рядків шляхів                     |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` це LOCAL_ONLY + SPAWN_CAPABLE — loopback, що виконується перед авторизацією |

### Список обходу для чутливих хостів

Список обходу гарантує, що фінансові установи, провайдери OAuth/SSO та інші конфіденційні хости** ніколи не розшифровувався** . Їхній трафік TLS проходить через прозорий тунель TCP — OmniRoute ніколи не бачить відкритий текст.

Шаблони обходу за замовчуванням включають:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (системні служби Apple)

Додані користувачем шаблони обходу зберігаються в таблиці `agent_bridge_bypass` та мають пріоритет над усім.

### Таємне маскування

застосовано `maskSecrets()` з `src/mitm/maskSecrets.ts` :

- У кожному тілі запиту перед `TrafficBuffer.push()`
- У кожному заголовку перед записом або трансляцією

Шаблони: префіксні токени `sk-`/`ak-`/`pk-`, токени `Bearer` і загальні токени ≥ 40 символів.

### Вихідний сертифікат CA

Якщо встановлено `AGENTBRIDGE_UPSTREAM_CA_CERT`, файл читається під час запуску. Якщо шлях існує, але файл не читається, AgentBridge реєструє явну помилку та відмовляється запускатися (запобігає тихим помилкам TLS у корпоративних середовищах).

### Відомі обмеження

- **Для порту 443 потрібні привілеї** : На Linux AgentBridge потребує `setcap 'cap_net_bind_service=+ep'` у бінарному файлі Node або запустіть через `authbind`. Майстер налаштування відображає інструкції для конкретної ОС.
- **потрібен перезапуск IDE** : Після перенаправлення DNS необхідно перезапустити IDE, щоб нова роздільна здатність хоста почала діяти.
- **Жорстко закодовані токени OAuth** : Деякі агенти (Kiro, Antigravity) зберігають маркери оновлення OAuth локально. Вони прозорі для AgentBridge — він бачить маркер носія в кожному запиті, який маскується перед входом.
- **Інтерфейси Electron потребують `NODE_EXTRA_CA_CERTS`** : IDEs, інтерфейс якого працює на пов’язаному середовищі виконання Node/Electron ігнорує довірче сховище OS/NSS і має запускатися з оболонки з установленим `NODE_EXTRA_CA_CERTS` (див. §3.2). Симптом відсутності: серверна частина IDE автентифікується (MITM показує `200` s), але UI залишається виключеним.
- **Antigravity 2.25.0 на macOS: мовний сервер не приймає міст CA** : у звіті про Antigravity 2.25.0 (#18016), Go `language_server` не працює з `x509: certificate signed by unknown authority` тоді як `security verify-cert` і `curl` приймають сертифікат мосту на одній машині. Двійковий файл містить вбудований кореневий список Google і не має позначки для користувацьких коренів. Його рядки називають поле `ca_cert_path`, але не знайдено нічого, що встановлює його. Невідомо жодного підтримуваного способу змусити цю збірку приймати міст CA, тому AgentBridge не може його перехопити. Інші версії Antigravity та інші платформи не перевірялися.
- **Зіставлення не може бути спрямоване на постачальника, якого OmniRoute досягає на власному хості агента** : наприклад, Codex зіставляється з моделлю `codex/` (`chatgpt.com`), коли OmniRoute працює на машині, DNS якої перенаправляється. власний запит OmniRoute потім повертається до проксі. Не вдається отримати сертифікат. Якщо OmniRoute було запущено з `NODE_EXTRA_CA_CERTS` що вказує на міст CA, запит проходить або повторюється без кінця, коли модель, яку запитує OmniRoute також відображається. Зіставте провайдера на іншому хості.
- **Кілька встановлень одного і того ж IDE є незалежними** : системна інсталяція (наприклад, `/usr/share/antigravity/antigravity`) і локальна «повна» інсталяція (наприклад, `~/AntigravityIDE_Full/antigravity-ide`) є окремими процесами з власним часом виконання — кожен з яких має бути перезапущено з ін’єкцією CA. Перед повторним запуском визначте, який з них запущений, за його бінарним шляхом.
- **Ідентифікація встановлюється системним запитом агента, а не маршрутизованою моделлю** : коли ви переналаштовуєте модель агента на іншого постачальника, відповідь усе ще заявляє про власну особу агента (наприклад Antigravity відповідає «Мене підтримує Gemini»), оскільки IDE вводить це в системне повідомлення. Підтвердьте справжню серверну частину в `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), а не запитуючи модель, хто це.

---

## §6 Усунення несправностей

### Конфлікт порту 443

Якщо інший процес уже прослуховує порт 443 (веб-сервер, VPN тощо):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Або перемістіть іншу службу на інший порт. Сама AgentBridge не може переміщатися: переспрямування DNS надсилає хости агента до `127.0.0.1`, але зберігає порт призначення, тому проксі має слухати 443. OmniRoute завжди запускає його там, і `MITM_LOCAL_PORT` не змінює цього.

### Сертифікат не є надійним

Якщо IDE показує помилки TLS після запуску AgentBridge:

1. Перевірте, чи встановлено сертифікат: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) або `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Деякі програми мають власне довірче сховище (Firefox, Chrome на Linux). Знову запустіть «Trust Cert» і перевірте магазин сертифікатів NSS/Firefox-specific.
3. Перезапустіть IDE після довіри — під час сеансів TLS, які використовують старий стан довіри.

### IDE вийшов із системи / "помилка підключення", незважаючи на надійний CA

Симптом: після переспрямування DNS та довіри CA відкривається IDE на основі Electron (наприклад, Antigravity).** вийшов із системи** або показує помилку authentication/connection, але журнал MITM показує виклики початкового завантаження (`loadCodeAssist`, `fetchAvailableModels`, …), які повертають `200`.

Причина: IDE** пакетне середовище виконання Node/Electron ігнорує довірче сховище OS** . Рідний бекенд (сервер мови Go) довіряє OS CA та автентифікує, але інтерфейс Electron не — тому UI вважає, що він офлайн.

Якщо в журналі мовного сервера (`~/Library/Logs/Antigravity/language_server.log` на macOS) відображається `x509: certificate signed by unknown authority`, серверна частина сама відхиляє CA, і наведене нижче виправлення не застосовується. Див. Відомі обмеження в §5.

Виправлення (обидва кроки): експорт `NODE_EXTRA_CA_CERTS=<ca.crt>`** і перезапустіть IDE із цієї оболонки** , а не з піктограми на робочому столі. Повністю вийти IDE спочатку — Electron's singleton lock означає, що другий запуск лише фокусує існуючий процес, а нове середовище ігнорується. Див. §3.2. Це віддзеркалює відкритий висхідний звіт, у якому окремий агент працює через MITM, але варіант IDE не працює в тих самих налаштуваннях.

### DNS не поширюється

Перевірте, чи оновлено `/etc/hosts` :

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Очистити кеш DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE не виявлено

Автоматичне виявлення використовує загальні шляхи встановлення. Якщо виявлення не вдається, але IDE встановлено:

- Перевірте, чи не знаходиться двійковий файл IDE у нестандартному місці
- Майстер налаштування все ще працює. Помилка виявлення — означає, що значок не показує шлях встановлення

### Помилки обробника (помилка вихідного потоку)

Якщо AgentBridge перехоплює, але всі запити не виконуються:

1. Переконайтеся, що принаймні один провайдер підключений до `/dashboard/providers`
2. Перевірте журнали сервера OmniRoute : `APP_LOG_LEVEL=debug` у `.env`
3. Переконайтеся, що `OMNIROUTE_BASE_URL` вказує на правильну кінцеву точку маршрутизатора (за замовчуванням: `http://127.0.0.1:20128`)

---

## Посилання на §7 API

Усі маршрути — `LOCAL_ONLY` (тільки зворотний зв’язок, примусове виконання перед авторизацією) та `SPAWN_CAPABLE`. Дивіться `src/server/authz/routeGuard.ts`.

Основний шлях: `/api/tools/agent-bridge/`

| метод               | шлях                                           | опис                                                                                                                                              |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Глобальний стан сервера + для кожного агента detection/status                                                                                     |
| GET                 | `/api/tools/agent-bridge/agents`               | Список зареєстрованих агентів (ідентифікатор, ім’я, хости, життєздатність, стан)                                                                  |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Стан одного агента (збережений стан виявлення цільової конфігурації + + )                                                                         |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Оновіть `setup_completed` для агента                                                                                                              |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Запустити зонд виявлення для агента (`installed`, `version?`, `path?`)                                                                            |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS для агента (`{enabled: boolean}`)                                                                                              |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Відображення моделі для агента                                                                                                                    |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Замінити відображення моделі                                                                                                                      |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Відновити за замовчуванням: скасувати підробку DNS цього агента, очистити його відображення, скинути його стан (див. §3.6)                        |
| POST                | `/api/tools/agent-bridge/server`               | сервер Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                                 |
| GET                 | `/api/tools/agent-bridge/cert`                 | Статус сертифіката (`exists`, `trusted`, `path`)                                                                                                  |
| POST                | `/api/tools/agent-bridge/cert`                 | Довірте (встановіть) корінь MITM CA                                                                                                               |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Не довіряйте (видаляйте) корінь MITM CA — ідемпотент (див. §3.6)                                                                                  |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Відновити активний сертифікат, не змінюючи модель сертифіката (застарілий лист або ротація кореневого ЦС — див. §3.1)                             |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Потокове передавання активного сертифіката PEM для завантаження (`ca.crt` під моделлю root-CA, `server.crt` під час інсталяції застарілої версії) |
| GET                 | `/api/tools/agent-bridge/bypass`               | Список шаблонів обходу (`default` + `user`)                                                                                                       |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Замінити шаблони обходу, визначені користувачем, оптом; сервер читає їх під час запуску                                                           |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Видалити один шаблон обходу, визначений користувачем                                                                                              |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Самоперевірка конвеєра захоплення (див. §3.6)                                                                                                     |
| POST                | `/api/tools/agent-bridge/repair`               | Скасувати втратив стан системи MITM (див. §3.6)                                                                                                   |
| GET                 | `/api/tools/agent-bridge/config`               | Експорт портативної конфігурації JSON (див. §3.7)                                                                                                 |
| POST                | `/api/tools/agent-bridge/config`               | Імпорт портативної конфігурації JSON (див. §3.7)                                                                                                  |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Отримати налаштований вихідний шлях CA                                                                                                            |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Перевірте + що зберігається вгору, шлях CA                                                                                                        |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Лише для перевірки (сухий запуск) вихідний шлях CA — не зберігається                                                                              |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY режим захоплення з прозорим дешифруванням — див. `docs/security/MITM-TPROXY-DECRYPT.md` (git; не скомпільовано в `/docs`)                  |

Повні схеми OpenAPI : `docs/openapi.yaml` → тег `AgentBridge`.

---

## §8 Дорожня карта

### Trae розслідування

Trae є відносно новим помічником кодування AI. Перед впровадженням обробника:

1. Визначте binary/extension в VS Code / JetBrains marketplaces або як окрему програму
2. Збирайте трафік за допомогою mitmproxy, щоб виявляти хости API та форми кінцевих точок
3. Визначте механізм автентифікації
4. Оцініть go/no-go на основі видимості TOS і API

До завершення дослідження на картці Trae на інформаційній панелі відображається значок «Розслідування» з посиланням «Повідомити про життєздатність». Заглушка обробника в `src/mitm/handlers/trae.ts` видає структуровану помилку `Not yet implemented`.

### Невиконані агенти (потрібна MITM — без спеціальної базової підтримки URL )

Наступні інструменти не підтримують власну базу URLs у своїх поточних версіях, що робить MITM єдиним шляхом перехоплення. Очікується оцінка життєздатності:

- **Windsurf** (Codeium/Cognition)
- **підсилювач** (Sourcegraph)
- **Amazon Q / Kiro CLI** (AWS Bedrock — окремо від Kiro IDE)
- **Коворк** (Anthropic робочий стіл)

Примітка: GitHub Copilot CLI ≥ v1.0.19 підтримує `COPILOT_PROVIDER_BASE_URL` — використання прямої конфігурації замість MITM для цього інструменту.
