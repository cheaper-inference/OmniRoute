# OmniRoute A2A Server Documentation (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agentų tarpusavio protokolas v0.3 — „OmniRoute“ kaip išmanusis maršruto parinkimo agentas

A2A sąsaja turi dvi formas:

- **JSON-RPC 2.0** per `POST /a2a` (pagrindinis įėjimo taškas, apibrėžtas faile `src/app/a2a/route.ts`).
- **REST** po `/api/a2a/*`, skirta suvestinėms ir įrankiams (būsena, užduočių sąrašas, atšaukimas).

Užduotis stebi `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, numatytasis 5 minučių TTL). Įgūdžiai paskirstomi naudojant `A2A_SKILL_HANDLERS`, esantį faile `src/lib/a2a/taskExecution.ts`.

## Agento aptikimas

```bash
curl http://localhost:20128/.well-known/agent.json
```

Grąžinama agento kortelė, aprašanti OmniRoute galimybes, įgūdžius ir autentifikavimo reikalavimus.

Agento kortelės lauko `version` reikšmė gaunama iš `process.env.npm_package_version` (žr. `src/app/.well-known/agent.json/route.ts:13`), todėl kiekvieno leidimo metu ji automatiškai sinchronizuojama su `package.json`.

---

## Autentifikavimas

Visoms `/a2a` užklausoms reikalingas API raktas, perduodamas per `Authorization` antraštę:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Jei serveryje nesukonfigūruotas joks API raktas, autentifikavimas praleidžiamas.

## Įjungimas

A2A valdoma jungikliu **Endpoints → A2A** ir pagal numatytuosius nustatymus yra išjungta. Kai ji išjungta,
`GET /api/a2a/status` pateikia `status: "disabled"` ir `online: false`; JSON-RPC iškvietimai į
`POST /a2a` grąžina HTTP 503 su JSON-RPC klaidos kodu `-32000`.

---

## JSON-RPC 2.0 metodai

### `message/send` — Sinchroninis vykdymas

Siunčia pranešimą įgūdžiui ir laukia viso atsakymo.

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

`smart-routing` atveju `metadata.combo` yra aiškus šliuzo užklausos `metadata.model` nepaisymas; jis siunčiamas kaip tikrasis `model`, o ne kaip ignoruojamas `x-combo` JSON laukas. Vis dar galioja įprastas šliuzo API raktas ir tikslinės prieigos teisė. Netinkamas arba tuščias derinys atmetamas.

Rezultatas rodo `requested_combo` (skambinančiojo ketinimas), `dispatched_model` (faktinį šliuzo užklausą), `response_model` (šliuzo atsaką) ir `confirmed_combo`. Paskutinis laukas yra `null` nebent vartai aiškiai identifikuoja kombinaciją. A2A sprendimų žurnalai priskiria vykdymą tik patvirtintam deriniui, išsaugodami nepatvirtintą užklausą kaip `requestedCombo`.

**Atsakymas:**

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

#### Neblokuojantis režimas — `configuration.returnImmediately`

`message/send` pagal numatytuosius nustatymus laukia įgūdžių. Naudojant `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; proto pavadinimas `return_immediately` taip pat priimtas), atsakymas grįžta, kai tik sukuriama užduotis, o įgūdžiai veikia toliau. Vykdykite užduotį naudodami `tasks/get` kol jos būsena bus `completed` (artefaktai yra užduotyje), `failed` (nepavykus įgūdžiui, paliekamas vienas `error` artefaktas, nešantis pranešimą; užduotyje, kuri išgyvena TTL yra tuščias `artifacts` masyvas, o paskutiniame `events` `cancelled` yra pranešimas, `Task expired` arba `TTL expired`). Įgūdžio rezultatas `metadata` (už `smart-routing`: maršruto paaiškinimas, išlaidų vokas, politikos sprendimas) užduotyje nesaugomas: `tasks/get` grąžina artefaktus, o tik blokuojantis atsakymas arba srautas neša tuos metaduomenis.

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

**Atsakymas:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

Vadinamas kaip `SendMessage`, ta pati užklausa atsako `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. Tada A2A 1.0 klientas atlieka užduotį su `GetTask` ir sustabdo ją paspausdamas `CancelTask`.

Užduotis trunka 5 minutes: vis dar vykdoma, kai baigiasi jos TTL galiojimo laikas, pažymėta `failed`. `smart-routing` įgūdis taip pat apriboja savo skambutį prieš srovę, pagal numatytuosius nustatymus 30 s; nustatykite `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` ilgesnėms užklausoms.

### `message/stream` — SSE Srautas

Tas pats kaip `message/send`, bet pateikia serverio išsiųstus įvykius, kad būtų galima transliuoti realiuoju laiku.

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

**SSE Renginiai:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Užklausos užduoties būsena

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0 pavadinimas yra `GetTask`, o užduotis yra `params.id`. Jos rezultatas yra pati užduotis be `task` įvynioklio: būsena yra `status.state` (`"TASK_STATE_COMPLETED"`), atliktos užduoties tekstas yra `artifacts` ir `status.message`, o nepavykusi užduotis nurodo kodėl `status.message`.

### `tasks/cancel` — Atšaukite užduotį

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0 pavadinimas yra `CancelTask`. Jis grąžina užduotį taip, kaip `GetTask`, su būsena `"TASK_STATE_CANCELED"`.

---

## Galimi įgūdžiai

OmniRoute atskleidžia 6 A2A įgūdžius, prijungtus prie `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Kiekvienas įgūdžių modulis yra `src/lib/a2a/skills/`.

| Įgūdis                        | ID                   | Aprašymas                                                                                                                                             | Žymos                          | Pavyzdžiai                                     |
| :---------------------------- | :------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------- | :--------------------------------------------- |
| Išmanusis maršruto parinkimas | `smart-routing`      | Nukreipia raginimą per optimalų provider/combo naudodamas OmniRoute kombinuotą variklio + įvertinimą                                                  | maršruto parinkimas, tiekėjai  | „Route this prompt per the best model“         |
| Kvotų valdymas                | `quota-management`   | Praneša apie paslaugų teikėjo kvotos būseną, padeda skambinantiems nuspręsti, kada throttle/switch                                                    | kvota, tiekėjai                | „Patikrinti antropinių gyvūnų kvotą“           |
| Teikėjo atradimas             | `provider-discovery` | Sąrašas įdiegtų paslaugų teikėjų su galimybėmis, laisvos pakopos vėliavėlėmis, OAuth būsena                                                           | teikėjai, atradimas            | "Kokie teikėjai yra prieinami?"                |
| Išlaidų analizė               | `cost-analysis`      | Apskaičiuota request/conversation kaina, atsižvelgiant į katalogo + pastarąjį naudojimą                                                               | kaina, naudojimas              | „Apskaičiuota šio pokalbio kaina“              |
| Sveikatos ataskaita           | `health-report`      | Agregatai grandinės pertraukiklis, aušinimas, blokavimo būsena kiekvienam teikėjui                                                                    | sveikata, atsparumas           | „Rodyti visų paslaugų teikėjų sveikatos būklę“ |
| Galimybių sąrašas             | `list-capabilities`  | Pateikiamas visas 45 įrašų Agent Skills katalogas (23 API + 21 CLI + 1 config) kaip sumažinimo lentelė su neapdorotu SKILL.md URLs kontekstui įterpti | katalogas, atradimas, įgūdžiai | "Išvardykite visas OmniRoute galimybes"        |

> Agento kortelė turi būti suderinta su tiesioginiu 590 teikėjų katalogu; teikėjų skaičius ir free/no-auth metaduomenys gaunami iš vykdymo laiko registro.

### `list-capabilities` įgūdžių detalė

`list-capabilities` įgūdis ypač naudingas išoriniams agentams, kuriems reikia išsiaiškinti, ką OmniRoute atskleidžia prieš siųsdami API skambučius. Jis grąžina struktūrinį žymėjimo lentelės artefaktą:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Kiekvienoje eilutėje yra `rawUrl` stulpelis, todėl agentai gali iš karto gauti visą SKILL.md. `metadata.totalSkills` laukas atspindi katalogo dydį (šiandien 45). Įgyvendinimas: `src/lib/a2a/skills/listCapabilities.ts`. Taip pat žr [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (pagalbinis)

JSON-RPC galutinis taškas `/a2a` yra kanoninis A2A įėjimo taškas. Toliau pateikti REST galiniai taškai suteikia papildomą prieigą prie prietaisų skydelių ir išorinių įrankių:

| Galutinis taškas             | Metodas | Aprašymas                                                            | Aut                                                                                                         |
| :--------------------------- | :------ | :------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET     | Serverio būsena, registruoti įgūdžiai                                | (viešas)                                                                                                    |
| `/api/a2a/tasks`             | GET     | Išvardykite užduotis naudodami filtrus                               | valdymas arba API klavišas (žr. toliau)                                                                     |
| `/api/a2a/tasks/[id]`        | GET     | Gaukite užduotį ID                                                   | valdymas arba API klavišas (žr. toliau)                                                                     |
| `/api/a2a/tasks/[id]/cancel` | POST    | Atšaukti vykdomą užduotį                                             | valdymas arba API klavišas (žr. toliau)                                                                     |
| `/.well-known/agent.json`    | GET     | Agento kortelė (A2A discovery)                                       | (vieša, talpykloje saugoma 3600)                                                                            |
| `/api/a2a/tasks`             | POST    | Atvykstančioji delegacija į OmniConductor parką (dirigentas PRD RF5) | tas pats kaip `GET`, plius `OMNIROUTE_API_KEY` jei nustatyta, kai `REQUIRE_API_KEY` išjungtas; `a2aEnabled` |

Kas pateks į `/api/a2a/tasks*` maršrutus, priklauso nuo prisijungimo ir API rakto nustatymų:

- `requireLogin=true` (numatytasis): tarpinė programinė įranga priima tik valdymo kredencialus (prietaisų skydelio sesija, `manage` -scope API raktas, `oma_` prieigos raktas) ir `OMNIROUTE_API_KEY`. Paprastas išvados raktas gauna `403`. `Authorization` antraštėje tarpinė programinė įranga naudoja tik `OMNIROUTE_API_KEY` kaip `Bearer <key>`; plikas klavišas arba skirtukas po `Bearer` gauna `401`.
- `requireLogin=false` arba atgalinis langas prieš prisijungiant: naudojant `REQUIRE_API_KEY=true` priimamas bet koks galiojantis OmniRoute API raktas arba valdymo kredencialas, o anoniminiai skambintojai gauna `401`; su `REQUIRE_API_KEY` išjungti maršrutai yra atviri.
- `POST /api/a2a/tasks` papildomai reikalauja `OMNIROUTE_API_KEY` `Authorization` antraštėje, kai šis kintamasis nustatytas, o `REQUIRE_API_KEY` išjungtas. Kitos antraštės, pvz. `x-api-key`, ten neįskaitomos. Išjungus prisijungimą arba prieš prisijungiant, raktas perduodamas su `Bearer` priešdėliu arba be jo; prisijungus, tik `Bearer <key>` praeina tarpinę programinę įrangą.

Kai reikia kredencialo, `read` -scope `oma_` prieigos raktas veikia tik `GET`.

**Atvykstančių dirigentų delegacija (`POST /api/a2a/tasks`):** išoriniai A2A agentai perduoda kodavimo darbus OmniConductor laivynui per OmniRoute. Korpusas: tik `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — Dirigentų parko įgūdžiai (kurie nurodyti agento kortelėje) yra perduodami; Reikalingas `metadata.conductor.repo.url` (parkas veikia su git atpirkimo sandoriais). Maršrutas paverčiamas koncentratoriaus `POST /v1/tasks` naudojant serverio pusės `CONDUCTOR_ORCHESTRATOR_TOKEN` (atsarginis `CONDUCTOR_HUB_TOKEN`) ir grąžina `201 { conductor_task_id, state: "submitted" }`; užduočių būsenos grįžta per SSE→A2A veidrodį (RF1) ir yra matomos per `GET /api/a2a/tasks?skill=conductor`.

---

## Naujo įgūdžio pridėjimas

1. **Sukurkite įgūdžių failą:** `src/lib/a2a/skills/<your-skill>.ts`

   Eksportuokite asinchroninę funkciją `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Sekite esamų įgūdžių, tokių kaip `smartRouting.ts` formą. Jei įgūdis grąžina į OmniRoute per HTTP, sukurkite antraštes naudodami `buildSelfLoopHeaders(caller)` iš `src/lib/a2a/selfLoopAuth.ts`, kad iškvietimas būtų vykdomas naudojant A2A skambintojo raktą, o ne `OMNIROUTE_API_KEY`, ir perduokite `redirect: "error"` į `fetch`, kad peradresavimas niekada negautų rakto. Pagalbininkas kuria tik antraštes; kiekvienas įgūdis nustato pačią peradresavimo politiką. Jis išmeta `UnsafeSelfLoopTargetError` o ne prideda raktą, kai išspręstas bazinis URL yra paprastas http už privataus tinklo ribų (atgalinis ryšys, konteinerio ar paslaugos pavadinimas ir privatūs adresai yra tinkami) arba turi kredencialus, todėl atmestus skambučius praryjantys įgūdžiai turi iš naujo atmesti šią klaidą.

2. **Registrų tvarkytojas:** `src/lib/a2a/taskExecution.ts`, pridėkite įrašą prie `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Atskleisti agento kortelėje:** `src/lib/a2a/agentCardMetadata.ts` (bendrinamas `/.well-known/agent.json` ir `/.well-known/agent-card.json`), pridėkite prie `skills` masyvo:

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Rašyti testus:** `tests/unit/a2a-<your-skill>.test.ts`. Viršelis laimingas kelias + klaidos kelias.

5. **dokumentas** naujas įgūdis šio failo `Available Skills` lentelėje.

---

## Užduoties TTL

Užduotys nustoja galioti po `ttlMinutes` (numatytoji reikšmė – 5 min.) — tai sukonfigūruota `A2ATaskManager` konstruktoriuje, esančiame `src/lib/a2a/taskManager.ts:82`. Norėdami pakeisti šią reikšmę, sukurkite atskirą `A2ATaskManager` egzemplioriaus kūrimo realizaciją ir perduokite kitą reikšmę (pvz., `new A2ATaskManager(15)`, jei TTL turi būti 15 minučių). Foninis intervalinis procesas kas 60 sekundžių pašalina nebegaliojančias užduotis.

---

## Užduoties gyvavimo ciklas

```
pateikta → vykdoma → užbaigta
                  → nepavyko
                  → atšaukta
```

- Pagal numatytąsias nuostatas užduotys nustoja galioti po 5 minučių (žr. [Užduoties TTL](#task-ttl))
- Galutinės būsenos: `completed`, `failed`, `cancelled`
- Įvykių žurnale registruojamas kiekvienas būsenos pasikeitimas

---

## Klaidų kodai

| Kodas  | Reikšmė                            |
| :----- | :--------------------------------- |
| -32700 | Analizės klaida (netinkamas JSON)  |
| -32600 | Netinkama užklausa / Nėra prieigos |
| -32601 | Metodas arba gebėjimas nerastas    |
| -32602 | Netinkami parametrai               |
| -32603 | Vidinė klaida                      |
| -32000 | A2A galinis taškas išjungtas       |

---

## Integravimo pavyzdžiai

### Python (užklausos)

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

### TypeScript (paimti)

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
