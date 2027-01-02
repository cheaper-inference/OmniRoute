# OmniRoute A2A Server Documentation (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-to-Agent Protocol v0.3 — ஒரு நுண்ணறிவுமிக்க வழிப்படுத்தல் முகவராக OmniRoute

A2A இடைமுகம் இரண்டு வடிவங்களைக் கொண்டுள்ளது:

- **JSON-RPC 2.0** — `POST /a2a` இல் (முதன்மை நுழைவுப் புள்ளி, `src/app/a2a/route.ts` இல் வரையறுக்கப்பட்டுள்ளது).
- **REST** — முகப்புப்பலகைகள் மற்றும் கருவிகளுக்காக `/api/a2a/*` இன் கீழ் (நிலை, பணிப் பட்டியல், ரத்துசெய்தல்).

பணிகள் `A2ATaskManager` மூலம் கண்காணிக்கப்படுகின்றன (`src/lib/a2a/taskManager.ts`, இயல்புநிலை TTL 5 நிமிடங்கள்). திறன்கள் `src/lib/a2a/taskExecution.ts` இல் உள்ள `A2A_SKILL_HANDLERS` வழியாக அனுப்பப்படுகின்றன.

## முகவர் கண்டறிதல்

```bash
curl http://localhost:20128/.well-known/agent.json
```

OmniRoute-இன் திறன்கள், செயல்திறன்கள் மற்றும் அங்கீகாரத் தேவைகளை விவரிக்கும் முகவர் அட்டையை வழங்குகிறது.

முகவர் அட்டையின் `version` புலம் `process.env.npm_package_version` இலிருந்து பெறப்படுகிறது (`src/app/.well-known/agent.json/route.ts:13` ஐப் பார்க்கவும்); எனவே ஒவ்வொரு வெளியீட்டிலும் அது `package.json` உடன் தானாகவே ஒத்திசைக்கப்படுகிறது.

---

## அங்கீகாரம்

அனைத்து `/a2a` கோரிக்கைகளுக்கும் `Authorization` தலைப்பின் வழியாக ஓர் API விசை தேவை:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

சேவையகத்தில் API விசை எதுவும் உள்ளமைக்கப்படவில்லை என்றால், அங்கீகாரம் தவிர்க்கப்படும்.

## செயல்படுத்தல்

A2A, **Endpoints → A2A** நிலைமாற்றியால் கட்டுப்படுத்தப்படுகிறது மற்றும் இயல்பாக முடக்கப்பட்டிருக்கும். முடக்கப்பட்டிருக்கும்போது,
`GET /api/a2a/status` ஆனது `status: "disabled"` மற்றும் `online: false` எனத் தெரிவிக்கும்; `POST /a2a`-க்கான JSON-RPC அழைப்புகள்
JSON-RPC பிழைக் குறியீடு `-32000` உடன் HTTP 503-ஐ வழங்கும்.

---

## JSON-RPC 2.0 முறைகள்

### `message/send` — சின்க்ரோனஸ் எக்ஸிகியூஷன்

ஒரு திறமைக்கு ஒரு செய்தியை அனுப்புகிறது மற்றும் முழுமையான பதிலுக்காக காத்திருக்கிறது.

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

`smart-routing` க்கு, `metadata.combo` என்பது நுழைவாயில் கோரிக்கைக்கான `metadata.model` இன் வெளிப்படையான மேலெழுதலாகும்; இது உண்மையான `model` ஆக அனுப்பப்படுகிறது, புறக்கணிக்கப்பட்ட `x-combo` JSON புலமாக அல்ல. கேட்வேயின் இயல்பான API-விசை மற்றும் ஒவ்வொரு இலக்குக்கான அங்கீகாரம் இன்னும் பொருந்தும். தவறான அல்லது வெற்று சேர்க்கை நிராகரிக்கப்பட்டது.

முடிவு `requested_combo` (அழைப்பாளர் நோக்கம்), `dispatched_model` (உண்மையான நுழைவாயில் கோரிக்கை), `response_model` (கேட்வே பதில்) மற்றும் `confirmed_combo` வெளிப்படுத்துகிறது. நுழைவாயில் ஒரு சேர்க்கையை வெளிப்படையாக அடையாளம் காணாத வரை கடைசி புலம் `null` ஆகும். A2A முடிவுப் பதிவுகள், உறுதிப்படுத்தப்படாத ஒரு கோரிக்கையை `requestedCombo` எனத் தக்கவைத்து, உறுதிப்படுத்தப்பட்ட சேர்க்கைக்கு மட்டுமே செயல்படுத்தப்படுவதைக் குறிக்கிறது.

**பதில்:**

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

#### தடையற்ற முறை — `configuration.returnImmediately`

`message/send` முன்னிருப்பாக திறமைக்காக காத்திருக்கிறது. `configuration.returnImmediately: true` உடன் (A2A 1.0 `SendMessageConfiguration`; ப்ரோட்டோ பெயர் `return_immediately` ஏற்றுக்கொள்ளப்படுகிறது), திறமை இயங்கும் போது, பணி உருவாக்கப்பட்டவுடன் பதில் வரும். `tasks/get` உடன் பணியை அதன் நிலை `completed` (கலைப்பொருட்கள் பணியில் உள்ளன), `failed` (தோல்வியடைந்தால் ஒரு `error` கலைப்பொருள் செய்தியைச் சுமந்து செல்கிறது; ஒரு பணியானது அதன் TTL விட வெற்று `artifacts` வரிசையைக் கொண்டுள்ளது மற்றும் அதன் கடைசி `events` நுழைவு செய்தியைக் கொண்டுள்ளது, `Task expired` ) அல்லது `TTL expired` `cancelled` திறனின் முடிவு `metadata` ( `smart-routing` க்கான: ரூட்டிங் விளக்கம், செலவு உறை, கொள்கை தீர்ப்பு) பணியில் சேமிக்கப்படவில்லை: `tasks/get` கலைப்பொருட்களை வழங்குகிறது, மேலும் தடுக்கும் பதில் அல்லது ஸ்ட்ரீம் மட்டுமே அந்த மெட்டாடேட்டாவைக் கொண்டுள்ளது.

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

**பதில்:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

`SendMessage` என அழைக்கப்படுகிறது, அதே கோரிக்கை `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }` பதிலளிக்கிறது. ஒரு A2A 1.0 கிளையன்ட் `GetTask` உடன் பணியைப் பின்தொடர்ந்து அதை `CancelTask` உடன் நிறுத்துகிறது.

ஒரு பணி 5 நிமிடங்கள் நீடிக்கும்: ஒன்று அதன் TTL காலாவதியாகும் போது `failed` எனக் குறிக்கப்படும். `smart-routing` திறன் அதன் அப்ஸ்ட்ரீம் அழைப்பையும், இயல்பாக 30 வினாடிகளுக்குக் கட்டுப்படுத்துகிறது; நீண்ட கோரிக்கைகளுக்கு `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` அமைக்கவும்.

### `message/stream` — SSE ஸ்ட்ரீமிங்

`message/send` போன்றது ஆனால் நிகழ்நேர ஸ்ட்ரீமிங்கிற்காக சேவையகம் அனுப்பிய நிகழ்வுகளை வழங்குகிறது.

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

**SSE நிகழ்வுகள்:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — வினவல் பணி நிலை

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0 பெயர் `GetTask` ஆகும், `params.id` இல் பணி உள்ளது. அதன் முடிவு, `task` ரேப்பர் இல்லாமல், பணியே ஆகும்: நிலை `status.state` (`"TASK_STATE_COMPLETED"`) இல் உள்ளது, முடிக்கப்பட்ட பணியின் உரை `artifacts` மற்றும் `status.message` இல் உள்ளது, மேலும் தோல்வியடைந்த பணி `status.message` இல் ஏன் என்று கூறுகிறது.

### `tasks/cancel` — ஒரு பணியை ரத்துசெய்

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0 பெயர் `CancelTask`. இது மாநில `"TASK_STATE_CANCELED"` உடன் `GetTask` செய்யும் வழியில் பணியை வழங்குகிறது.

---

## கிடைக்கும் திறன்கள்

OmniRoute 6 A2A திறன்களை `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS` இல் வயர்டு செய்கிறது. ஒவ்வொரு திறன் தொகுதியும் `src/lib/a2a/skills/` இல் வாழ்கிறது.

| திறமை               | ID                   | விளக்கம்                                                                                                                                  | குறிச்சொற்கள்                  | எடுத்துக்காட்டுகள்                              |
| :------------------ | :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------- | :------------------------------------------ |
| ஸ்மார்ட் ரூட்டிங்        | `smart-routing`      | OmniRoute இன் காம்போ இன்ஜின் + ஸ்கோரிங் பயன்படுத்தி உகந்த provider/combo வழியாக ஒரு ப்ராம்ட்டை வழிநடத்துகிறது                                        | ரூட்டிங், வழங்குநர்கள்           | "சிறந்த மாடல் வழியாக இந்த வரியில் வழிசெலுத்தவும்" |
| ஒதுக்கீடு மேலாண்மை     | `quota-management`   | ஒவ்வொரு வழங்குநருக்கும் ஒதுக்கீட்டு நிலை அறிக்கைகள், throttle/switch எப்போது என்பதை அழைப்பாளர்கள் தீர்மானிக்க உதவுகிறது                                  | ஒதுக்கீடு, வழங்குநர்கள்          | "மானுடத்திற்கான ஒதுக்கீட்டைச் சரிபார்க்கவும்"        |
| வழங்குநர் கண்டுபிடிப்பு | `provider-discovery` | திறன்கள், இலவச அடுக்கு கொடிகள், OAuth நிலை ஆகியவற்றுடன் நிறுவப்பட்ட வழங்குநர்களை பட்டியலிடுகிறது                                                   | வழங்குநர்கள், கண்டுபிடிப்பு      | "என்ன வழங்குநர்கள் உள்ளனர்?"                      |
| செலவு பகுப்பாய்வு     | `cost-analysis`      | + சமீபத்திய பயன்பாட்டின் பட்டியல் மூலம் request/conversation இன் விலையை மதிப்பிடுகிறது                                                            | செலவு, பயன்பாடு              | "இந்த உரையாடலுக்கான மதிப்பிடப்பட்ட செலவு"        |
| சுகாதார அறிக்கை      | `health-report`      | ஒரு வழங்குநருக்கு சர்க்யூட் பிரேக்கர், கூல்டவுன், லாக்அவுட் நிலை ஆகியவற்றைத் திரட்டுகிறது                                                             | ஆரோக்கியம், நெகிழ்ச்சி          | "அனைத்து வழங்குநர்களின் சுகாதார நிலையைக் காட்டு"  |
| பட்டியல் திறன்கள்       | `list-capabilities`  | முழு 45-நுழைவு முகவர் திறன் பட்டியலை (23 API + 21 CLI + 1 config) சூழல் உட்செலுத்தலுக்கான raw SKILL.md URLs உடன் மார்க் டவுன் அட்டவணையாக வழங்குகிறது | பட்டியல், கண்டுபிடிப்பு, திறன்கள் | "எல்லா OmniRoute திறன்களையும் பட்டியலிடு"       |

> ஏஜென்ட் கார்டு நேரடி 590-வழங்குபவர் பட்டியலுடன் சீரமைக்கப்பட வேண்டும்; வழங்குநர் எண்ணிக்கை மற்றும் free/no-auth மெட்டாடேட்டா ஆகியவை இயக்க நேரப் பதிவேட்டில் இருந்து பெறப்படுகின்றன.

### `list-capabilities` திறன் விவரம்

API அழைப்புகளை அனுப்பும் முன் OmniRoute எதை வெளிப்படுத்துகிறது என்பதைக் கண்டறிய வேண்டிய வெளிப்புற முகவர்களுக்கு `list-capabilities` திறன் மிகவும் பயனுள்ளதாக இருக்கும். இது கட்டமைக்கப்பட்ட மார்க் டவுன் அட்டவணை கலைப்பொருளை வழங்குகிறது:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

ஒவ்வொரு வரிசையிலும் `rawUrl` நெடுவரிசை இருப்பதால், முகவர்கள் உடனடியாக முழு SKILL.md ஐப் பெற முடியும். `metadata.totalSkills` புலம் அட்டவணை அளவை பிரதிபலிக்கிறது (இன்று 45). செயல்படுத்தல்: `src/lib/a2a/skills/listCapabilities.ts`. [AGENT-SKILLS.md](./AGENT-SKILLS.md) ஐயும் பார்க்கவும்.

---

## REST API (துணை)

JSON-RPC இறுதிப்புள்ளி `/a2a` என்பது A2A நுழைவுப் புள்ளியாகும். கீழே உள்ள REST இறுதிப்புள்ளிகள் டாஷ்போர்டுகள் மற்றும் வெளிப்புற கருவிகளுக்கான துணை அணுகலை வழங்குகிறது:

| இறுதிப்புள்ளி                  | முறை | விளக்கம்                                                       | அங்கீகாரம்                                                                                                |
| :--------------------------- | :--- | :----------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET  | சேவையக நிலை, பதிவுசெய்யப்பட்ட திறன்கள்                            | (பொது)                                                                                                 |
| `/api/a2a/tasks`             | GET  | வடிப்பான்களுடன் பணிகளை பட்டியலிடுங்கள்                             | மேலாண்மை அல்லது API விசை (கீழே காண்க)                                                                      |
| `/api/a2a/tasks/[id]`        | GET  | ID மூலம் பணியைப் பெறுங்கள்                                       | மேலாண்மை அல்லது API விசை (கீழே காண்க)                                                                      |
| `/api/a2a/tasks/[id]/cancel` | POST | இயங்கும் பணியை ரத்துசெய்                                         | மேலாண்மை அல்லது API விசை (கீழே காண்க)                                                                      |
| `/.well-known/agent.json`    | GET  | முகவர் அட்டை (A2A கண்டுபிடிப்பு)                                 | (பொது, தற்காலிக சேமிப்பு 3600கள்)                                                                         |
| `/api/a2a/tasks`             | POST | OmniConductor கடற்படைக்கு உள்வரும் பிரதிநிதிகள் (நடத்துனர் PRD RF5) | `GET` ஐப் போலவே, `REQUIRE_API_KEY` முடக்கப்பட்டிருக்கும் போது அமைக்கப்பட்டால் `OMNIROUTE_API_KEY` ; `a2aEnabled` |

`/api/a2a/tasks*` வழிகளில் யார் வருவார்கள் என்பது உள்நுழைவு மற்றும் API-விசை அமைப்புகளைப் பொறுத்தது:

- `requireLogin=true` (இயல்புநிலை): மிடில்வேர் மேலாண்மை சான்றுகளை மட்டுமே ஒப்புக்கொள்கிறது (டாஷ்போர்டு அமர்வு, `manage` -scope API விசை, `oma_` அணுகல் டோக்கன்) மற்றும் `OMNIROUTE_API_KEY`. ஒரு எளிய அனுமான விசை `403` பெறுகிறது. `Authorization` தலைப்பில் மிடில்வேர் `OMNIROUTE_API_KEY` `Bearer <key>` ஆக மட்டுமே எடுக்கும்; ஒரு வெற்று விசை அல்லது `Bearer` க்கு பிறகு ஒரு தாவல் `401` பெறுகிறது.
- `requireLogin=false`, அல்லது ஆன்போர்டிங் முன் லூப்பேக் சாளரம்: `REQUIRE_API_KEY=true` உடன் ஏதேனும் செல்லுபடியாகும் OmniRoute API விசை அல்லது மேலாண்மை நற்சான்றிதழ் ஏற்றுக்கொள்ளப்படும் மற்றும் அநாமதேய அழைப்பாளர்கள் `401` பெறுவார்கள் ; `REQUIRE_API_KEY` உடன் பாதைகள் திறந்திருக்கும்.
- அந்த மாறி அமைக்கப்பட்டு `REQUIRE_API_KEY` முடக்கப்பட்டிருக்கும் போது`POST /api/a2a/tasks` கூடுதலாக `Authorization` ஹெடரில் `OMNIROUTE_API_KEY` தேவைப்படுகிறது. `x-api-key` போன்ற பிற தலைப்புகள் அங்கு எண்ணப்படாது. உள்நுழையும்போது அல்லது உள்நுழைவதற்கு முன் விசை `Bearer` முன்னொட்டுடன் அல்லது இல்லாமல் செல்கிறது; உள்நுழைவுடன், `Bearer <key>` மட்டுமே மிடில்வேரைக் கடந்தது.

நற்சான்றிதழ் தேவைப்படும் இடத்தில், `read` -scope `oma_` டோக்கன் `GET` க்கு மட்டுமே வேலை செய்யும்.

**உள்வரும் நடத்துனர் பிரதிநிதிகள் குழு (`POST /api/a2a/tasks`):** வெளிப்புற A2A முகவர்கள் குறியீட்டு பணியை OmniRoute மூலம் OmniConductor கடற்படைக்கு வழங்குகிறார்கள். உடல்: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — மட்டுமே நடத்துனர் கடற்படை திறன்கள் (முகவர் அட்டையில் அறிவிக்கப்பட்டவை) பிரதிநிதித்துவம் செய்யக்கூடியவை; `metadata.conductor.repo.url` தேவை (கப்பற்படை git repos இல் வேலை செய்கிறது). சேவையகப் பக்க `CONDUCTOR_ORCHESTRATOR_TOKEN` (Falback `CONDUCTOR_HUB_TOKEN`) ஐப் பயன்படுத்தி பாதையானது மையத்தின் `POST /v1/tasks` க்கு மொழிபெயர்க்கப்பட்டு `201 { conductor_task_id, state: "submitted" }` வழங்குகிறது; பணி நிலைகள் SSE→A2A கண்ணாடி (RF1) வழியாக மீண்டும் பாய்கின்றன மற்றும் அவை `GET /api/a2a/tasks?skill=conductor` வழியாக தெரியும்.

---

## ஒரு புதிய திறமையைச் சேர்த்தல்

1. **திறன் கோப்பை உருவாக்கவும்:** `src/lib/a2a/skills/<your-skill>.ts`

   ஒரு ஒத்திசைவு செயல்பாட்டை ஏற்றுமதி செய்யவும் `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. `smartRouting.ts` போன்ற தற்போதைய திறன்களின் வடிவத்தைப் பின்பற்றவும். திறன் HTTP க்கு மேல் OmniRoute க்கு மீண்டும் அழைப்பு விடுத்தால், `src/lib/a2a/selfLoopAuth.ts` இலிருந்து `buildSelfLoopHeaders(caller)` கொண்டு தலைப்புகளை உருவாக்கினால், அழைப்பு A2A அழைப்பாளரின் விசையுடன் இயங்கும், `OMNIROUTE_API_KEY` அல்ல, மேலும் `redirect: "error"` `fetch` க்கு அனுப்பவும், எனவே ஒரு வழிமாற்று சாவியைப் பெறாது. உதவியாளர் தலைப்புகளை மட்டுமே உருவாக்குகிறார்; ஒவ்வொரு திறனும் வழிமாற்றுக் கொள்கையை அமைக்கிறது. தீர்க்கப்பட்ட அடிப்படை URL ஆனது தனிப்பட்ட நெட்வொர்க்கிற்கு வெளியே (லூப்பேக், ஒரு கொள்கலன் அல்லது சேவை பெயர், மற்றும் தனிப்பட்ட முகவரிகள் நன்றாக இருக்கும்) அல்லது நற்சான்றிதழ்களை வைத்திருக்கும் போது ஒரு விசையை இணைப்பதை விட இது `UnsafeSelfLoopTargetError` வீசுகிறது, எனவே நிராகரிக்கப்பட்ட அழைப்புகளை விழுங்கும் திறன் அந்த பிழையை மீட்டெடுக்க வேண்டும்.

2. **பதிவு கையாளுபவர்:** `src/lib/a2a/taskExecution.ts` இல், `A2A_SKILL_HANDLERS` இல் உள்ளீட்டைச் சேர்க்கவும்:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **முகவர் அட்டையில் வெளிப்படுத்தவும்:** `src/lib/a2a/agentCardMetadata.ts` இல் ( `/.well-known/agent.json` மற்றும் `/.well-known/agent-card.json` ஆல் பகிரப்பட்டது), `skills` வரிசையில் இணைக்கவும்:

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **சோதனைகளை எழுதுங்கள்:** `tests/unit/a2a-<your-skill>.test.ts`. மகிழ்ச்சியான பாதை + பிழை பாதையை மூடவும்.

5. **ஆவணம்** இந்தக் கோப்பின் `Available Skills` அட்டவணையில் புதிய திறன்.

---

## பணியின் TTL

பணிகள் `ttlMinutes` காலத்திற்குப் பிறகு காலாவதியாகும் (இயல்புநிலை 5 நிமிடங்கள்) — இது `src/lib/a2a/taskManager.ts:82` இல் உள்ள `A2ATaskManager` constructor-இல் உள்ளமைக்கப்படுகிறது. இதைத் தனிப்பயனாக்க, `A2ATaskManager`-இன் உருவாக்கத்தை fork செய்து வேறொரு மதிப்பை அனுப்பவும் (எ.கா., 15 நிமிட TTL-க்கு `new A2ATaskManager(15)`). பின்னணியில் இயங்கும் ஓர் இடைவெளிச் செயல்முறை, காலாவதியான பணிகளை ஒவ்வொரு 60 வினாடிகளுக்கும் அகற்றுகிறது.

---

## பணியின் வாழ்க்கைச் சுழற்சி

```
சமர்ப்பிக்கப்பட்டது → செயல்பாட்டில் உள்ளது → நிறைவடைந்தது
                                         → தோல்வியடைந்தது
                                         → ரத்துசெய்யப்பட்டது
```

- பணிகள் இயல்பாக 5 நிமிடங்களுக்குப் பிறகு காலாவதியாகும் ([பணியின் TTL](#task-ttl) என்பதைப் பார்க்கவும்)
- இறுதி நிலைகள்: `completed`, `failed`, `cancelled`
- நிகழ்வுப் பதிவு ஒவ்வொரு நிலை மாற்றத்தையும் கண்காணிக்கிறது

---

## பிழைக் குறியீடுகள்

| குறியீடு | பொருள்                                    |
| :------ | :--------------------------------------- |
| -32700  | பகுப்பாய்வுப் பிழை (செல்லுபடியாகாத JSON)     |
| -32600  | செல்லுபடியாகாத கோரிக்கை / அங்கீகரிக்கப்படவில்லை |
| -32601  | முறை அல்லது திறன் கண்டறியப்படவில்லை           |
| -32602  | செல்லுபடியாகாத அளவுருக்கள்                  |
| -32603  | உள் பிழை                                  |
| -32000  | A2A endpoint முடக்கப்பட்டுள்ளது              |

---

## ஒருங்கிணைப்பு எடுத்துக்காட்டுகள்

### பைதான் (கோரிக்கைகள்)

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

### TypeScript (பெற)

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
