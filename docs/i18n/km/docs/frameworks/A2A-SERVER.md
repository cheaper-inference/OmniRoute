# OmniRoute A2A Server Documentation (ខ្មែរ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-to-Agent Protocol v0.3 — OmniRoute ជាភ្នាក់ងារកំណត់ផ្លូវឆ្លាតវៃ

ផ្ទៃប្រើប្រាស់ A2A មានពីរទម្រង់៖

- **JSON-RPC 2.0** នៅ `POST /a2a` (ចំណុចចូលចម្បង ដែលបានកំណត់នៅក្នុង `src/app/a2a/route.ts`)។
- **REST** នៅក្រោម `/api/a2a/*` សម្រាប់ផ្ទាំងគ្រប់គ្រង និងឧបករណ៍នានា (ស្ថានភាព បញ្ជីកិច្ចការ ការបោះបង់)។

កិច្ចការត្រូវបានតាមដានដោយ `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, TTL លំនាំដើមរយៈពេល 5 នាទី)។ ជំនាញត្រូវបានបញ្ជូនទៅដំណើរការតាមរយៈ `A2A_SKILL_HANDLERS` នៅក្នុង `src/lib/a2a/taskExecution.ts`។

## ការស្វែងរក Agent

```bash
curl http://localhost:20128/.well-known/agent.json
```

ត្រឡប់ Agent Card ដែលពិពណ៌នាអំពីសមត្ថភាព skills និងតម្រូវការផ្ទៀងផ្ទាត់អត្តសញ្ញាណរបស់ OmniRoute។

វាល `version` របស់ Agent Card ត្រូវបានយកពី `process.env.npm_package_version` (សូមមើល `src/app/.well-known/agent.json/route.ts:13`) ដូច្នេះវានឹងធ្វើសមកាលកម្មដោយស្វ័យប្រវត្តិជាមួយ `package.json` នៅរាល់ការចេញផ្សាយនីមួយៗ។

---

## ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ

រាល់សំណើ `/a2a` ទាំងអស់តម្រូវឱ្យមាន API key តាមរយៈ header `Authorization`៖

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

ប្រសិនបើមិនមាន API key ត្រូវបានកំណត់នៅលើម៉ាស៊ីនមេទេ ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណនឹងត្រូវបានរំលង។

## ការបើកដំណើរការ

A2A ត្រូវបានគ្រប់គ្រងដោយប៊ូតុងបិទបើក **Endpoints → A2A** ហើយត្រូវបានបិទតាមលំនាំដើម។ នៅពេលបិទ
`GET /api/a2a/status` រាយការណ៍ `status: "disabled"` និង `online: false`; ការហៅ JSON-RPC ទៅកាន់
`POST /a2a` ត្រឡប់ HTTP 503 ជាមួយលេខកូដកំហុស JSON-RPC `-32000`។

---

## វិធីសាស្រ្ត JSON-RPC 2.0

### `message/send` — ការប្រតិបត្តិសមកាលកម្ម

ផ្ញើសារទៅកាន់ជំនាញ ហើយរង់ចាំការឆ្លើយតបពេញលេញ។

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

សម្រាប់ `smart-routing`, `metadata.combo` គឺជាការបដិសេធយ៉ាងច្បាស់នៃ `metadata.model` សម្រាប់សំណើច្រកផ្លូវ។ វាត្រូវបានផ្ញើជា `model` ពិតប្រាកដ មិនមែនជាវាល `x-combo` JSON ដែលមិនអើពើទេ។ គន្លឹះ API ធម្មតារបស់ច្រកផ្លូវ និងការអនុញ្ញាតក្នុងមួយគោលដៅនៅតែអនុវត្ត។ បន្សំមិនត្រឹមត្រូវ ឬទទេត្រូវបានបដិសេធ។

លទ្ធផលបង្ហាញ `requested_combo` (ចេតនាអ្នកហៅចូល) `dispatched_model` (សំណើច្រកផ្លូវពិតប្រាកដ) `response_model` (ការឆ្លើយតបច្រកផ្លូវ) និង `confirmed_combo`។ វាលចុងក្រោយគឺ `null` លុះត្រាតែច្រកផ្លូវកំណត់អត្តសញ្ញាណបន្សំជាក់លាក់មួយ។ ការសម្រេចចិត្ត A2A កត់ត្រាការប្រតិបត្តិគុណលក្ខណៈចំពោះបន្សំដែលបានបញ្ជាក់ដោយរក្សាសំណើដែលមិនបានបញ្ជាក់ជា `requestedCombo`។

**ការឆ្លើយតប៖**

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

#### របៀបមិនទប់ស្កាត់ — `configuration.returnImmediately`

`message/send` រង់ចាំជំនាញតាមលំនាំដើម។ ជាមួយ `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; ឈ្មោះ proto `return_immediately` ក៏ត្រូវបានទទួលយកផងដែរ ) ការឆ្លើយតបនឹងត្រលប់មកវិញភ្លាមៗនៅពេលដែលកិច្ចការត្រូវបានបង្កើត ខណៈពេលដែលជំនាញនៅតែបន្តដំណើរការ។ អនុវត្តតាមភារកិច្ចជាមួយ `tasks/get` រហូតដល់ស្ថានភាពរបស់វា `completed` (វត្ថុបុរាណស្ថិតនៅលើកិច្ចការ) `failed` (ជំនាញដែលបរាជ័យទុកវត្ថុបុរាណ `error` មួយដែលផ្ទុកសារ កិច្ចការដែលលើសពី TTL របស់វាមានអារេ `artifacts` ទទេ ហើយធាតុ `events` ចុងក្រោយរបស់វាផ្ទុកសារ `Task expired` ឬ `TTL expired`) ឬ `cancelled`។ លទ្ធផលរបស់ជំនាញ `metadata` (សម្រាប់ `smart-routing`: ការពន្យល់អំពីផ្លូវ ស្រោមសំបុត្រតម្លៃ សាលក្រមគោលនយោបាយ) មិនត្រូវបានរក្សាទុកនៅលើកិច្ចការនោះទេ៖ `tasks/get` ត្រឡប់វត្ថុបុរាណ ហើយមានតែការឆ្លើយតបដែលរារាំង ឬស្ទ្រីមផ្ទុកទិន្នន័យមេតានោះ។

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

**ការឆ្លើយតប៖**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

ហៅថា `SendMessage` សំណើដូចគ្នាឆ្លើយ `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`។ ម៉ាស៊ីនភ្ញៀវ A2A 1.0 បន្ទាប់មកធ្វើតាមភារកិច្ចជាមួយ `GetTask` ហើយបញ្ឈប់វាដោយ `CancelTask`។

កិច្ចការមួយមានរយៈពេល 5 នាទី៖ មួយនៅតែដំណើរការនៅពេលដែល TTL របស់វាផុតកំណត់ត្រូវបានសម្គាល់ `failed`។ ជំនាញ `smart-routing` ក៏កំណត់ការហៅឡើងលើរបស់វាផងដែរ 30 s តាមលំនាំដើម។ កំណត់ `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` សម្រាប់សំណើយូរជាងនេះ។

### `message/stream` — SSE ស្ទ្រីម

ដូចគ្នានឹង `message/send` ប៉ុន្តែត្រឡប់ព្រឹត្តិការណ៍ Server-Sent សម្រាប់ការផ្សាយតាមពេលវេលាជាក់ស្តែង។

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

**ព្រឹត្តិការណ៍SSE ៖**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — ស្ថានភាពកិច្ចការសំណួរ

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

ឈ្មោះ A2A 1.0 គឺ `GetTask` ដែលមានភារកិច្ចនៅក្នុង `params.id`។ លទ្ធផលរបស់វាគឺភារកិច្ចដោយខ្លួនវាផ្ទាល់ ដោយគ្មានរុំ `task` ៖ ស្ថានភាពគឺនៅក្នុង `status.state` (`"TASK_STATE_COMPLETED"`) អត្ថបទនៃកិច្ចការដែលបានបញ្ចប់គឺនៅក្នុង `artifacts` និងនៅក្នុង `status.message` ហើយកិច្ចការដែលបរាជ័យនិយាយថាហេតុអ្វីបានជានៅក្នុង `status.message`។

### `tasks/cancel` — បោះបង់កិច្ចការមួយ។

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

ឈ្មោះ A2A 1.0 គឺ `CancelTask`។ វាត្រឡប់កិច្ចការដូចដែល `GetTask` ធ្វើ ជាមួយនឹងស្ថានភាព `"TASK_STATE_CANCELED"`។

---

## ជំនាញដែលមាន

OmniRoute លាតត្រដាងជំនាញ A2A ចំនួន 6 ដែលមានខ្សែនៅក្នុង `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`។ ម៉ូឌុលជំនាញនីមួយៗរស់នៅក្នុង `src/lib/a2a/skills/`។

| ជំនាញ               | ID                   | ការពិពណ៌នា                                                                                                               | ស្លាក                 | ឧទាហរណ៍                                |
| :----------------- | :------------------- | :--------------------------------------------------------------------------------------------------------------------- | :------------------- | :------------------------------------ |
| ផ្លូវឆ្លាតវៃ          | `smart-routing`      | បញ្ជូនការជម្រុញតាមរយៈ provider/combo ល្អបំផុតដោយប្រើម៉ាស៊ីនបន្សំរបស់ OmniRoute+ ពិន្ទុ                                                  | ផ្លូវ, អ្នកផ្តល់សេវា      | "នាំផ្លូវនេះតាមគំរូល្អបំផុត"                  |
| ការគ្រប់គ្រងកូតា       | `quota-management`   | របាយការណ៍តាមរដ្ឋកូតារបស់អ្នកផ្តល់សេវា ជួយអ្នកហៅទូរស័ព្ទសម្រេចចិត្តថាពេលណាត្រូវ throttle/switch                                          | កូតា អ្នកផ្តល់សេវា       | "ពិនិត្យកូតាសម្រាប់អនាធិបតេយ្យ"               |
| ការរកឃើញអ្នកផ្តល់សេវា | `provider-discovery` | រាយបញ្ជីអ្នកផ្តល់សេវាដែលបានដំឡើងដែលមានសមត្ថភាព ទង់ថ្នាក់ឥតគិតថ្លៃ ស្ថានភាព OAuth                                                    | អ្នកផ្តល់សេវា, ការរកឃើញ | "តើអ្នកផ្តល់សេវាអ្វីខ្លះ?"                  |
| ការវិភាគថ្លៃដើម      | `cost-analysis`      | តម្លៃប៉ាន់ស្មាននៃ request/conversation ដែលបានផ្តល់ឱ្យកាតាឡុក + ការប្រើប្រាស់ថ្មីៗ                                                   | ការចំណាយ, ការប្រើប្រាស់  | "តម្លៃប៉ាន់ស្មានសម្រាប់ការសន្ទនានេះ"         |
| របាយការណ៍សុខភាព      | `health-report`      | សរុបការបំបែកសៀគ្វី ការចុះត្រជាក់ ស្ថានភាពចាក់សោរក្នុងមួយអ្នកផ្តល់សេវា                                                                 | សុខភាព ភាពធន់          | "បង្ហាញស្ថានភាពសុខភាពរបស់អ្នកផ្តល់សេវាទាំងអស់" |
| បញ្ជីសមត្ថភាព         | `list-capabilities`  | ត្រឡប់កាតាឡុកជំនាញភ្នាក់ងារ 45 ធាតុពេញលេញ (23 API + 21 CLI + 1 config) ជាតារាង markdown ជាមួយ SKILL.md URLs ឆៅសម្រាប់ការបញ្ចូលបរិបទ | កាតាឡុក ការរកឃើញ ជំនាញ | "រាយបញ្ជីសមត្ថភាព OmniRoute ទាំងអស់"       |

> កាតភ្នាក់ងារគួរតែត្រូវបានរក្សាទុកឱ្យស្របតាមកាតាឡុកអ្នកផ្តល់សេវា 590 ផ្ទាល់។ ចំនួនអ្នកផ្តល់សេវា និងទិន្នន័យមេតា free/no-auth ត្រូវបានប្រភពចេញពីបញ្ជីឈ្មោះពេលដំណើរការ។

### `list-capabilities` លម្អិតជំនាញ

ជំនាញ `list-capabilities` មានប្រយោជន៍ជាពិសេសសម្រាប់ភ្នាក់ងារខាងក្រៅដែលត្រូវការស្វែងរកអ្វីដែល OmniRoute លាតត្រដាងមុនពេលផ្ញើការហៅ API ។ វាត្រឡប់វត្ថុបុរាណតារាង markdown ដែលមានរចនាសម្ព័ន្ធ៖

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

ជួរនីមួយៗរួមបញ្ចូលជួរឈរ `rawUrl` ដូច្នេះភ្នាក់ងារអាចទៅយក SKILL.md ពេញលេញភ្លាមៗ។ វាល `metadata.totalSkills` ឆ្លុះទំហំកាតាឡុក (45 ថ្ងៃនេះ) ។ ការអនុវត្ត៖ `src/lib/a2a/skills/listCapabilities.ts`។ សូមមើលផងដែរ [AGENT-SKILLS.md](./AGENT-SKILLS.md) ។

---

## REST API (ជំនួយ)

ចំណុចបញ្ចប់ JSON-RPC `/a2a` គឺជាចំណុចចូល A2A របស់ Canonical ។ ចំណុចបញ្ចប់ REST ខាងក្រោមផ្តល់នូវការចូលប្រើជំនួយសម្រាប់ផ្ទាំងគ្រប់គ្រង និងឧបករណ៍ខាងក្រៅ៖

| ចំណុចបញ្ចប់                      | វិធីសាស្រ្ត | ការពិពណ៌នា                                               | សិទ្ធិ                                                                                        |
| :--------------------------- | :------ | :----------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET     | ស្ថានភាពម៉ាស៊ីនមេ ជំនាញដែលបានចុះឈ្មោះ                         | (សាធារណៈ)                                                                                  |
| `/api/a2a/tasks`             | GET     | រាយបញ្ជីកិច្ចការជាមួយតម្រង                                   | ការគ្រប់គ្រង ឬ API key (សូមមើលខាងក្រោម)                                                         |
| `/api/a2a/tasks/[id]`        | GET     | ទទួលបានភារកិច្ចដោយ ID                                     | ការគ្រប់គ្រង ឬ API key (សូមមើលខាងក្រោម)                                                         |
| `/api/a2a/tasks/[id]/cancel` | POST    | បោះបង់កិច្ចការដែលកំពុងដំណើរការ                               | ការគ្រប់គ្រង ឬ API key (សូមមើលខាងក្រោម)                                                         |
| `/.well-known/agent.json`    | GET     | កាតភ្នាក់ងារ (ការរកឃើញ A2A )                             | (សាធារណៈ 3600s)                                                                            |
| `/api/a2a/tasks`             | POST    | គណៈប្រតិភូចូលមកក្នុងកងនាវា OmniConductor (Conductor PRD RF5) | ដូចគ្នានឹង `GET` បូក `OMNIROUTE_API_KEY` ប្រសិនបើកំណត់ខណៈពេលដែល `REQUIRE_API_KEY` បិទ; `a2aEnabled` |

តើអ្នកណាឆ្លងកាត់ផ្លូវ `/api/a2a/tasks*` អាស្រ័យលើការចូល និងការកំណត់ API-key៖

- `requireLogin=true` (លំនាំដើម)៖ ឧបករណ៍កណ្តាលទទួលស្គាល់តែព័ត៌មានបញ្ជាក់ពីការគ្រប់គ្រងប៉ុណ្ណោះ (សម័យផ្ទាំងគ្រប់គ្រង, `manage` -scope API key, `oma_` access token) និង `OMNIROUTE_API_KEY`។ គ្រាប់ចុចសន្និដ្ឋានធម្មតាទទួលបាន `403`។ នៅក្នុងបឋមកថា `Authorization` ឧបករណ៍កណ្ដាលយកតែ `OMNIROUTE_API_KEY` ជា `Bearer <key>`; គ្រាប់ចុចទទេ ឬផ្ទាំងមួយបន្ទាប់ពី `Bearer` ទទួលបាន `401`។
- `requireLogin=false` ឬបង្អួចរង្វិលជុំមុនពេលចាប់ផ្តើមដំណើរការ៖ ជាមួយ `REQUIRE_API_KEY=true` គ្រាប់ចុច OmniRoute API ត្រឹមត្រូវ ឬលិខិតសម្គាល់ការគ្រប់គ្រងត្រូវបានទទួលយក និងអ្នកហៅចូលអនាមិកទទួលបាន `401`; ជាមួយ `REQUIRE_API_KEY` បិទផ្លូវត្រូវបានបើក។
- `POST /api/a2a/tasks` បន្ថែមទៀតតម្រូវឱ្យ `OMNIROUTE_API_KEY` ក្នុងបឋមកថា `Authorization` នៅពេលអថេរនោះត្រូវបានកំណត់ ហើយ `REQUIRE_API_KEY` ត្រូវបានបិទ។ បឋមកថាផ្សេងទៀតដូចជា `x-api-key` មិនរាប់នៅទីនោះទេ។ ជាមួយនឹងការបិទ ឬមុនពេលចាប់ផ្តើមដំណើរការ សោឆ្លងកាត់ដោយមានឬគ្មានបុព្វបទ `Bearer` ; ជាមួយនឹងការចូល មានតែ `Bearer <key>` ប៉ុណ្ណោះដែលឆ្លងកាត់ឧបករណ៍កណ្តាល។

កន្លែងណាដែលត្រូវការព័ត៌មានសម្ងាត់ សញ្ញាសម្ងាត់ `read` -scope `oma_` ដំណើរការសម្រាប់ `GET` ប៉ុណ្ណោះ។

**ប្រតិភូអ្នកនាំផ្លូវចូល (`POST /api/a2a/tasks`):** ភ្នាក់ងារ A2A ខាងក្រៅប្រគល់ការងារការសរសេរកូដទៅកងនាវា OmniConductor តាមរយៈ OmniRoute។ តួខ្លួន៖ `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — មានតែជំនាញដឹកនាំកងនាវាប៉ុណ្ណោះ (ដែលត្រូវបានប្រកាសនៅលើកាតភ្នាក់ងារ) អាចផ្ទេរសិទ្ធិបាន; `metadata.conductor.repo.url` ត្រូវបានទាមទារ (កងនាវាដំណើរការនៅលើ git repos) ។ ផ្លូវបកប្រែទៅ `POST /v1/tasks` របស់មជ្ឈមណ្ឌលដោយប្រើ `CONDUCTOR_ORCHESTRATOR_TOKEN` ខាងម៉ាស៊ីនមេ ( `CONDUCTOR_HUB_TOKEN` ត្រឡប់ក្រោយ) ហើយត្រឡប់ `201 { conductor_task_id, state: "submitted" }`; ស្ថានភាពកិច្ចការហូរត្រឡប់មកវិញតាមរយៈកញ្ចក់ SSE→A2A (RF1) ហើយអាចមើលឃើញតាមរយៈ `GET /api/a2a/tasks?skill=conductor`។

---

## ការបន្ថែមជំនាញថ្មី។

1. **បង្កើតឯកសារជំនាញ៖** `src/lib/a2a/skills/<your-skill>.ts`

   នាំចេញមុខងារ async `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`។ ធ្វើតាមរូបរាងជំនាញដែលមានស្រាប់ដូចជា `smartRouting.ts`។ ប្រសិនបើជំនាញហៅត្រឡប់ចូលទៅក្នុង OmniRoute លើ HTTP បង្កើតបឋមកថាជាមួយ `buildSelfLoopHeaders(caller)` ពី `src/lib/a2a/selfLoopAuth.ts` ដូច្នេះការហៅទូរសព្ទដំណើរការដោយគ្រាប់ចុចរបស់អ្នកហៅ A2A មិនមែន `OMNIROUTE_API_KEY` ហើយឆ្លងកាត់ `redirect: "error"` ទៅ `fetch` ដូច្នេះការប្តូរទិសមិនដែលទទួលបានសោនោះទេ។ ជំនួយបង្កើតតែបឋមកថា; ជំនាញនីមួយៗកំណត់គោលការណ៍បញ្ជូនបន្តដោយខ្លួនឯង។ វាបោះ `UnsafeSelfLoopTargetError` ជាជាងភ្ជាប់សោនៅពេលដែល URL មូលដ្ឋានដែលបានដោះស្រាយគឺ http ធម្មតានៅខាងក្រៅបណ្តាញឯកជន (loopback, container or service name, and private addresses is fine) ឬមានព័ត៌មានបញ្ជាក់អត្តសញ្ញាណ ដូច្នេះជំនាញដែលលេបការហៅដែលបដិសេធត្រូវតែលុបចោលកំហុសនោះ។

2. **ចុះឈ្មោះអ្នកដោះស្រាយ៖** នៅក្នុង `src/lib/a2a/taskExecution.ts` បន្ថែមធាតុទៅ `A2A_SKILL_HANDLERS`៖

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **បង្ហាញក្នុងកាតភ្នាក់ងារ៖** ក្នុង `src/lib/a2a/agentCardMetadata.ts` (ចែករំលែកដោយ `/.well-known/agent.json` និង `/.well-known/agent-card.json`) បន្ថែមទៅអារេ `skills` ៖

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **សរសេរការធ្វើតេស្ត៖** `tests/unit/a2a-<your-skill>.test.ts` គ្របដណ្តប់ផ្លូវរីករាយ + ផ្លូវកំហុស។

5. **ឯកសារ** ជំនាញថ្មីនៅក្នុងតារាង `Available Skills` របស់ឯកសារនេះ។

---

## TTL របស់កិច្ចការ

កិច្ចការផុតកំណត់បន្ទាប់ពី `ttlMinutes` (តម្លៃលំនាំដើម 5 នាទី) — ដែលត្រូវបានកំណត់នៅក្នុង constructor របស់ `A2ATaskManager` នៅ `src/lib/a2a/taskManager.ts:82`។ ដើម្បីកំណត់តាមបំណង សូម fork ការបង្កើត instance របស់ `A2ATaskManager` ហើយបញ្ជូនតម្លៃផ្សេងមួយ (ឧទាហរណ៍ `new A2ATaskManager(15)` សម្រាប់ TTL រយៈពេល 15 នាទី)។ interval ដែលដំណើរការនៅផ្ទៃខាងក្រោយនឹងសម្អាតកិច្ចការដែលផុតកំណត់រៀងរាល់ 60 វិនាទី។

---

## វដ្តជីវិតរបស់កិច្ចការ

```
បានដាក់ស្នើ → កំពុងដំណើរការ → បានបញ្ចប់
                              → បានបរាជ័យ
                              → បានបោះបង់
```

- កិច្ចការផុតកំណត់បន្ទាប់ពី 5 នាទីតាមលំនាំដើម (សូមមើល [TTL របស់កិច្ចការ](#task-ttl))
- ស្ថានភាពបញ្ចប់៖ `completed`, `failed`, `cancelled`
- កំណត់ហេតុព្រឹត្តិការណ៍តាមដានរាល់ការផ្លាស់ប្តូរស្ថានភាព

---

## កូដកំហុស

| កូដ     | អត្ថន័យ                        |
| :----- | :--------------------------- |
| -32700 | កំហុសក្នុងការញែក (JSON មិនត្រឹមត្រូវ) |
| -32600 | សំណើមិនត្រឹមត្រូវ / មិនមានការអនុញ្ញាត |
| -32601 | រកមិនឃើញ method ឬ skill       |
| -32602 | params មិនត្រឹមត្រូវ              |
| -32603 | កំហុសខាងក្នុង                    |
| -32000 | A2A endpoint ត្រូវបានបិទ        |

---

## ឧទាហរណ៍នៃការរួមបញ្ចូល

### Python (សំណើ)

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

### TypeScript (ទៅយក)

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
