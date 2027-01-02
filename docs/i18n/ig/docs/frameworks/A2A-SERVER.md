# OmniRoute A2A Server Documentation (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-to-Agent Protocol v0.3 — OmniRoute dịka onye nnọchi anya nwere ọgụgụ isi maka ịhọrọ ụzọ

Ụdị njikọ A2A nwere akụkụ abụọ:

- **JSON-RPC 2.0** na `POST /a2a` (ebe ntinye izizi, nke akọwapụtara na `src/app/a2a/route.ts`).
- **REST** n'okpuru `/api/a2a/*` maka dashboard na ngwa ọrụ (ọnọdụ, ndepụta ọrụ, ịkagbu).

A na-eji `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, TTL ndabara nke nkeji 5) esochi ọrụ. A na-ezigara nka ndị njikwa kwesịrị ekwesị site na `A2A_SKILL_HANDLERS` dị na `src/lib/a2a/taskExecution.ts`.

## Ịchọpụta Onye Nnọchi Anya

```bash
curl http://localhost:20128/.well-known/agent.json
```

Ọ na-eweghachi Kaadị Onye Nnọchi Anya nke na-akọwa ikike, nka, na ihe nyocha njirimara OmniRoute chọrọ.

A na-enweta mpaghara `version` nke Kaadị Onye Nnọchi Anya site na `process.env.npm_package_version` (lee `src/app/.well-known/agent.json/route.ts:13`), ya mere ọ na-emekọrịta onwe ya na `package.json` mgbe ọ bụla e wepụtara ụdị ọhụrụ.

---

## Nnyocha Njirimara

Arịrịọ `/a2a` niile chọrọ igodo API site na nkụnyeisi `Authorization`:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Ọ bụrụ na ahazighị igodo API ọ bụla na sava ahụ, a ga-agafe nyocha njirimara.

## Ịgbalite

A na-achịkwa A2A site na mgba ọkụ **Endpoints → A2A**, ma agbanyụrụ ya na ndabara. Mgbe agbanyụrụ ya,
`GET /api/a2a/status` na-akọ `status: "disabled"` na `online: false`; oku JSON-RPC gaa na
`POST /a2a` na-eweghachi HTTP 503 tinyere koodu njehie JSON-RPC `-32000`.

---

## Ụzọ JSON-RPC 2.0

### `message/send` — Mmegbu

Na-eziga ozi na nka ma chere nzaghachi zuru oke.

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

Maka `smart-routing`, `metadata.combo` bụ mkpochapụ doro anya nke `metadata.model` maka arịrịọ ọnụ ụzọ ámá; ezipu ya dika ezi `model`, obughi dika ubi `x-combo` JSON eleghara anya. Igodo API-ụzọ nkịtị yana ikike nke ebumnuche ọ bụla ka na-emetụta. Ajụjụ ngwakọta na-adịghị mma ma ọ bụ nke efu.

Nsonaazụ na-ekpughe `requested_combo` (ebumnobi onye na-akpọ oku), `dispatched_model` (arịrịọ ọnụ ụzọ ámá n'ezie), `response_model` (nzaghachi ọnụ ụzọ) na `confirmed_combo`. Ogige ikpeazụ bụ `null` belụsọ ma ọnụ ụzọ ámá ahụ achọpụtara ngwakọta nke ọma. mkpebi A2A na-edekọ mmezu njirimara naanị na ngwakọta akwadoro, na-ejigide arịrịọ ekwenyeghi dị ka `requestedCombo`.

**Azịza ya:**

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

#### Ụdị anaghị egbochi — `configuration.returnImmediately`

`message/send` chere nka na ndabara. Site na `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; proto aha `return_immediately` na-anabatakwa), azịza ya na-abịaghachi ozugbo emepụtara ọrụ ahụ, ebe nka na-aga n'ihu. Soro ọrụ ahụ na `tasks/get` ruo mgbe ọnọdụ ya bụ `completed` (ihe ndị ahụ dị na ọrụ ahụ), `failed` (nkà na-adaba na-ahapụ otu `error` artifact na-ebu ozi ahụ; ọrụ nke na-agafe TTL ya nwere usoro `artifacts` efu na ntinye `events` ikpeazụ ya na-ebu ozi, `Task expired` ma ọ bụ `TTL expired`) ma ọ bụ `cancelled`. A naghị echekwa nsonaazụ nka `metadata` (maka `smart-routing`: nkọwa ntụgharị, envelopu ọnụ ahịa, mkpebi amụma) n'ọrụ a: `tasks/get` na-eweghachi ihe ndị ahụ, na naanị nzaghachi mgbochi ma ọ bụ iyi na-ebu metadata ahụ.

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

**Azịza ya:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

A na-akpọ `SendMessage`, otu arịrịọ ahụ na-aza `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. Onye ahịa A2A 1.0 wee soro ọrụ a na `GetTask` wee kwụsị ya na `CancelTask`.

Otu ọrụ na-adị ndụ nkeji 5: onye ka na-agba ọsọ mgbe TTL gwụchara bụ akara `failed`. Nkà `smart-routing` na-ejikọtakwa oku elu ya, 30 s na ndabara; tọọ `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` maka arịrịọ ogologo oge.

### `message/stream` — SSE Streaming

Otu dị ka `message/send` mana ọ na-eweghachi ihe omume ezitere nke sava maka mgbasa ozi ozugbo.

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

**SSE omume:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Ọnọdụ ọrụ ajụjụ

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

Aha A2A 1.0 bụ `GetTask`, ya na ọrụ dị na `params.id`. Ihe si na ya pụta bụ ọrụ ahụ n'onwe ya, na-enweghị ihe mkpuchi `task` : steeti dị na `status.state` (`"TASK_STATE_COMPLETED"`), ederede nke ọrụ arụchara na `artifacts` na `status.message`, na ọrụ dara ada na-ekwu ihe kpatara na `status.message`.

### `tasks/cancel` — Kagbuo ọrụ

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

Aha A2A 1.0 bụ `CancelTask`. Ọ na-eweghachi ọrụ ahụ ka `GetTask` si eme, yana steeti `"TASK_STATE_CANCELED"`.

---

## Nka dị

OmniRoute ekpughere nka A2A 6 etinyere na `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Modul nka ọ bụla bi na `src/lib/a2a/skills/`.

| Nkà                    | ID                   | Nkọwa                                                                                                                                    | Tags                    | Ihe atụ                                      |
| :--------------------- | :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- | :---------------------- | :------------------------------------------- |
| Smart Routing          | `smart-routing`      | Na-emegharị ngwa ngwa site na provider/combo kacha mma na-eji OmniRoute's combo engine + scoreing                                        | ụzọ, ndị na-eweta       | "Jigharịa ngwa ngwa a site na ụdị kacha mma" |
| Njikwa oke             | `quota-management`   | Akụkọ kwa onye na-eweta oke steeti, na-enyere ndị na-akpọ oku aka ikpebi mgbe ha ga- throttle/switch                                     | oke, ndị na-eweta       | "Lelee oke maka anthropic"                   |
| Nchọpụta onye na-eweta | `provider-discovery` | Na-edepụta ndị na-eweta arụnyere nwere ikike, ọkọlọtọ ọkwa efu, ọkwa OAuth                                                               | ndị na-enye, nchọpụta   | "Olee ndị na-enye ọrụ dị?"                   |
| Nyocha ọnụahịa         | `cost-analysis`      | Atụmatụ ọnụ ahịa request/conversation nyere katalọgụ + ojiji na nso nso a                                                                | ego, ojiji              | "Tinye ọnụ ahịa mkparịta ụka a"              |
| Akụkọ ahụike           | `health-report`      | Na-achịkọta ihe mgbaji sekit, nkwụsịtụ, ọnọdụ mkpọchi maka onye na-eweta ya                                                              | ahụike, resilience      | "Gosi ọkwa ahụike nke ndị niile na-enye ya"  |
| Ike ndepụta            | `list-capabilities`  | weghachite katalọgụ Skills Agent Skills 45 (23 API + 21 CLI + 1 config) dị ka tebụl akara nwere SKILL.md URLs raw maka ịgbanye okirikiri | katalọgụ, nchọpụta, nkà | "Depụta ikike OmniRoute niile"               |

> Ekwesịrị idowe Kaadị Agent ka ọ dabara na katalọgụ ndị na-eweta 590 dị ndụ; Ọnụọgụ ndị na-eweta na free/no-auth metadata sitere na ndekọ oge ojiri gaa.

### `list-capabilities` Skill nkọwa

Nkà `list-capabilities` bara uru karịsịa maka ndị nnọchi anya mpụga chọrọ ịchọpụta ihe OmniRoute na-ekpughe tupu izipu oku API. Ọ na-eweghachite ihe arụrụ arụ tebụl akara akara ahaziri ahazi:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Ahịrị ọ bụla gụnyere kọlụm `rawUrl` ka ndị nnọchi anya wee nweta SKILL.md zuru ezu ozugbo. Mpaghara `metadata.totalSkills` na-egosipụta nha katalọgụ (45 taa). Mmejuputa: `src/lib/a2a/skills/listCapabilities.ts`. Hụkwa [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API ( inyeaka)

JSON-RPC njedebe `/a2a` bụ ebe ntinye A2A nke canonical. Ebe njedebe REST dị n'okpuru na-enye ohere inyeaka maka dashboards na ngwá ọrụ mpụga:

| Ebe njedebe                  | Usoro | Nkọwa                                                                 | Auth                                                                                                          |
| :--------------------------- | :---- | :-------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| `/api/a2a/status`            | GET   | Ọkwa nkesa, nka edebanyere aha                                        | (ọha)                                                                                                         |
| `/api/a2a/tasks`             | GET   | Jiri nzacha depụta ọrụ                                                | njikwa ma ọ bụ igodo API (lee n'okpuru)                                                                       |
| `/api/a2a/tasks/[id]`        | GET   | Nweta ọrụ site na ID                                                  | njikwa ma ọ bụ igodo API (lee n'okpuru)                                                                       |
| `/api/a2a/tasks/[id]/cancel` | POST  | Kagbuo ọrụ ịgba ọsọ                                                   | njikwa ma ọ bụ igodo API (lee n'okpuru)                                                                       |
| `/.well-known/agent.json`    | GET   | Kaadị onye nnọchi anya (nchọpụta A2A )                                | (ọha, nke echekwara 3600s)                                                                                    |
| `/api/a2a/tasks`             | POST  | Ndị nnọchi anya mbata na ụgbọ mmiri OmniConductor (Conductor PRD RF5) | dị ka `GET`, gbakwunyere `OMNIROUTE_API_KEY` ma ọ bụrụ na edobere mgbe `REQUIRE_API_KEY` na-apụ; `a2aEnabled` |

Onye na-agafe na ụzọ `/api/a2a/tasks*` dabere na nbanye na ntọala API:

- `requireLogin=true` (ndabara): middleware na-anabata naanị nzere njikwa (nnọkọ dashboard, igodo `manage` -scope API, akara ohere `oma_` ) na `OMNIROUTE_API_KEY`. Igodo ntinye aka dị larịị na-enweta `403`. Na nkụnye eji isi `Authorization` nke etiti na-ewe naanị `OMNIROUTE_API_KEY` ka `Bearer <key>`; igodo efu ma ọ bụ taabụ mgbe `Bearer` nwetara `401`.
- `requireLogin=false`, ma ọ bụ windo loopback tupu ịbanye: na `REQUIRE_API_KEY=true` ọ bụla igodo OmniRoute API ma ọ bụ nzere njikwa na-anabata ma ndị na-akpọ aha na-enweta `401`; na `REQUIRE_API_KEY` kwụsịrị ụzọ ahụ emeghere.
- `POST /api/a2a/tasks` chọkwara `OMNIROUTE_API_KEY` na nkụnye eji isi `Authorization` mgbe agbanwere mgbanwe ahụ ma gbanyụọ `REQUIRE_API_KEY`. nkụnye eji isi mee ndị ọzọ, dị ka `x-api-key`, anaghị agụta ebe ahụ. Na nbanye ma ọ bụ tupu ịbanye igodo na-agafe na ma ọ bụ na-enweghị prefix `Bearer` ; na nbanye, naanị `Bearer <key>` na-agafe n'etiti ngwa.

Ebe achọrọ nzere, akara `read` -scope `oma_` na-arụ ọrụ naanị maka `GET`.

**Ndị nnọchi anya mbata (`POST /api/a2a/tasks`):** Ndị nnọchi anya A2A dị na mpụga na-enyefe ọrụ nzuzo n'ụgbọ mmiri OmniConductor site na OmniRoute. Ahụ: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — naanị nkà ndị na-eduzi ụgbọ mmiri (ndị mara ọkwa na Kaadị Agent) bụ ndị a na-enyefe; achọrọ `metadata.conductor.repo.url` (ụgbọ mmiri na-arụ ọrụ na git repos). Ụzọ a na-atụgharị gaa na `POST /v1/tasks` hub site na iji ihe nkesa-n'akụkụ `CONDUCTOR_ORCHESTRATOR_TOKEN` (fallback `CONDUCTOR_HUB_TOKEN`) wee laghachi `201 { conductor_task_id, state: "submitted" }`; Ọnọdụ ọrụ na-alaghachi azụ site na enyo SSE→A2A (RF1) a na-ahụkwa ya site na `GET /api/a2a/tasks?skill=conductor`.

---

## Na-agbakwunye nka Ọhụrụ

1. **Mepụta faịlụ nka:** `src/lib/a2a/skills/<your-skill>.ts`

   Bupụ ọrụ async `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Soro udi nke nka dị dị ka `smartRouting.ts`. Ọ bụrụ na nka na-akpọ azụ n'ime OmniRoute n'elu HTTP, wulite nkụnye eji isi mee ya na `buildSelfLoopHeaders(caller)` sitere na `src/lib/a2a/selfLoopAuth.ts` ka oku na-eji igodo A2A na-akpọ oku, ọ bụghị `OMNIROUTE_API_KEY`, wee nyefee `redirect: "error"` gaa `fetch` yabụ redirect agaghị enweta igodo ahụ. Onye inyeaka na-ewu naanị nkụnye eji isi mee; nkà ọ bụla na-esetịpụ iwu redirect n'onwe ya. Ọ na-atụba `UnsafeSelfLoopTargetError` kama itinye mkpịsị ugodi mgbe ntọala URL edoziri dị larịị http na mpụga netwọkụ nkeonwe (loopback, akpa ma ọ bụ aha ọrụ, na adreesị nkeonwe dị mma) ma ọ bụ na-ejide nzere, yabụ nka nke na-eloda oku a jụrụ ajụ ga-atụgharịrịrị njehie ahụ.

2. **Onye njikwa aha:** na `src/lib/a2a/taskExecution.ts`, tinye ntinye na `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Gosipụta na Kaadị Agent:** na `src/lib/a2a/agentCardMetadata.ts` (nke `/.well-known/agent.json` na `/.well-known/agent-card.json` kesara), tinye n'usoro `skills` :

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Dee ule:** `tests/unit/a2a-<your-skill>.test.ts`. Na-ekpuchi ụzọ obi ụtọ + ụzọ njehie.

5. **Akwụkwọ** nka ọhụrụ dị na tebụl `Available Skills` faịlụ a.

---

## TTL nke Ọrụ

Ọrụ na-ekubi ume mgbe `ttlMinutes` gachara (ndabara bụ nkeji 5) — a na-ahazi nke a n'ime constructor `A2ATaskManager` dị na `src/lib/a2a/taskManager.ts:82`. Iji hazie ya dịka ịchọrọ, mee fork nke instantiation `A2ATaskManager` ma nyefee uru ọzọ (dịka ọmụmaatụ, `new A2ATaskManager(15)` maka TTL nke nkeji 15). Interval na-arụ ọrụ n'azụ na-ekpochapụ ọrụ ndị kubiela ume kwa sekọnd 60.

---

## Usoro Ndụ Ọrụ

```
submitted → working → completed
                    → failed
                    → cancelled
```

- Ọrụ na-ekubi ume mgbe nkeji 5 gachara na ndabara (lee [TTL nke Ọrụ](#task-ttl))
- Ọnọdụ ikpeazụ: `completed`, `failed`, `cancelled`
- Ndekọ ihe omume na-edekọ mgbanwe ọnọdụ ọ bụla

---

## Koodu Njehie

| Koodu  | Ihe ọ pụtara                         |
| :----- | :----------------------------------- |
| -32700 | Njehie parsing (JSON na-adịghị irè)  |
| -32600 | Arịrịọ na-adịghị irè / Enweghị ikike |
| -32601 | Ahụghị method ma ọ bụ skill          |
| -32602 | Params na-adịghị irè                 |
| -32603 | Njehie dị n'ime                      |
| -32000 | Agbanyụrụ endpoint A2A               |

---

## Ihe atụ njikọta

### Python (arịrịọ)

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

### TypeScript (butere)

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
