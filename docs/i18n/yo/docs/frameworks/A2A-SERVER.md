# OmniRoute A2A Server Documentation (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Protocol Agent-to-Agent v0.3 — OmniRoute gẹ́gẹ́ bí aṣojú ìdarí-ọ̀nà ọlọ́gbọ́n

Ojú ìfarahàn A2A ní apá méjì:

- **JSON-RPC 2.0** ní `POST /a2a` (ibi ìwọlé àkọ́kọ́, tí a ṣàlàyé rẹ̀ nínú `src/app/a2a/route.ts`).
- **REST** lábẹ́ `/api/a2a/*` fún àwọn pánẹ́ẹ̀lì ìṣàkóso àti irinṣẹ́ (ipò, àkójọ iṣẹ́, ìfagilé).

`A2ATaskManager` (`src/lib/a2a/taskManager.ts`, TTL ìṣètò àkọ́kọ́ ti ìṣẹ́jú márùn-ún) ló ń tọpinpin àwọn iṣẹ́. A ń pín àwọn ọgbọ́n-iṣẹ́ nípasẹ̀ `A2A_SKILL_HANDLERS` nínú `src/lib/a2a/taskExecution.ts`.

## Ìṣàwárí Aṣojú

```bash
curl http://localhost:20128/.well-known/agent.json
```

Ó máa ń dá Káàdì Aṣojú padà, èyí tí ó ṣàpèjúwe àwọn agbára OmniRoute, àwọn ọgbọ́n iṣẹ́, àti àwọn ìbéèrè ìfàṣẹsí rẹ̀.

A ń gba ààyè `version` Káàdì Aṣojú láti inú `process.env.npm_package_version` (wo `src/app/.well-known/agent.json/route.ts:13`), nítorí náà ó máa ń ṣe àfikún-ṣiṣẹpọ̀ láìfọwọ́ṣe pẹ̀lú `package.json` ní gbogbo ìtújáde.

---

## Ìfàṣẹsí

Gbogbo ìbéèrè `/a2a` nílò kọ́kọ́rọ́ API nípasẹ̀ àkọlé `Authorization`:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Tí kò bá sí kọ́kọ́rọ́ API tí a ṣètò lórí olùpèsè náà, a ó fo ìfàṣẹsí kọjá.

## Ìmúṣiṣẹ́

Yíyípadà **Endpoints → A2A** ló ń ṣàkóso A2A, a sì pa á ní àìṣe. Nígbà tí a bá pa á,
`GET /api/a2a/status` máa ń jábọ̀ `status: "disabled"` àti `online: false`; àwọn ìpè JSON-RPC sí
`POST /a2a` máa ń dá HTTP 503 padà pẹ̀lú kóòdù àṣìṣe JSON-RPC `-32000`.

---

## JSON-RPC 2.0 Awọn ọna

### `message/send` — Ipaniyan Amuṣiṣẹpọ

Fi ifiranṣẹ ranṣẹ si ọgbọn kan ati ki o duro de esi pipe.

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

Fun `smart-routing`, `metadata.combo` jẹ ifasilẹ kedere ti `metadata.model` fun ibeere ẹnu-ọna; a firanṣẹ bi `model` gidi, kii ṣe gẹgẹ bi aaye `x-combo` JSON a ko bikita. Bọtini API deede ẹnu-ọna ati aṣẹ ibi-afẹde si tun kan. Konbo ti ko wulo tabi ofo jẹ kọ.

Abajade naa ṣafihan `requested_combo` ( idi olupe), `dispatched_model` (ibeere ẹnu-ọna gangan), `response_model` (idahun ẹnu-ọna) ati `confirmed_combo`. Aaye ti o kẹhin jẹ `null` ayafi ti ẹnu-ọna ti n ṣe idanimọ konbo kan. A2A ipinnu ṣe igbasilẹ ipaniyan ipaniyan nikan si konbo ti a fọwọsi, ni idaduro ibeere ti ko jẹrisi bi `requestedCombo`.

**Idahun:**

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

#### Ipo ti kii-ìdènà — `configuration.returnImmediately`

`message/send` duro fun olorijori nipa aiyipada. Pẹlu `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; orukọ proto `return_immediately` ti gba paapaa), idahun yoo pada wa ni kete ti iṣẹ-ṣiṣe ba ṣẹda, lakoko ti oye naa n tẹsiwaju. Tẹle iṣẹ naa pẹlu `tasks/get` titi ipo rẹ yoo fi jẹ `completed` (awọn ohun-ọṣọ wa lori iṣẹ naa), `failed` (imọ-imọran ti o kuna fi ohun elo `error` kan silẹ ti o gbe ifiranṣẹ naa; iṣẹ-ṣiṣe ti o kọja TTL rẹ ni `artifacts` ti o ṣofo ati titẹsi `events` ti o kẹhin n gbe ifiranṣẹ naa, `Task expired` tabi `TTL expired`) tabi `cancelled`. Abajade ogbon `metadata` (fun `smart-routing`: alaye ipa-ọna, apoowe iye owo, idajo eto imulo) ko tọju sori iṣẹ ṣiṣe: `tasks/get` da awọn ohun-ini pada, ati pe idahun idinamọ nikan tabi ṣiṣan n gbe metadata naa.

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

**Idahun:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

Ti a npe ni `SendMessage`, ibeere kanna ni idahun `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. Onibara A2A 1.0 kan tẹle iṣẹ naa pẹlu `GetTask` o si da duro pẹlu `CancelTask`.

Iṣẹ-ṣiṣe kan n gbe awọn iṣẹju 5: ọkan ṣi nṣiṣẹ nigbati TTL rẹ ba pari ni samisi `failed`. Ogbon `smart-routing` naa tun ṣe opin ipe ti oke rẹ, 30 s nipasẹ aiyipada; ṣeto `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` fun awọn ibeere to gun.

### `message/stream` — SSE Sisanwọle

Kanna bi `message/send` ṣugbọn dapada Awọn iṣẹlẹ ti a firanṣẹ Olupin fun ṣiṣanwọle ni akoko gidi.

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

**SSE Awọn iṣẹlẹ:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Ibeere Iṣẹ-ṣiṣe Ipo

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

Orukọ A2A 1.0 jẹ `GetTask`, pẹlu iṣẹ-ṣiṣe ni `params.id`. Abajade rẹ jẹ iṣẹ-ṣiṣe funrararẹ, laisi apẹja `task` : ipinle wa ni `status.state` (`"TASK_STATE_COMPLETED"`), ọrọ ti iṣẹ-ṣiṣe ti o pari ni `artifacts` ati ni `status.message`, ati pe iṣẹ-ṣiṣe ti o kuna sọ idi ni `status.message`.

### `tasks/cancel` — Fagilee Iṣẹ-ṣiṣe kan

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

Orukọ A2A 1.0 jẹ `CancelTask`. O da iṣẹ-ṣiṣe pada ni ọna ti `GetTask` ṣe, pẹlu ipo `"TASK_STATE_CANCELED"`.

---

## Awọn ogbon ti o wa

OmniRoute ṣafihan awọn ọgbọn A2A 6 ti a firanṣẹ ni `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Kọọkan olorijori module ngbe ni `src/lib/a2a/skills/`.

| Ogbon             | ID                   | Apejuwe                                                                                                                           | Awọn afi               | Awọn apẹẹrẹ                              |
| :---------------- | :------------------- | :-------------------------------------------------------------------------------------------------------------------------------- | :--------------------- | :--------------------------------------- |
| Smart afisona     | `smart-routing`      | Awọn ipa ọna kiakia nipasẹ provider/combo to dara julọ nipa lilo igbelewọn konbo engine OmniRoute+                                | afisona, awọn olupese  | "Pa ọna yii nipasẹ awoṣe ti o dara julọ" |
| Quota Management  | `quota-management`   | Awọn ijabọ fun ipinlẹ ipin ipin-olupese, ṣe iranlọwọ fun awọn olupe lati pinnu igba lati throttle/switch                          | ipin, awọn olupese     | "Ṣayẹwo ipin fun anthropic"              |
| Awari Olupese     | `provider-discovery` | Awọn atokọ ti awọn olupese ti fi sori ẹrọ pẹlu awọn agbara, awọn asia ipele-ọfẹ, ipo OAuth                                        | olupese, Awari         | "Awọn olupese wo ni o wa?"               |
| Iye owo Analysis  | `cost-analysis`      | Iṣiro iye owo ti request/conversation ti a fun ni katalogi + lilo aipẹ                                                            | iye owo, lilo          | "Iro idiyele fun ibaraẹnisọrọ yii"       |
| Iroyin Ilera      | `health-report`      | Aggregates Circuit fifọ, cooldown, lockout ipinle fun olupese                                                                     | ilera, resilience      | "Fi ipo ilera han gbogbo awọn olupese"   |
| Awọn agbara Akojọ | `list-capabilities`  | Pada ni kikun 45-iwọle Agent Skills katalogi (23 API + 21 CLI + 1 atunto) bi tabili isamisi pẹlu SKILL.md URLs aise fun abẹrẹ ọrọ | katalogi, Awari, ogbon | "Akojọ gbogbo awọn agbara OmniRoute "    |

> Kaadi Aṣoju yẹ ki o wa ni ibamu pẹlu katalogi Olupese 590 laaye; Awọn iṣiro olupese ati awọn metadata free/no-auth jẹ orisun lati iforukọsilẹ akoko asiko.

### `list-capabilities` Skill Apejuwe

Imọgbọn `list-capabilities` wulo paapaa fun awọn aṣoju ita ti o nilo lati ṣawari kini OmniRoute ṣafihan ṣaaju fifiranṣẹ awọn ipe API. O da iṣẹ-ọnà tabili isamisi ti eleto pada:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Lara kọọkan pẹlu iwe `rawUrl` ki awọn aṣoju le mu SKILL.md ni kikun lẹsẹkẹsẹ. Aaye `metadata.totalSkills` ṣe afihan iwọn katalogi (45 loni). imuse: `src/lib/a2a/skills/listCapabilities.ts`. Wo tun [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (oluranlọwọ)

JSON-RPC ipari `/a2a` jẹ aaye titẹsi A2A canonical. Awọn aaye ipari REST ti o wa ni isalẹ pese iraye si iranlọwọ fun awọn dasibodu ati ohun elo ita:

| Opin ojuami                  | Ọna  | Apejuwe                                                            | Òótọ́                                                                                                      |
| :--------------------------- | :--- | :----------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET  | Ipo olupin, awọn ogbon ti a forukọsilẹ                             | (gbangba)                                                                                                 |
| `/api/a2a/tasks`             | GET  | Ṣe atokọ awọn iṣẹ ṣiṣe pẹlu awọn asẹ                               | iṣakoso tabi bọtini API (wo isalẹ)                                                                        |
| `/api/a2a/tasks/[id]`        | GET  | Gba iṣẹ-ṣiṣe nipasẹ ID                                             | iṣakoso tabi bọtini API (wo isalẹ)                                                                        |
| `/api/a2a/tasks/[id]/cancel` | POST | Fagilee iṣẹ ṣiṣe                                                   | iṣakoso tabi bọtini API (wo isalẹ)                                                                        |
| `/.well-known/agent.json`    | GET  | Kaadi Aṣoju (ṣawari A2A )                                          | (gbangba, cache 3600s)                                                                                    |
| `/api/a2a/tasks`             | POST | Awọn aṣoju ti nwọle si ọkọ oju-omi OmniConductor (Oludari PRD RF5) | kanna bi `GET`, pẹlu `OMNIROUTE_API_KEY` ti o ba ṣeto nigba ti `REQUIRE_API_KEY` wa ni pipa; `a2aEnabled` |

Tani o gba si awọn ipa ọna `/api/a2a/tasks*` da lori wiwọle ati awọn eto bọtini API:

- `requireLogin=true` (aiyipada): middleware nikan gba awọn iwe eri iṣakoso (akoko dasibodu, bọtini `manage` -scope API, ami wiwọle `oma_` ) ati `OMNIROUTE_API_KEY`. Bọtini itọka itele kan gba `403`. Ninu akọsori `Authorization` agbedemeji nikan gba `OMNIROUTE_API_KEY` bi `Bearer <key>`; bọtini igboro tabi taabu kan lẹhin ti `Bearer` gba `401`.
- `requireLogin=false`, tabi ferese loopback ṣaaju ki o to wọ: pẹlu `REQUIRE_API_KEY=true` eyikeyi bọtini OmniRoute API ti o wulo tabi iwe-ẹri iṣakoso ti gba ati awọn olupe ailorukọ gba `401`; pẹlu `REQUIRE_API_KEY` pa awọn ipa-ọna wa ni sisi.
- `POST /api/a2a/tasks` ni afikun si nilo `OMNIROUTE_API_KEY` ninu akọsori `Authorization` nigbati a ṣeto oniyipada yẹn ati pe `REQUIRE_API_KEY` wa ni pipa. Awọn akọle miiran, gẹgẹbi `x-api-key`, ko ka sibẹ. Pẹlu iwọle kuro tabi ṣaaju ki o to wọ inu bọtini naa kọja pẹlu tabi laisi ìpele `Bearer` ; pẹlu wiwọle lori, nikan `Bearer <key>` gba ti o ti kọja awọn middleware.

Nibiti o ti nilo iwe-ẹri, ami `read` -scope `oma_` kan ṣiṣẹ fun `GET` nikan.

**Awọn aṣoju oludari ti nwọle (`POST /api/a2a/tasks`):** awọn aṣoju A2A ti ita ṣe aṣoju iṣẹ ifaminsi si awọn ọkọ oju-omi OmniConductor nipasẹ OmniRoute. Ara: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — nikan Awọn ọgbọn ọkọ oju-omi adari (awọn ti a kede lori Kaadi Aṣoju) jẹ aṣoju; `metadata.conductor.repo.url` nilo (awọn ọkọ oju-omi kekere n ṣiṣẹ lori git repos). Ọna naa tumọ si `POST /v1/tasks` ibudo nipa lilo apa olupin `CONDUCTOR_ORCHESTRATOR_TOKEN` (fallback `CONDUCTOR_HUB_TOKEN`) ati dapada `201 { conductor_task_id, state: "submitted" }`; awọn ipinlẹ iṣẹ-ṣiṣe nṣàn pada nipasẹ SSE→A2A digi (RF1) ati pe o han nipasẹ `GET /api/a2a/tasks?skill=conductor`.

---

## Fifi Olorijori Tuntun kan

1. **Ṣẹda faili ogbon:** `src/lib/a2a/skills/<your-skill>.ts`

   Ṣe okeere iṣẹ async `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Tẹle apẹrẹ ti awọn ọgbọn ti o wa tẹlẹ bii `smartRouting.ts`. Ti ọgbọn ba pe pada sinu OmniRoute lori HTTP, kọ awọn akọle pẹlu `buildSelfLoopHeaders(caller)` lati `src/lib/a2a/selfLoopAuth.ts` nitorina ipe naa nṣiṣẹ pẹlu bọtini olupe A2A, kii ṣe `OMNIROUTE_API_KEY`, ki o kọja `redirect: "error"` si `fetch` nitorinaa àtúnjúwe ko gba bọtini naa rara. Oluranlọwọ nikan kọ awọn akọle; kọọkan olorijori ṣeto awọn àtúnjúwe eto imulo ara. O ju `UnsafeSelfLoopTargetError` kuku ju so bọtini kan nigbati ipilẹ ipinnu URL jẹ itele http ni ita nẹtiwọki aladani (loopback, apo eiyan tabi orukọ iṣẹ, ati awọn adirẹsi ikọkọ jẹ itanran) tabi mu awọn iwe-ẹri mu, nitorinaa ọgbọn ti o gbe awọn ipe ti a kọ silẹ gbọdọ tunṣe aṣiṣe yẹn.

2. **Olutọju iforukọsilẹ:** ni `src/lib/a2a/taskExecution.ts`, ṣafikun titẹ sii si `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Fi han ni Kaadi Aṣoju:** ni `src/lib/a2a/agentCardMetadata.ts` (pín nipasẹ `/.well-known/agent.json` ati `/.well-known/agent-card.json`), fi kun si eto `skills` :

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Kọ awọn idanwo:** `tests/unit/a2a-<your-skill>.test.ts`. Bo dun ona + aṣiṣe ona.

5. **Iwe aṣẹ** titun olorijori ni yi faili ká `Available Skills` tabili.

---

## Àkókò Ìparí Iṣẹ́ (TTL)

Àwọn iṣẹ́ máa ń parí lẹ́yìn `ttlMinutes` (ìṣètò àkọ́kọ́ jẹ́ ìṣẹ́jú 5) — èyí ni a ṣètò nínú olùdásílẹ̀ `A2ATaskManager` ní `src/lib/a2a/taskManager.ts:82`. Láti ṣe àtúnṣe rẹ̀, ṣe ẹ̀ka tuntun láti inú ìpilẹ̀ṣẹ̀ `A2ATaskManager`, kí o sì fi iye mìíràn ránṣẹ́ (fún àpẹẹrẹ, `new A2ATaskManager(15)` fún TTL ìṣẹ́jú 15). Àárín-àkókò abẹ́lẹ̀ kan máa ń yọ àwọn iṣẹ́ tí ó ti parí kúrò ní gbogbo ìṣẹ́jú-àáyá 60.

---

## Ìgbésí-ayé Iṣẹ́

```
submitted → working → completed
                    → failed
                    → cancelled
```

- Àwọn iṣẹ́ máa ń parí lẹ́yìn ìṣẹ́jú 5 ní ìṣètò àkọ́kọ́ (wo [Àkókò Ìparí Iṣẹ́ (TTL)](#task-ttl))
- Àwọn ipò ìkẹyìn: `completed`, `failed`, `cancelled`
- Àkọsílẹ̀ ìṣẹ̀lẹ̀ máa ń tọpa gbogbo ìyípadà ipò

---

## Àwọn Kóòdù Àṣìṣe

| Kóòdù  | Ìtumọ̀                               |
| :----- | :---------------------------------- |
| -32700 | Àṣìṣe ìtúpalẹ̀ (JSON tí kò bófin mu) |
| -32600 | Ìbéèrè tí kò bófin mu / Kò ní àṣẹ   |
| -32601 | Ọ̀nà tàbí ọgbọ́n kò rí                |
| -32602 | Àwọn paramita tí kò bófin mu        |
| -32603 | Àṣìṣe inú                           |
| -32000 | A ti pa ojú-ọ̀nà A2A                 |

---

## Awọn apẹẹrẹ Iṣọkan

### Python (awọn ibeere)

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

### TypeScript (gba)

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
