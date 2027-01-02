# OmniRoute A2A Server Documentation (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Itifaki ya Agent-to-Agent v0.3 — OmniRoute kama wakala mahiri wa uelekezaji

Kiolesura cha A2A kina pande mbili:

- **JSON-RPC 2.0** katika `POST /a2a` (sehemu rasmi ya kuingilia, iliyofafanuliwa katika `src/app/a2a/route.ts`).
- **REST** chini ya `/api/a2a/*` kwa ajili ya dashibodi na zana (hali, orodha ya kazi, kughairi).

Kazi hufuatiliwa na `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, TTL chaguomsingi ya dakika 5). Ujuzi husambazwa kupitia `A2A_SKILL_HANDLERS` katika `src/lib/a2a/taskExecution.ts`.

## Ugunduzi wa Wakala

```bash
curl http://localhost:20128/.well-known/agent.json
```

Hurejesha Kadi ya Wakala inayoeleza uwezo, ujuzi na mahitaji ya uthibitishaji ya OmniRoute.

Sehemu ya `version` ya Kadi ya Wakala hupata thamani kutoka `process.env.npm_package_version` (angalia `src/app/.well-known/agent.json/route.ts:13`), hivyo huendelea kusawazishwa kiotomatiki na `package.json` katika kila toleo.

---

## Uthibitishaji

Maombi yote ya `/a2a` yanahitaji ufunguo wa API kupitia kichwa cha `Authorization`:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Ikiwa hakuna ufunguo wa API uliosanidiwa kwenye seva, uthibitishaji hurukwa.

## Uwezeshaji

A2A inadhibitiwa na kigeuzi cha **Endpoints → A2A** na imezimwa kwa chaguomsingi. Inapokuwa imezimwa,
`GET /api/a2a/status` huripoti `status: "disabled"` na `online: false`; miito ya JSON-RPC kwenda
`POST /a2a` hurejesha HTTP 503 ikiwa na msimbo wa hitilafu wa JSON-RPC `-32000`.

---

## Mbinu za JSON-RPC 2.0

### `message/send` — Utekelezaji wa Usawazishaji

Hutuma ujumbe kwa ujuzi na kusubiri jibu kamili.

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/send",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Write a hello world in Python"}],
      "metadata": {"model": "auto", "combo": "fast-coding"}
    }
  }'
```

Kwa `smart-routing`, `metadata.combo` ni ubatilishaji wa wazi wa `metadata.model` kwa ombi la lango; inatumwa kama `model` halisi, sio kama uwanja wa `x-combo` JSON uliopuuzwa. Ufunguo wa kawaida wa API wa lango na uidhinishaji wa kila lengwa bado unatumika. Mchanganyiko batili au tupu umekataliwa.

Matokeo yake yanafichua `requested_combo` (nia ya mpigaji simu), `dispatched_model` (ombi halisi la lango), `response_model` (majibu ya lango) na `confirmed_combo`. Sehemu ya mwisho ni `null` isipokuwa lango litambue mseto kwa uwazi. A2A kumbukumbu za uamuzi zinahusisha utekelezaji tu kwa mchanganyiko uliothibitishwa, na kubakiza ombi ambalo halijathibitishwa kama `requestedCombo`.

**Jibu:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": {
    "task": { "id": "uuid", "state": "completed" },
    "artifacts": [{ "type": "text", "content": "..." }],
    "metadata": {
      "routing_explanation": "Selected claude-sonnet via provider \"anthropic\" (latency: 1200ms, cost: $0.003)",
      "requested_combo": "fast-coding",
      "confirmed_combo": null,
      "dispatched_model": "fast-coding",
      "response_model": "claude-sonnet",
      "cost_envelope": { "estimated": 0.005, "actual": 0.003, "currency": "USD" },
      "resilience_trace": [
        { "event": "primary_selected", "provider": "anthropic", "timestamp": "..." }
      ],
      "policy_verdict": { "allowed": true, "reason": "within budget and quota limits" }
    }
  }
}
```

#### Hali ya kutozuia — `configuration.returnImmediately`

`message/send` inasubiri ujuzi kwa chaguo-msingi. Na `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; jina la proto `return_immediately` linakubaliwa pia), jibu hurejea mara tu kazi inapoundwa, huku ujuzi ukiendelea kufanya kazi. Fuata kazi na `tasks/get` hadi hali yake iwe `completed` (vitu vya kale viko kwenye kazi), `failed` (ustadi ambao haufaulu huacha vizalia vya `error` moja vinavyobeba ujumbe; kazi ambayo huishi zaidi ya TTL yake ina safu `artifacts` tupu na ingizo lake la mwisho `events` hubeba ujumbe, `Task expired` au `TTL expired` `cancelled` Matokeo ya ujuzi `metadata` (kwa `smart-routing`: maelezo ya uelekezaji, bahasha ya gharama, uamuzi wa sera) hayahifadhiwi kwenye kazi: `tasks/get` hurejesha vizalia vya programu, na ni jibu la kuzuia pekee au mtiririko hubeba metadata hiyo.

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/send",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Write a long report"}],
      "configuration": {"returnImmediately": true}
    }
  }'
```

**Jibu:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

Inaitwa `SendMessage`, ombi hilo hilo linajibu `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. Mteja wa A2A 1.0 kisha hufuata kazi na `GetTask` na kuisimamisha kwa `CancelTask`.

Jukumu hudumu dakika 5: moja bado inaendelea wakati TTL yake inaisha imeandikwa `failed`. Ujuzi `smart-routing` pia hufunga simu yake ya juu, 30 s kwa chaguo-msingi; weka `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` kwa maombi marefu.

### Utiririshaji wa `message/stream` — SSE

Sawa na `message/send` lakini hurejesha Matukio Iliyotumwa na Seva kwa utiririshaji wa wakati halisi.

```bash
curl -N -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/stream",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Explain quantum computing"}]
    }
  }'
```

**Matukio SSE :**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Hali ya Kazi ya Hoji

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

Jina A2A 1.0 ni `GetTask`, na kazi katika `params.id`. Matokeo yake ni kazi yenyewe, bila kanga `task` : hali iko katika `status.state` (`"TASK_STATE_COMPLETED"`), maandishi ya kazi iliyokamilika ni `artifacts` na katika `status.message`, na kazi iliyoshindwa inasema kwa nini katika `status.message`.

### `tasks/cancel` — Ghairi Kazi

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

Jina la A2A 1.0 ni `CancelTask`. Inarudisha kazi jinsi `GetTask` inavyofanya, na hali `"TASK_STATE_CANCELED"`.

---

## Ujuzi Uliopo

OmniRoute inafichua ujuzi wa A2A 6 unaotumia waya katika `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Kila moduli ya ujuzi inaishi `src/lib/a2a/skills/`.

| Ujuzi                   | ID                   | Maelezo                                                                                                                                                               | Lebo                      | Mifano                                           |
| :---------------------- | :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------ | :----------------------------------------------- |
| Smart Routing           | `smart-routing`      | Hupitisha onyesho kupitia provider/combo mojawapo kwa kutumia injini ya mchanganyiko ya OmniRoute+ kufunga                                                            | uelekezaji, watoa huduma  | "Elekeza onyesho hili kupitia mtindo bora zaidi" |
| Usimamizi wa Kiwango    | `quota-management`   | Ripoti hali ya upendeleo kwa kila mtoaji huduma, huwasaidia wapigaji kuamua wakati wa throttle/switch                                                                 | upendeleo, watoa huduma   | "Angalia mgawo wa anthropic"                     |
| Ugunduzi wa Mtoa Huduma | `provider-discovery` | Inaorodhesha watoa huduma waliosakinishwa wenye uwezo, bendera za daraja la bure, hali ya OAuth                                                                       | watoa huduma, ugunduzi    | "Ni watoa huduma gani wanapatikana?"             |
| Uchambuzi wa Gharama    | `cost-analysis`      | Makadirio ya gharama ya request/conversation kutokana na katalogi + matumizi ya hivi majuzi                                                                           | gharama, matumizi         | "Kadiria gharama ya mazungumzo haya"             |
| Ripoti ya Afya          | `health-report`      | Hukusanya kikatiza mzunguko, hali tulivu, hali ya kufunga kwa kila mtoa huduma                                                                                        | afya, uvumilivu           | "Onyesha hali ya afya ya watoa huduma wote"      |
| Orodha ya Uwezo         | `list-capabilities`  | Hurejesha katalogi kamili ya Ujuzi wa Wakala yenye viingilio 45 (23 API + 21 CLI + 1 usanidi) kama jedwali la alama iliyo na SKILL.md URLs ghafi ya kudunga muktadha. | katalogi, ugunduzi, ujuzi | "Orodhesha uwezo wote OmniRoute "                |

> Kadi ya Wakala inapaswa kuwekwa kulingana na orodha ya moja kwa moja ya watoa huduma 590; hesabu za watoa huduma na metadata free/no-auth hutolewa kutoka kwa sajili ya wakati wa utekelezaji.

### `list-capabilities` Maelezo ya Ujuzi

Ustadi wa `list-capabilities` ni muhimu sana kwa mawakala wa nje ambao wanahitaji kugundua kile OmniRoute inafichua kabla ya kutuma simu API. Inarudisha bandia ya jedwali la alama iliyopangwa:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Kila safu inajumuisha safu wima `rawUrl` ili mawakala waweze kuleta SKILL.md kamili mara moja. Sehemu `metadata.totalSkills` inaakisi ukubwa wa katalogi (45 leo). Utekelezaji: `src/lib/a2a/skills/listCapabilities.ts`. Tazama pia [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (msaidizi)

Sehemu ya mwisho ya JSON-RPC `/a2a` ndio sehemu ya kisheria A2A ya kuingilia. Miisho ya REST hapa chini hutoa ufikiaji msaidizi wa dashibodi na zana za nje:

| Mwisho                       | Mbinu | Maelezo                                                    | Auth                                                                                                        |
| :--------------------------- | :---- | :--------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET   | Hali ya seva, ujuzi uliosajiliwa                           | (umma)                                                                                                      |
| `/api/a2a/tasks`             | GET   | Orodhesha kazi na vichungi                                 | usimamizi au ufunguo wa API (tazama hapa chini)                                                             |
| `/api/a2a/tasks/[id]`        | GET   | Pata kazi kwa ID                                           | usimamizi au ufunguo wa API (tazama hapa chini)                                                             |
| `/api/a2a/tasks/[id]/cancel` | POST  | Ghairi kazi inayoendeshwa                                  | usimamizi au ufunguo wa API (tazama hapa chini)                                                             |
| `/.well-known/agent.json`    | GET   | Kadi ya Wakala ( ugunduzi wa A2A )                         | (ya umma, iliyohifadhiwa 3600s)                                                                             |
| `/api/a2a/tasks`             | POST  | Ujumbe unaoingia kwa meli OmniConductor (Kondakta PRD RF5) | sawa na `GET`, pamoja na `OMNIROUTE_API_KEY` ikiwa imewekwa wakati `REQUIRE_API_KEY` imezimwa; `a2aEnabled` |

Nani hupitia njia za `/api/a2a/tasks*` inategemea kuingia na mipangilio ya ufunguo wa API:

- `requireLogin=true` (chaguo-msingi): kifaa cha kati hukubali tu stakabadhi za usimamizi (kipindi cha dashibodi, kitufe cha `manage` -scope API, tokeni ya ufikiaji `oma_` ) na `OMNIROUTE_API_KEY`. Kitufe cha uelekezaji wazi kinapata `403`. Katika kichwa cha `Authorization` kifaa cha kati huchukua `OMNIROUTE_API_KEY` kama `Bearer <key>` tu; kitufe kilicho wazi au kichupo baada ya `Bearer` kupata `401`.
- `requireLogin=false`, au kidirisha cha nyuma kabla ya kuingia: kwa `REQUIRE_API_KEY=true` kitufe chochote halali OmniRoute API au kitambulisho cha usimamizi kinakubaliwa na wapigaji simu wasiojulikana wanapata `401`; na `REQUIRE_API_KEY` nje njia ziko wazi.
- `POST /api/a2a/tasks` pia inahitaji `OMNIROUTE_API_KEY` kwenye kichwa cha `Authorization` wakati utofauti huo umewekwa na `REQUIRE_API_KEY` imezimwa. Vichwa vingine, kama vile `x-api-key`, havihesabiki hapo. Ukizima kuingia au kabla ya kuingia, ufunguo hupita na au bila kiambishi awali `Bearer` ; ikiwa umewasha kuingia, ni `Bearer <key>` pekee hupita katikati.

Pale ambapo kitambulisho kinahitajika, tokeni ya `read` -scope `oma_` inafanya kazi kwa `GET` pekee .

**Ujumbe wa Kondakta anayeingia (`POST /api/a2a/tasks`):** mawakala wa A2A wa nje hukabidhi kazi ya uandishi kwa meli OmniConductor kupitia OmniRoute. Mwili: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — ujuzi wa meli za Kondakta pekee (zilizotangazwa kwenye Kadi ya Wakala) ndizo zinazoweza kukabidhiwa; `metadata.conductor.repo.url` inahitajika (meli inafanya kazi kwenye git repos). Njia hutafsiriwa hadi `POST /v1/tasks` ya kitovu kwa kutumia `CONDUCTOR_ORCHESTRATOR_TOKEN` ya upande wa seva (fallback `CONDUCTOR_HUB_TOKEN`) na kurudisha `201 { conductor_task_id, state: "submitted" }`; hali ya kazi inarudi nyuma kupitia kioo cha SSE→A2A (RF1) na huonekana kupitia `GET /api/a2a/tasks?skill=conductor`.

---

## Kuongeza Ustadi Mpya

1. **Unda faili ya ujuzi:** `src/lib/a2a/skills/<your-skill>.ts`

   Hamisha kitendakazi cha async `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Fuata umbo la ujuzi uliopo kama vile `smartRouting.ts`. Ustadi ukijirudia OmniRoute juu ya HTTP, jenga vichwa na `buildSelfLoopHeaders(caller)` kutoka `src/lib/a2a/selfLoopAuth.ts` ili simu iendeshe kwa ufunguo wa mpigaji A2A, sio `OMNIROUTE_API_KEY`, na upitishe `redirect: "error"` hadi `fetch` ili uelekezaji upya usipate ufunguo. Msaidizi hujenga vichwa vya habari tu; kila ujuzi huweka sera ya kuelekeza kwingine yenyewe. Hutupa `UnsafeSelfLoopTargetError` badala ya kuambatisha ufunguo wakati msingi uliotatuliwa URL ukiwa wazi http nje ya mtandao wa kibinafsi (loopback, kontena au jina la huduma, na anwani za kibinafsi ni sawa) au inashikilia vitambulisho, kwa hivyo ujuzi unaomeza simu zilizokataliwa lazima ubatilishe hitilafu hiyo.

2. **Kidhibiti cha usajili:** katika `src/lib/a2a/taskExecution.ts`, ongeza kiingilio kwa `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Onyesha katika Kadi ya Wakala:** katika `src/lib/a2a/agentCardMetadata.ts` (iliyoshirikiwa na `/.well-known/agent.json` na `/.well-known/agent-card.json`), weka safu `skills` :

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Andika majaribio:** `tests/unit/a2a-<your-skill>.test.ts`. Funika njia ya kufurahisha + njia ya makosa.

5. **Hati** ujuzi mpya katika jedwali `Available Skills` la faili hii.

---

## TTL ya Jukumu

Majukumu huisha baada ya `ttlMinutes` (chaguo-msingi ni dakika 5) — iliyosanidiwa katika kijenzi cha `A2ATaskManager` kwenye `src/lib/a2a/taskManager.ts:82`. Ili kubinafsisha, tengeneza fork ya uanzishaji wa `A2ATaskManager` na upitishe thamani tofauti (kwa mfano, `new A2ATaskManager(15)` kwa TTL ya dakika 15). Kipindi cha chinichini hukagua na kuondoa majukumu yaliyokwisha kila sekunde 60.

---

## Mzunguko wa Maisha wa Jukumu

```
limewasilishwa → linafanyiwa kazi → limekamilika
                                     → limeshindwa
                                     → limeghairiwa
```

- Majukumu huisha baada ya dakika 5 kwa chaguo-msingi (angalia [TTL ya Jukumu](#task-ttl))
- Hali za mwisho: `completed`, `failed`, `cancelled`
- Kumbukumbu ya matukio hufuatilia kila badiliko la hali

---

## Misimbo ya Hitilafu

| Msimbo | Maana                                 |
| :----- | :------------------------------------ |
| -32700 | Hitilafu ya uchanganuzi (JSON batili) |
| -32600 | Ombi batili / Haijaidhinishwa         |
| -32601 | Mbinu au ujuzi haujapatikana          |
| -32602 | Vigezo batili                         |
| -32603 | Hitilafu ya ndani                     |
| -32000 | Endpoint ya A2A imezimwa              |

---

## Mifano ya Ujumuishaji

### Chatu (maombi)

```python
import requests

resp = requests.post("http://localhost:20128/a2a", json={
    "jsonrpc": "2.0", "id": "1",
    "method": "message/send",
    "params": {
        "skill": "smart-routing",
        "messages": [{"role": "user", "content": "Hello"}]
    }
}, headers={"Authorization": "Bearer YOUR_KEY"})

result = resp.json()["result"]
print(result["artifacts"][0]["content"])
print(result["metadata"]["routing_explanation"])
```

### TypeScript (chota)

```typescript
const resp = await fetch("http://localhost:20128/a2a", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer YOUR_KEY",
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: "1",
    method: "message/send",
    params: {
      skill: "smart-routing",
      messages: [{ role: "user", content: "Hello" }],
    },
  }),
});
const { result } = await resp.json();
console.log(result.metadata.routing_explanation);
```
