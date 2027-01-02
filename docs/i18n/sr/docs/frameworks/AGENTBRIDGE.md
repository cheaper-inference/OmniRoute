# AgentBridge (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge је OmniRoute-ов MITM (Ман-ин-тхе-Миддле) проки. Он пресреће HTTPS саобраћај од IDE AI агената, бележи га у Инспектору саобраћаја и шаље захтеве који имају мапирање модела кроз OmniRoute-ов механизам за рутирање. Мапирање модела ради за Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code и отворени код. За Kiro, AgentBridge пресреће само `api.anthropic.com`, не и хостове које Kiro објављује. Cursor и Zed су само заробљени, а Треј је још увек под истрагом. §4 садржи детаље за сваког агента.

**Локација контролне табле:** `/dashboard/tools/agent-bridge`** Група бочне траке:** Алатке (после Цлоуд Агента)** Погледајте такође:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — надгледа сав пресретнути саобраћај у реалном времену; `docs/security/MITM-TPROXY-DECRYPT.md` (гит; није компајлиран у `/docs`) — Linux TPROXY режим транспарентног дешифровања хватања који покреће `/api/tools/agent-bridge/tproxy` рута.

---

## §1 Преглед

### Шта је AgentBridge?

Када IDE агент (нпр. GitHub Copilot, Cursor, Claude Code) упути API позив, он се повезује директно са узводним AI провајдером (OpenAI, Anthropic, итд.). AgentBridge транспарентно пресреће ту везу на TLS нивоу — без потребе за променом конфигурације агента. Захтев чији модел има сачувано мапирање иде у OmniRoute; сваки други захтев остаје непромењен оригиналном провајдеру.

То значи да можете:

- **Преусмерите агента на другог провајдера** (за агенте који подржавају мапирање, видети §4): Copilot тражи OpenAI модел? Пошаљите га Anthropic Claude, Gemini или било ком од OmniRoute-ових 590 провајдера.
- **Примените мапирања модела** : `gemini-3-flash` → `claude-sonnet-4.7`, без промене агента.
- **Посматрајте сав промет агената** : сваки пресретнути захтев се објављује [Саобраћајном инспектору](./TRAFFIC_INSPECTOR.md).
- **Примените OmniRoute отпорност** : комбиновано рутирање, прекидачи, резервни услови и праћење трошкова такође раде за мапиране захтеве.

### Позиционирање у односу на тржиште

| Феатуре               | 9роутер | анти-апи | ллм-пресретач | **OmniRoute AgentBridge** |
| --------------------- | :-----: | :------: | :-----------: | :-----------------------: |
| Antigravity           |    ✓    |    ✓     |       —       |             ✓             |
| GitHub Copilot        |    ✓    |    ✓     |       —       |             ✓             |
| Kiro (AWS)            |    ✓    |    ✓     |       —       |  Ограничено (видети §4)   |
| OpenAI Codex          |    —    |    ✓     |       —       |             ✓             |
| Cursor IDE            |    ✓    |    ✓     |       —       |       Само снимање        |
| Zed Индустриес        |    —    |    ✓     |       —       |       Само снимање        |
| Claude Code           |    —    |    —     |       ✓       |             ✓             |
| Отворите код          |    —    |    —     |       ✓       |             ✓             |
| Трае                  |    —    |    —     |       —       |     🔍 Инвестигатинг      |
| Дасхбоард UI          |    ✓    |    ✗     |       ✗       |             ✓             |
| Саобраћајни инспектор |    ✗    |    ✗     |       ✓       |             ✓             |
| OmniRoute рутинг      |    ✗    |    ✗     |       ✗       |             ✓             |
| Мапирање модела UI    |    ✗    |    ✗     |       ✗       |             ✓             |
| Листа заобилажења     |    ✗    |    ✗     |       ✓       |             ✓             |
| Упстреам CA церт      |    ✗    |    ✗     |       ✓       |             ✓             |

---

## §2 Архитектура

### 2.1 Преглед компоненти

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

### 2.2 MITM сервер (`src/mitm/server.cjs`)

Основни MITM сервер ради као Node.js CJS подређени процес (да би се избегло поновно писање постојеће CJS базе кода). То:

- Слуша на порту 443 (захтева привилегију или `authbind`/`setcap`)
- Прима CONNECT тунеле од OS (преко `/etc/hosts` DNS преусмеравања)
- Генерише пер-СНИ TLS сертификате које је потписао AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Решава циљног агента по заглављу хоста преко `targets/index.ts` регистра
- Шаље се слоју руковаоца TypeScript преко HTTP до `http://127.0.0.1:20128`

`TARGET_HOSTS` се учитава из `DATA_DIR/mitm/targets.json` (написао га `targets/index.ts` при покретању), омогућавајући динамичко ажурирање без поновног покретања CJS сервера.

> **Роот-ЦА модел (#6684).** Горњи опис пер-СНИ-церт-сигнед-би-а-ЦА је постојани роот-ЦА модел који је додат у #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, поновно коришћење CA/leaf криптовалуте која је већ доказана за TPROXY у `src/mitm/tproxy/dynamicCert.ts`) — замењује старији појединачни статички самопотписани лист (`src/mitm/cert/generate.ts`, антигравити још увек има `server.crt`/`server.key` бар са опсегом само за зкх) пар на диску означава.** Миграционо понашање** : нова инсталација (без претходне `server.crt`) аутоматски добија роот-ЦА модел; инсталација која је већ веровала старом статичком листу наставља да га користи све док оператер не постави `MITM_ROOT_CA_ENABLED=true` и поново покрене мост (`src/mitm/cert/migration.ts` је чиста функција одлучивања — поуздани MITM CA који може потписати лист за** било који** хост је материјално моћнији од старог листа са фиксним САН-ом, тако да прекидач никада није тих за већ поуздану инсталацију). CA церт се инсталира у исти `omniroute-mitm.crt` слот складишта поверења који је користио стари лист (`cert/install.ts::installCaCert`) — није потребно чишћење двоструког поверења.

### 2.3 База руковаоца (`src/mitm/handlers/base.ts`)

Сви руковаоци агентима проширују `MitmHandlerBase`:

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

Сваки руковалац позива `hookBufferStart()` пре проксија и `hookBufferUpdate()` када је завршен. Ови гурају `InterceptedRequest` уносе у `globalTrafficBuffer` (погледајте [Саобраћајни инспектор](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Регистар циљева (`src/mitm/targets/`)

Сваки агент има декларативни циљни фајл:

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

Регистар (`targets/index.ts`) извози `ALL_TARGETS` и емитује `DATA_DIR/mitm/targets.json` при покретању.

### 2.5 Листа пролаза и заобилажења (`src/mitm/passthrough.ts`)

**Листа заобилажења** (прво означено, са приоритетом над циљним подударањем):

- Подразумевани обрасци: банкарски хостови, `.gov.`, OAuth/SSO провајдери (Окта, Аутх0) итд.
- Кориснички обрасци: похрањени у DB табели `agent_bridge_bypass`
- Заобиђени хостови добијају транспарентан TCP тунел — TLS је** никад дешифрован**

**Пролазни подразумевани** (без мете и није у заобилазници):

- Такође прима TCP тунел — везе се никада не прекидају
- Спречава AgentBridge да омета општи систем HTTPS саобраћаја

Приоритет рутирања:

```
bypass list → target match → passthrough
```

### 2.6 Упстреам CA церт (`src/mitm/upstreamTrust.ts`)

За корпоративна мрежна окружења са прилагођеним CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Када је подешен, конфигурише `undici` ов глобални диспечер са додатним CA сертификатом, омогућавајући AgentBridge да дође до упстреам провајдера преко корпоративних TLS проксија за завршетак.

### 2.7 Тајно маскирање (`src/mitm/maskSecrets.ts`)

Независни скенер чисте собе се примењује за тела захтева и заглавља акредитива** пре** улазе у бафер Траффиц Инспецтор или било који дневник. Изводи један линеарни пролаз:

- `sk-` / `ak-` / `pk-` токени са префиксом (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>` акредитиви, са приоритетом целог токена
- Генерички дугачки непрозирни токени (≥ 40 знакова), укључујући тачкасте и подстављене форме

`sanitizeHeaders()` задржава имена малим словима, детерминистички придружује вредности низа, испушта дељену hop-by-hop/framing денилист (укључујући проки аутентификацију), у потпуности редигује `cookie` и `set-cookie` и делегира вредности акредитива скенеру.

---

## §3 Подешавање

### 3.1 Start/stop MITM сервер

Користите AgentBridge серверску картицу на `/dashboard/tools/agent-bridge`:

| Акција                  | Опис                                                                                                                                                                                                                                                                                                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Покрените сервер        | Појављује `src/mitm/server.cjs` на порту 443. Под роот-ЦА моделом креира `ca.crt` при првом покретању и верује активном сертификату када је судо лозинка доступна                                                                                                                                                                                                  |
| Заустави сервер         | Грациозно искључује процес детета                                                                                                                                                                                                                                                                                                                                  |
| Поново покрените сервер | Заустави + старт (подиже циљне промене и регенерисани сертификат)                                                                                                                                                                                                                                                                                                  |
| Труст Церт              | Инсталира активни сертификат у OS труст сторе: `DATA_DIR/mitm/ca.crt` под основним ЦА моделом, `DATA_DIR/mitm/server.crt` на легаци-леаф инсталацији                                                                                                                                                                                                               |
| Преузмите Церт          | Преузима активни сертификат за ручну инсталацију (`omniroute-mitm-ca.crt` = `ca.crt`, или `omniroute-mitm.crt` = `server.crt` на легаци-леаф инсталацији)                                                                                                                                                                                                          |
| Регенерате Церт         | Никада не мења модел сертификата. Инсталација Легаци-леаф: ствара нови `server.crt`/`server.key` (рестартујте сервер да бисте га послужили). Роот-ЦА модел: ротира `ca.crt`/`ca.key`, одбија се док сервер ради; поуздани стари CA је прво неповерљив (потребна је судо лозинка), или је ротација прекинута. Након тога, клијенти морају поново да верују новом CA |

### 3.2 Верујте сертификату

AgentBridge CA сертификат мора да има поверење у OS пре него IDEs прихвати MITM везу.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (привезак за кључеве):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (цертмгр):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Или користите дугме „Сертификат поверења“ на контролној табли (покреће одговарајућу команду за ваш OS, са судо промптом ако је потребно).

#### IDEs заснован на електронима игнорише OS складиште поверења (`NODE_EXTRA_CA_CERTS`)

Неки IDEs — нарочито**Antigravity IDE** и друге Electron / VS апликације изведене из кода — повезују своје Node.js време извођења које** не консултује OS труст сторе** за одлазни `fetch` /HTTPS. Поверење CA на OS/NSS нивоу је довољно за IDE нативе** бацкенд** (нпр. Го језички сервер који користи OS CA пакет. Извештава се да онај у Antigravity 2.25.0 на macOS одбацује CA коме верује ОС, погледајте Позната ограничења у §5), али**Electron фронтенд** и даље неће успети TLS — појављује се као апликација која је _одјављена_ или показује _"грешку у вези"_ иако MITM дневник приказује позиве за покретање система који враћају `200`. Потребна су два корака, и оба су важна:

1. Експлицитно усмерите време извођења на CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Покрените IDE из те шкољке.** Покретање са иконе на радној површини / Доцк / Старт менија** не** наследи извоз љуске, а `~/.config/environment.d/*.conf` се примењује само након нове графичке пријаве. Потпуно затворите IDE прво једноструко закључавање — Electron значи да друго покретање само фокусира постојећи процес и да се ново окружење игнорише.

Горе наведени корак NSS + поверења у ОС остаје неопходан (Цхромиум мрежни стек који користе неки токови аутх чита NSS складиште по кориснику и има сопствене статичке пинове за `*.googleapis.com` које локално поуздани CA замењује). `NODE_EXTRA_CA_CERTS` покрива путању чвора `fetch` на врху.

### 3.3 DNS рутирање

За сваког агента којег желите да пресретнете, његови API хост(и) морају да се раздвоје на `127.0.0.1`. AgentBridge аутоматски управља `/etc/hosts` уносима када укључите DNS за агента у чаробњаку за подешавање.

Пример `/etc/hosts` уноса за GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Мапирање модела

Користите табелу мапирања модела у свакој картици агента да дефинишете изворна → циљна мапирања:

| Изворни модел (урођени агент) | Циљни модел (OmniRoute) |
| ----------------------------- | ----------------------- |
| `gpt-4o`                      | `claude-sonnet-4.7`     |
| `*` (џокер)                   | `claude-haiku-4.7`      |

Џокерски знак `*` мапира било који непрепознати модел на наведени циљ. Задржао се у табели `agent_bridge_mappings`.

Прокси примењује мапирања само на путање наведене у `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), у поређењу са целим путањама. Antigravity је изузетак: свака путања која садржи `:generateContent` или `:streamGenerateContent` подударања. Сваки други захтев иде непромењеном провајдеру агента. Означени агенти** Само снимање** у §4 немају такву путању: њихови захтеви се појављују у Саобраћајном инспектору, али мапирање нема ефекта на њих.

За Antigravity, мапирање које је овде сачувано има предност над оним које CLI страница кода или синхронизација модела чува за исти модел, а `*` сачуван овде над било којим од њихових. Напор резоновања постављен на CLI кодној страници и даље важи, све док се мапирања Antigravity картице поново не сачувају.

> **Савет — откријте агентов прави модел IDs.** IDE може послати имена модела која се разликују од његових UI ознака и која се мењају између главних верзија. На пример**Antigravity 2** шаље `gemini-3.1-pro-low`, `gemini-pro-agent` и `gemini-3.1-flash-lite` преко жице — не `gemini-2.5-pro` приказан у старијим документима. Пошаљите једно ћаскање без одговарајућег мапирања: MITM евидентира тачан долазни `model:` и прослеђује захтев. Мапирајте ту дословну вредност, а затим се следећи захтев пресреће и усмерава до вашег циља.

### 3.5 Обавештење о ризику

AgentBridge пресреће акредитиве (OAuth токене, API кључеве) које IDE користи за аутентификацију код упстреам провајдера. Ово су** маскиран пре логовања** (видети §2.7), али су видљиви OmniRoute MITM слоју. Прва активација сваког агента показује модал обавештења о одбацивом ризику.

### 3.6 Одржавање и дијагностика

Контролна табла приказује а** Одржавање и дијагностика** картица (`AgentBridgeMaintenanceCard`, у `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) која приказује оперативне MITM руте које раније нису имале UI. Његов поднаслов: _"Самотестирајте цевовод за снимање, поништите заостало стање система и померите ваше подешавање између машина."_ Помоћници клијента картице живе у `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Дугме                    | Рута                                   | Шта ради                                                                                                                                                                                  |
| ------------------------ | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Дијагноза**            | `GET /api/tools/agent-bridge/diagnose` | Покреће самотестирање цевовода за снимање и приказује извештај по провери (✓/✗ + савет за поправку).                                                                                      |
| **Репаир**               | `POST /api/tools/agent-bridge/repair`  | Поништава напуштено стање MITM система (DNS лажне уносе, роот CA, системски прокси) које је оставило рушење или SIGKILL. Идемпотент — пријављује „Ништа за поправку“ када је стање чисто. |
| **Уклони CA**            | `DELETE /api/tools/agent-bridge/cert`  | Не верује и уклања MITM роот CA из OS складишта поверења (експлицитно, идемпотентно). Приказује се само када је CA тренутно поуздан; захтева инлине „Уклони CA?“ потврда.                 |
| **Извези конфигурацију** | `GET /api/tools/agent-bridge/config`   | Преузима преносиву конфигурацију JSON (погледајте §3.7).                                                                                                                                  |
| **Увези конфигурацију**  | `POST /api/tools/agent-bridge/config`  | Учитава претходно извезену конфигурацију JSON (погледајте §3.7).                                                                                                                          |

Свака картица агента такође има своју** Врати подразумевано** дугме (`POST /api/tools/agent-bridge/agents/{id}/reset`) — поништавање једним кликом по агенту које поништава лажирање само хостове тог агента, брише његова сачувана мапирања модела и ресетује његово `dns_enabled`/`setup_completed` стање, тако да IDE поново разговара са стварним узводним након потпуног поновног покретања. Има** не** додирните дељени MITM сервер или роот CA (други агенти могу и даље зависити од њих) — они остају доступни преко картице сервера и** Уклони CA** радња изнад. На Windows он такође покреће `ipconfig /flushdns`, пошто Windows DNS клијент кешира уносе фајлова хостова и неће у супротном испустити управо уклоњену лажну верзију.

**Дијагностичке провере** (`summarizeDiagnostics()` у `src/mitm/inspector/diagnostics.ts`). Рута покреће ефикасну сонду за сваку и уноси логичке вредности у чисти сабирач; враћа се једна `healthy` пресуда плус наговештај за неуспех:

| Проверите име      | Оно што потврђује                                   | Наговештај неуспеха                                                                                                                             |
| ------------------ | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Процес MITM сервера је активан                      | „ MITM сервер не ради. Покрените га са картице AgentBridge.“                                                                                    |
| `server-reachable` | MITM сервер прихвата везе на свом порту (TCP пробе) | " MITM сервер не прихвата везе на свом порту. Проверите да ли је порт слободан и да ли имате привилегије да га повежете."                       |
| `cert-exists`      | MITM сертификат је генерисан на диску               | „Још увек није генерисан ниједан MITM сертификат. Генеришите га на картици AgentBridge.“                                                        |
| `cert-trusted`     | MITM роот CA је у OS складишту поверења             | „ MITM роот CA нема поверења у OS складиште, тако да TLS пресретање неће успети. Верујте сертификату са картице AgentBridge.“                   |
| `dns-configured`   | Циљна имена хостова су лажирана у `/etc/hosts`      | „Имена циљних хостова нису лажна у /etc/hosts, тако да саобраћај никада не стиже до проксија. Омогућите DNS за агенте које желите да ухватите.“ |

**Застава државе сирочади:** када страница открије стање које је заостало услед пада (DNS спооф / CA / систем проки), картица приказује жути банер — _"Претходна сесија је оставила стање система иза (DNS спооф, CA или системски прокси). Покрените Поправку да бисте је очистили."_ — и истиче** Репаир** дугме. `Repair` је аналог на нивоу апликације ProxyBridge-ове `--cleanup` заставице (делегира `repairMitm()` у `src/mitm/manager.ts`).

> MITM роот CA се одржава инсталиран преко stop/start да би се избегли поновљени судо упити (исто понашање као mitmproxy/Charles), тако да је његово уклањање експлицитно** Уклони CA** радњу, а не нешто што се дешава аутоматски при заустављању.

### 3.7 Портабле цонфиг import/export

AgentBridge може серијализирати** оператор-подесив** стање у верзионисани JSON блоб тако да се подешавање може реплицирати на више машина. Сериализатор је `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), проверен од стране `AgentBridgeConfigSchema`.

Извоз укључује тачно три комада (уграђене подразумеване вредности су намерно**NOT** извезени, тако да увоз никада не дуплира или се бори против њих):

| Поље             | Извор                                                             | Напомене                                                                 |
| ---------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `bypassPatterns` | кориснички дефинисани обрасци заобилажења (`agent_bridge_bypass`) | подразумевани bank/gov/okta обрасци су искључени                         |
| `customHosts`    | Прилагођени хостови Траффиц Инспецтор (`inspector_custom_hosts`)  | сваки: `{ host, kind: "llm"\|"app"\|"custom", label? }`                  |
| `agentMappings`  | мапирања модела по агенту (`agent_bridge_mappings`)               | `{ [agentId]: [{ source, target }] }` за сваког агента који има мапирања |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Увозно понашање** (`POST /api/tools/agent-bridge/config`): заобићи обрасце и мапирања по агенту** заменити велепродају** ; прилагођени хостови су додати** идемпотентно** (`INSERT OR IGNORE`). Датотека која мапира исти модел више пута за једног агента се одбија са `400` и ништа се не чува. У одговору се наводи колико је сваког од њих примењено:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Шта је**NOT** у конфигурацији: стање рада сервера, путање сертификата, DNS стање по агенту, узводна CA путања и TPROXY подешавања — то су host/runtime стање, а не преносиве преференције.

---

## §4 Референца по агенту

| #   | Агент              | Статус           | Домаћини су пресрели                                               | Мапирање модела се односи на                                                | Аутх типе      |
| --- | ------------------ | ---------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | -------------- |
| 1   | **Antigravity**    | ✅ Подржано      | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Фиребасе OAuth |
| 2   | **Kiro (AWS)**     | ограничено (1)   | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4      |
| 3   | **GitHub Copilot** | ✅ Подржано      | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth   |
| 4   | **OpenAI Codex**   | ✅ подржано (2)  | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | OpenAI кеи     |
| 5   | **Cursor IDE**     | Само снимање (3) | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth   |
| 6   | **Zed Индустриес** | Само снимање (4) | `api.zed.dev`                                                      | —                                                                           | Zed OAuth      |
| 7   | **Claude Code**    | ✅ подржан (1)   | `api.anthropic.com` (опт-ин)                                       | `/v1/messages`                                                              | Anthropic кеи  |
| 8   | **Отворите код**   | ✅ Подржано      | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` под `/zen/v1` и `/zen/go/v1` | API кеи        |
| 9   | **Трае**           | 🔍 Инвестигатинг | TBD — видети §8                                                    | —                                                                           | TBD            |
| 10  | **GHE Copilot**    | ✅ подржано (5)  | домаћини ваше GHE Copilot везе                                     | истим путевима као GitHub Copilot                                           | GitHub OAuth   |

Колона мапирања је проверена слањем сваке путање кроз прокси са лажним серверима, а не са сопственим апликацијама агената.

1. Kiro и Claude Code деле `api.anthropic.com`. Захтев чији `User-Agent` почиње са `claude-cli/` или `claude-code/` припада Claude Code; сваки други захтев том хосту припада Kiro. Док Claude Code картица нема мапирање са циљем, Claude Code користи мапирања Kiro картице, тако да њихово заустављање за Claude Code захтева брисање обе картице. Kiro-ова [документација заштитног зида](https://kiro.dev/docs/privacy-and-security/firewalls/) не наводи `api.anthropic.com`; наводи `runtime.<region>.kiro.dev` и `q.<region>.amazonaws.com`, које AgentBridge не пресреће.
2. HTTP захтева само. Codex прво покушава WebSocket ; прокси то одбија са `426`, а Codex затим користи HTTP за сесију (читај у извору Codex 0.180.0). Тело зстд које се проширује преко 16 MiB није мапирано.
3. Cursor IDE разговара са `api2.cursor.sh` преко Connect/gRPC протобуф-а, који проки не чита.
4. OmniRoute-ов сопствени Zed провајдер позива `cloud.zed.dev`, који AgentBridge не пресреће.
5. **Покрени DNS** не додаје ове хостове у `/etc/hosts`, јер агент нема фиксни хост. Додајте уносе сами.

### Кораци чаробњака за подешавање (по агенту)

Свака картица агента има чаробњака за подешавање у 3 корака:

1. **Проверите предуслове** — Сервер ради? Церт трустед? IDE инсталиран (аутоматски откривен)?
2. **Омогући DNS** — Додаје `/etc/hosts` уносе (захтева судо). Показује тачно које линије ће бити додате.
3. **Модели мапа** — Опциона табела мапирања модела. Џокерски знакови су прихваћени.

### Детекција агената

За агенте 1–8, AgentBridge покушава да аутоматски открије IDE инсталацију:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Детекција користи путање специфичне за ОС и бинарне провере (нпр. `code --list-extensions | grep github.copilot` за Copilot, `~/.config/antigravity/` за Antigravity).

---

## §5 Сигурност

### Примењена су строга правила

| Правило                           | Апликација                                                                          |
| --------------------------------- | ----------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Све грешке руковаоца се санирају пре одговора или уноса у бафер                     |
| **#13** Схелл енв-пассинг         | `/etc/hosts` измене користе `env` опцију — без интерполације низова путања          |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` је LOCAL_ONLY + SPAWN_CAPABLE — петља наметнута пре аутх |

### Листа заобилажења за осетљиве хостове

Листа заобилажења осигурава да финансијске институције, OAuth/SSO провајдери и други осетљиви домаћини буду** никад дешифрован** . Њихов TLS саобраћај пролази кроз провидни TCP тунел — OmniRoute никада не види отворени текст.

Подразумевани обрасци заобилажења укључују:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (Аппле системске услуге)

Обрасци заобилажења које је додао корисник се чувају у `agent_bridge_bypass` табели и имају предност над свиме.

### Тајно маскирање

`maskSecrets()` из `src/mitm/maskSecrets.ts` се примењује:

- На сваки захтев тело пре `TrafficBuffer.push()`
- На сваком заглављу пре евидентирања или емитовања

Обрасци: `sk-`/`ak-`/`pk-` токени префикса, `Bearer` токени и генерички токени ≥ 40 знакова.

### Упстреам CA церт

Када је `AGENTBRIDGE_UPSTREAM_CA_CERT` подешен, датотека се чита при покретању. Ако путања постоји, али датотека није читљива, AgentBridge бележи јасну грешку и одбија да се покрене (спречава тихе TLS кварове у корпоративним окружењима).

### Позната ограничења

- **Порт 443 захтева привилегију** : На Linux, AgentBridge треба `setcap 'cap_net_bind_service=+ep'` на бинарном чвору, или се изводи преко `authbind`. Чаробњак за подешавање приказује упутства специфична за ОС.
- **потребно је поновно покретање IDE** : Након DNS преусмеравања, IDE мора бити поново покренут да би нова резолуција хоста ступила на снагу.
- **Чврсто кодирани OAuth токени** : Неки агенти (Kiro, Antigravity) локално складиште OAuth токене за освежавање. Они су транспарентни за AgentBridge — он види токен носиоца у сваком захтеву, који је маскиран пре евидентирања.
- **Electron фронтендс треба `NODE_EXTRA_CA_CERTS`** : IDEs чији фронтенд ради у пакету Node/Electron рунтиме игнорише OS/NSS складиште поверења и мора се покренути из љуске са `NODE_EXTRA_CA_CERTS` скупом (погледајте §3.2). Симптом када недостаје: IDE бацкенд аутентификује (MITM показује `200` с), али UI остаје одјављен.
- **Antigravity 2.25.0 на macOS: језички сервер не прихвата мост CA** : у извештају о Antigravity 2.25.0 (#18016), Го `language_server` не успе са `x509: certificate signed by unknown authority` док `security verify-cert` и `curl` прихватају сертификат моста на истој машини. Бинарна датотека носи уграђену Google роот листу и нема заставицу за прилагођене корене. Његови низови именују `ca_cert_path` поље, али ништа није пронађено што би га поставило. Није познат подржани начин да се та конструкција прихвати мост CA, тако да AgentBridge не може да га пресретне. Друге Antigravity верзије и друге платформе нису проверене.
- **Мапирање не може циљати провајдера којег OmniRoute досеже на сопственом хосту агента** : на пример Codex мапиран у `codex/` модел (`chatgpt.com`), када OmniRoute ради на машини чији је DNS преусмерен. OmniRoute-ов сопствени захтев се затим враћа проксију. Не успева на сертификату. Ако је OmniRoute покренут са `NODE_EXTRA_CA_CERTS` који показује на мост CA, захтев пролази, или се понавља без краја када се мапира и модел који OmniRoute тражи. Мапа до провајдера на другом хосту.
- **Више инсталација истог IDE су независне** : системска инсталација (нпр. `/usr/share/antigravity/antigravity`) и корисничка локална "пуна" инсталација (нпр. `~/AntigravityIDE_Full/antigravity-ide`) су одвојени процеси са сопственим временима извођења — сваки мора бити поново покренут са убризганим CA. Идентификујте који се покреће по својој бинарној путањи пре поновног покретања.
- **Идентитет се поставља системским промптом агента, а не рутираним моделом** : када поново мапирате модел агента на другог провајдера, одговор и даље тврди изворни идентитет агента (нпр. Antigravity одговара „Покреће ме Gemini“) јер IDE то убацује у системски промпт. Потврдите прави бацкенд у `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), а не питајући модел ко је то.

---

## §6 Решавање проблема

### Порт 443 конфликт

Ако други процес већ слуша на порту 443 (веб сервер, VPN, итд.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Или преместите другу услугу на други порт. сама AgentBridge не може да се помери: DNS преусмеравање шаље агентове хостове на `127.0.0.1`, али задржава одредишни порт, тако да прокси мора да слуша на 443. OmniRoute га увек покреће тамо, а `MITM_LOCAL_PORT` то не мења.

### Сертификат није поуздан

Ако IDE показује TLS грешке након покретања AgentBridge:

1. Проверите да ли је сертификат инсталиран: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) или `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Неке апликације одржавају сопствену продавницу поверења (Фирефок, Цхроме на Linux). Поново покрените „Труст Церт“ и проверите NSS/Firefox-specific церт сторе.
3. Поново покрените IDE након што поуздане — TLS сесије током лета користе старо стање поверења.

### IDE се одјавио/„грешка у вези“ упркос поузданом CA

Симптом: након преусмеравања DNS и поверења у CA, отвара се IDE заснован на електронима (нпр. Antigravity)** одјављен** или приказује authentication/connection грешку, али MITM дневник показује позиве за покретање (`loadCodeAssist`, `fetchAvailableModels`, …) који враћају `200`.

Узрок: IDE-ови** у пакету Node/Electron рунтиме игнорише OS складиште поверења** . Изворни бацкенд (сервер језика Го) верује OS CA и потврђује аутентичност, али Electron фронтенд не — тако да UI верује да је ван мреже.

Ако евиденција језичког сервера (`~/Library/Logs/Antigravity/language_server.log` на macOS) показује `x509: certificate signed by unknown authority`, сам позадински део одбија CA и исправка испод се не примењује. Видети Позната ограничења у §5.

Поправка (оба корака): извоз `NODE_EXTRA_CA_CERTS=<ca.crt>`** и поново покрените IDE из те љуске** , а не са иконе на радној површини. Потпуно затворите IDE прво једноструко закључавање — Electron значи да друго покретање само фокусира постојећи процес и да се ново окружење игнорише. Видети §3.2. Ово одражава отворени упстреам извештај где самостални агент ради преко MITM али IDE варијанта не успева под истим подешавањем.

### DNS не размножава

Проверите да ли је `/etc/hosts` ажуриран:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Испразните DNS кеш:

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE није откривена

Аутоматско откривање користи уобичајене путање инсталације. Ако откривање не успе, али је IDE инсталиран:

- Проверите да ли је IDE бинарни фајл на нестандардној локацији
- Чаробњак за подешавање и даље ради грешка при откривању — само значи да значка неће показати путању за инсталацију

### Грешке руковаоца (упстреам дохват није успео)

Ако AgentBridge пресретне, али сви захтеви не успеју:

1. Проверите да ли је бар један провајдер повезан на `/dashboard/providers`
2. Проверите евиденцију OmniRoute сервера: `APP_LOG_LEVEL=debug` у `.env`
3. Проверите `OMNIROUTE_BASE_URL` указује на исправну крајњу тачку рутера (подразумевано: `http://127.0.0.1:20128`)

---

## §7 API референце

Све руте су `LOCAL_ONLY` (само повратна петља, наметнута пре аутх) и `SPAWN_CAPABLE`. Види `src/server/authz/routeGuard.ts`.

Основна путања: `/api/tools/agent-bridge/`

| Метод               | Пут                                            | Опис                                                                                                                           |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| GET                 | `/api/tools/agent-bridge/state`                | Глобално стање сервера + по агенту detection/status                                                                            |
| GET                 | `/api/tools/agent-bridge/agents`               | Наведите регистроване агенте (ид, име, домаћини, одрживост, стање)                                                             |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Стање једног агента (таргет цонфиг + детецтион + ускладиштено стање)                                                           |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Ажурирајте `setup_completed` за агента                                                                                         |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Покрени сонду за детекцију агента (`installed`, `version?`, `path?`)                                                           |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS за агента (`{enabled: boolean}`)                                                                            |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Пресликавање модела за агента                                                                                                  |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Замените мапирања модела                                                                                                       |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Врати подразумевано: опозовите лажирање DNS овог агента, обришите његова мапирања, ресетујте његово стање (погледајте §3.6)    |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart сервер (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                              |
| GET                 | `/api/tools/agent-bridge/cert`                 | Статус сертификата (`exists`, `trusted`, `path`)                                                                               |
| POST                | `/api/tools/agent-bridge/cert`                 | Верујте (инсталирајте) MITM роот CA                                                                                            |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Не верујте (уклоните) MITM корен CA — идемпотент (погледајте §3.6)                                                             |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Регенеришите активни сертификат без промене модела сертификата (застарели лист или роот-ЦА ротација — погледајте §3.1)         |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Стримујте активни PEM сертификат за преузимање (`ca.crt` под роот-ЦА моделом, `server.crt` на легаци-леаф инсталацији)         |
| GET                 | `/api/tools/agent-bridge/bypass`               | Листа заобилазних образаца (`default` + `user`)                                                                                |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Замените кориснички дефинисане обилазнице на велико; сервер их чита када се покрене                                            |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Уклоните један кориснички дефинисани образац заобилажења                                                                       |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Самотестирање цевовода за снимање (видети §3.6)                                                                                |
| POST                | `/api/tools/agent-bridge/repair`               | Поништи стање система MITM без родитеља (погледајте §3.6)                                                                      |
| GET                 | `/api/tools/agent-bridge/config`               | Извези преносиву конфигурацију JSON (видети §3.7)                                                                              |
| POST                | `/api/tools/agent-bridge/config`               | Увезите преносиву конфигурацију JSON (погледајте §3.7)                                                                         |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Конфигуришите узводну CA путању                                                                                                |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Потврдите + постоји узводно CA путања                                                                                          |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Само валидација (суво покретање) узводна CA путања — не постоји                                                                |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY транспарентно-дешифровање режим снимања — види `docs/security/MITM-TPROXY-DECRYPT.md` (гит; није компајлиран у `/docs`) |

Пуне OpenAPI шеме: `docs/openapi.yaml` → ознака `AgentBridge`.

---

## §8 Мапа пута

### Трае истрага

Трае је релативно нов AI помоћник за кодирање. Пре имплементације руковаоца:

1. Идентификујте binary/extension у VS Цоде / JetBrains тржиштима или као самосталну апликацију
2. Снимите саобраћај помоћу митмпроки-а да бисте открили API хостове и облике крајњих тачака
3. Одредите механизам аутентификације
4. Процените go/no-go на основу TOS и API могућности откривања

Док се истрага не заврши, Трае картица на контролној табли приказује значку „Истраживање“ са везом „Пријави одрживост“. Стуб руковаоца у `src/mitm/handlers/trae.ts` избацује структурирану `Not yet implemented` грешку.

### Заостали агенти (MITM је потребан — без прилагођене базе URL подршке)

Следећи алати не подржавају прилагођену базу URLs у својим тренутним верзијама, што чини MITM јединим путем за пресретање. Процена одрживости је на чекању:

- **Windsurf** (Codeium/Cognition)
- **Амп** (Соурцеграпх)
- **Amazon К / Kiro CLI** (AWS Бедроцк — одвојен од Kiro IDE)
- **Цоворк** (Anthropic десктоп)

Напомена: GitHub Copilot CLI ≥ в1.0.19 подржава `COPILOT_PROVIDER_BASE_URL` — користити директну конфигурацију уместо MITM за ту алатку.
