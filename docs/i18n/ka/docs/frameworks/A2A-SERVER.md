# OmniRoute A2A Server Documentation (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-to-Agent Protocol v0.3 — OmniRoute, როგორც ინტელექტუალური მარშრუტიზაციის აგენტი

A2A ინტერფეისს ორი მხარე აქვს:

- **JSON-RPC 2.0** მისამართზე `POST /a2a` (კანონიკური შესვლის წერტილი, განსაზღვრულია `src/app/a2a/route.ts`-ში).
- **REST** მისამართის `/api/a2a/*` ქვეშ, მართვის პანელებისა და ინსტრუმენტებისთვის (სტატუსი, დავალებების სია, გაუქმება).

დავალებების აღრიცხვას ახორციელებს `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, ნაგულისხმევი TTL — 5 წუთი). უნარების დისპეტჩერიზაცია ხორციელდება `A2A_SKILL_HANDLERS`-ის მეშვეობით, ფაილში `src/lib/a2a/taskExecution.ts`.

## აგენტის აღმოჩენა

```bash
curl http://localhost:20128/.well-known/agent.json
```

აბრუნებს აგენტის ბარათს, რომელიც აღწერს OmniRoute-ის შესაძლებლობებს, უნარებსა და ავთენტიფიკაციის მოთხოვნებს.

აგენტის ბარათის `version` ველი მიიღება `process.env.npm_package_version`-იდან (იხილეთ `src/app/.well-known/agent.json/route.ts:13`), ამიტომ ყოველი გამოშვებისას ის ავტომატურად სინქრონიზდება `package.json`-თან.

---

## ავთენტიფიკაცია

ყველა `/a2a` მოთხოვნა საჭიროებს API გასაღებს `Authorization` სათაურის მეშვეობით:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

თუ სერვერზე API გასაღები კონფიგურირებული არ არის, ავთენტიფიკაცია გამოიტოვება.

## ჩართვა

A2A იმართება **Endpoints → A2A** გადამრთველით და ნაგულისხმევად გამორთულია. როდესაც ის გამორთულია,
`GET /api/a2a/status` აბრუნებს `status: "disabled"` და `online: false`; JSON-RPC გამოძახებები
`POST /a2a`-ზე აბრუნებს HTTP 503-ს JSON-RPC შეცდომის კოდით `-32000`.

---

## JSON-RPC 2.0 მეთოდები

### `message/send` — სინქრონული შესრულება

უგზავნის შეტყობინებას უნარს და ელოდება სრულ პასუხს.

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

`smart-routing` სთვის, `metadata.combo` არის `metadata.model` ის აშკარა გადაფარვა კარიბჭის მოთხოვნისთვის; ის იგზავნება როგორც რეალური `model` და არა როგორც იგნორირებული `x-combo` JSON ველი. Gateway-ის ჩვეულებრივი API-გასაღები და თითო სამიზნე ავტორიზაცია კვლავ მოქმედებს. არასწორი ან ცარიელი კომბინაცია უარყოფილია.

შედეგი ასახავს `requested_combo` (დარეკვის განზრახვას), `dispatched_model` (ნამდვილი კარიბჭის მოთხოვნა), `response_model` (კარიბჭის პასუხი) და `confirmed_combo`. ბოლო ველი არის `null`, თუ კარიბჭე აშკარად არ განსაზღვრავს კომბინაციას. A2A გადაწყვეტილების ჟურნალი ატრიბუტებს შესრულებას მხოლოდ დადასტურებულ კომბინაციებს, ინარჩუნებს დაუდასტურებელ მოთხოვნას, როგორც `requestedCombo`.

**პასუხი:**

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

#### არადაბლოკვის რეჟიმი — `configuration.returnImmediately`

`message/send` ნაგულისხმევად ელოდება უნარს. `configuration.returnImmediately: true` ით (A2A 1.0 `SendMessageConfiguration`; პროტო სახელი `return_immediately` ასევე მიიღება), პასუხი ბრუნდება დავალების შექმნისთანავე, ხოლო უნარი გრძელდება. მიჰყევით დავალებას `tasks/get` ით, სანამ მისი მდგომარეობა არ იქნება `completed` (არტეფაქტები დავალებაშია), `failed` (უნარი, რომელიც წარუმატებელია, ტოვებს ერთ `error` არტეფაქტს შეტყობინების გადამტანად; ამოცანას, რომელიც აგრძელებს TTL ს, აქვს ცარიელი `artifacts` მასივი და მისი ბოლო `events` ჩანაწერი ატარებს შეტყობინებას, `Task expired` ან `TTL expired`) ან `cancelled`. უნარის შედეგი `metadata` ( `smart-routing`: მარშრუტის ახსნა, ღირებულების კონვერტი, პოლიტიკის ვერდიქტი) არ ინახება ამოცანაზე: `tasks/get` აბრუნებს არტეფაქტებს და მხოლოდ დაბლოკვის პასუხი ან ნაკადი ატარებს ამ მეტამონაცემებს.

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

**პასუხი:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

როგორც `SendMessage`, იგივე თხოვნა პასუხობს `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. A2A 1.0 კლიენტი შემდეგ მიჰყვება დავალებას `GetTask` ით და აჩერებს მას `CancelTask` ით.

დავალება გრძელდება 5 წუთი: ერთი ჯერ კიდევ გაშვებული, როდესაც მისი TTL ამოიწურება, აღინიშნება `failed`. `smart-routing` უნარი ასევე ზღუდავს მის ზემოთ მოწოდებას, ნაგულისხმევად 30 წმ; დააყენეთ `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` უფრო გრძელი მოთხოვნებისთვის.

### `message/stream` — SSE სტრიმინგი

იგივეა, რაც `message/send`, მაგრამ აბრუნებს სერვერის გაგზავნილ მოვლენებს რეალურ დროში სტრიმინგისთვის.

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

**SSE მოვლენები:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — შეკითხვის დავალების სტატუსი

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0 სახელია `GetTask`, ამოცანა `params.id`. მისი შედეგია თავად დავალება, `task` შეფუთვის გარეშე: მდგომარეობა არის `status.state` ში (`"TASK_STATE_COMPLETED"`), დასრულებული დავალების ტექსტი არის `artifacts` ში და `status.message` ში, ხოლო წარუმატებელი ამოცანა ამბობს, რატომ `status.message` ში.

### `tasks/cancel` — ამოცანის გაუქმება

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0 სახელია `CancelTask`. ის აბრუნებს ამოცანას ისე, როგორც ამას `GetTask` აკეთებს, მდგომარეობით `"TASK_STATE_CANCELED"`.

---

## ხელმისაწვდომი უნარები

OmniRoute ავლენს 6 A2A უნარს `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS` ში. თითოეული უნარის მოდული ცხოვრობს `src/lib/a2a/skills/` ში.

| უნარი                     | ID                   | აღწერა                                                                                                                                                        | ტეგები                      | მაგალითები                                            |
| :------------------------ | :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------- | :---------------------------------------------------- |
| ჭკვიანი მარშრუტიზაცია     | `smart-routing`      | მარშრუტებს აგზავნის მოთხოვნას ოპტიმალურ provider/combo ში OmniRoute ის კომბინირებული ძრავის + ქულის გამოყენებით                                               | მარშრუტიზაცია, პროვაიდერები | "ამ მოწოდების მარშრუტი საუკეთესო მოდელის მეშვეობით"   |
| კვოტების მართვა           | `quota-management`   | აცნობებს თითო პროვაიდერს კვოტის მდგომარეობას, ეხმარება აბონენტებს გადაწყვიტონ, როდის გააკეთონ throttle/switch                                                 | კვოტა, პროვაიდერები         | "შეამოწმეთ კვოტა ანთროპიკისთვის"                      |
| პროვაიდერის აღმოჩენა      | `provider-discovery` | ჩამოთვლილია დაინსტალირებული პროვაიდერები შესაძლებლობებით, თავისუფალი დონის დროშებით, OAuth სტატუსით                                                           | პროვაიდერები, აღმოჩენა      | "რა პროვაიდერები არიან ხელმისაწვდომი?"                |
| ხარჯების ანალიზი          | `cost-analysis`      | აფასებს request/conversation ს ღირებულებას კატალოგის + ბოლო გამოყენების გათვალისწინებით                                                                       | ღირებულება, გამოყენება      | "ამ საუბრის სავარაუდო ღირებულება"                     |
| ჯანმრთელობის ანგარიში     | `health-report`      | აგრეგატები ამომრთველი, გაგრილება, დაბლოკვის მდგომარეობა თითო პროვაიდერზე                                                                                      | ჯანმრთელობა, გამძლეობა      | "ყველა პროვაიდერის ჯანმრთელობის მდგომარეობის ჩვენება" |
| ჩამოთვალეთ შესაძლებლობები | `list-capabilities`  | აბრუნებს აგენტის უნარების სრულ 45 ჩანაწერის კატალოგს (23 API + 21 CLI + 1 კონფიგურაცია), როგორც მარკირების ცხრილი ნედლი SKILL.md URLs კონტექსტის ინექციისთვის | კატალოგი, აღმოჩენა, უნარები | "ჩამოთვალეთ OmniRoute ყველა შესაძლებლობა"             |

> აგენტის ბარათი უნდა ინახებოდეს პირდაპირ 590 პროვაიდერის კატალოგთან შესაბამისობაში; პროვაიდერის რაოდენობა და free/no-auth მეტამონაცემები მიიღება გაშვების რეესტრიდან.

### `list-capabilities` უნარი დეტალი

`list-capabilities` უნარი განსაკუთრებით სასარგებლოა გარე აგენტებისთვის, რომლებმაც უნდა გაარკვიონ, თუ რას ავლენს OmniRoute API ზარების გაგზავნამდე. ის აბრუნებს სტრუქტურირებული ნიშნის ცხრილის არტეფაქტს:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

თითოეული მწკრივი მოიცავს `rawUrl` სვეტს, ასე რომ აგენტებს შეუძლიათ დაუყოვნებლივ მიიღონ სრული SKILL.md. `metadata.totalSkills` ველი ასახავს კატალოგის ზომას (დღეს 45). განხორციელება: `src/lib/a2a/skills/listCapabilities.ts`. აგრეთვე [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (დამხმარე)

JSON-RPC საბოლოო წერტილი `/a2a` არის კანონიკური A2A შესვლის წერტილი. ქვემოთ მოყვანილი REST ბოლო წერტილები უზრუნველყოფს დამხმარე წვდომას დაფებზე და გარე ხელსაწყოებზე:

| ბოლო წერტილი                 | მეთოდი | აღწერა                                                       | ავტორიზაცია                                                                                                     |
| :--------------------------- | :----- | :----------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET    | სერვერის სტატუსი, რეგისტრირებული უნარები                     | (საჯარო)                                                                                                        |
| `/api/a2a/tasks`             | GET    | ჩამოთვალეთ ამოცანები ფილტრებით                               | მართვა ან API გასაღები (იხ. ქვემოთ)                                                                             |
| `/api/a2a/tasks/[id]`        | GET    | მიიღეთ დავალება ID ს მიერ                                    | მართვა ან API გასაღები (იხ. ქვემოთ)                                                                             |
| `/api/a2a/tasks/[id]/cancel` | POST   | გაშვებული დავალების გაუქმება                                 | მართვა ან API გასაღები (იხ. ქვემოთ)                                                                             |
| `/.well-known/agent.json`    | GET    | აგენტის ბარათი (A2A აღმოჩენა)                                | (საჯარო, ქეშირებული 3600s)                                                                                      |
| `/api/a2a/tasks`             | POST   | შემომავალი დელეგაცია OmniConductor ფლოტში (დირიჟორი PRD RF5) | იგივეა, რაც `GET`, პლუს `OMNIROUTE_API_KEY`, თუ დაყენებულია, როდესაც `REQUIRE_API_KEY` გამორთულია; `a2aEnabled` |

ვინ გაივლის `/api/a2a/tasks*` მარშრუტებს, დამოკიდებულია შესვლაზე და API-გასაღების პარამეტრებზე:

- `requireLogin=true` (ნაგულისხმევი): შუა პროგრამული უზრუნველყოფა აღიარებს მხოლოდ მენეჯმენტის სერთიფიკატებს (დაფის სესია, `manage` -scope API გასაღები, `oma_` წვდომის ნიშანი) და `OMNIROUTE_API_KEY`. მარტივი დასკვნის გასაღები იღებს `403`. `Authorization` სათაურში შუა პროგრამა იღებს მხოლოდ `OMNIROUTE_API_KEY`, როგორც `Bearer <key>`; შიშველი გასაღები ან ჩანართი `Bearer` შემდეგ იღებს `401`.
- `requireLogin=false`, ან loopback ფანჯარა ჩასვლამდე: `REQUIRE_API_KEY=true` ით მიიღება ნებისმიერი მოქმედი OmniRoute API გასაღები ან მართვის რწმუნებათა სიგელები და ანონიმური აბონენტები იღებენ `401`; ერთად `REQUIRE_API_KEY` off მარშრუტები ღიაა.
- `POST /api/a2a/tasks` დამატებით მოითხოვს `OMNIROUTE_API_KEY` `Authorization` სათაურში, როდესაც ეს ცვლადი დაყენებულია და `REQUIRE_API_KEY` გამორთულია. სხვა სათაურები, როგორიცაა `x-api-key`, იქ არ ითვლება. შესვლის გამორთვის ან ჩასვლამდე გასაღები გადის `Bearer` პრეფიქსით ან მის გარეშე; შესვლის ჩართვის შემთხვევაში, მხოლოდ `Bearer <key>` გადის შუა პროგრამას.

სადაც სერთიფიკატია საჭირო, `read` -scope `oma_` ჟეტონი მუშაობს მხოლოდ `GET` ზე.

**შემომავალი დირიჟორის დელეგაცია (`POST /api/a2a/tasks`):** გარე A2A აგენტები ანაწილებენ კოდირების სამუშაოს OmniConductor ფლოტს OmniRoute მეშვეობით. სხეული: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — მხოლოდ დირიჟორის ფლოტის უნარები (აგენტის ბარათზე გამოცხადებული) დელეგირებადია; `metadata.conductor.repo.url` საჭიროა (ფლოტი მუშაობს git repos-ზე). მარშრუტი ითარგმნება ჰაბის `POST /v1/tasks`, სერვერის მხარეს `CONDUCTOR_ORCHESTRATOR_TOKEN` გამოყენებით (fallback `CONDUCTOR_HUB_TOKEN`) და აბრუნებს `201 { conductor_task_id, state: "submitted" }`; ამოცანის მდგომარეობები უკან მიედინება SSE→A2A სარკეში (RF1) და ჩანს `GET /api/a2a/tasks?skill=conductor` მეშვეობით.

---

## ახალი უნარის დამატება

1. **შექმენით უნარების ფაილი:** `src/lib/a2a/skills/<your-skill>.ts`

   ასინქრონული `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>` ფუნქციის ექსპორტი. მიჰყევით არსებული უნარების ფორმას, როგორიცაა `smartRouting.ts`. თუ უნარ-ჩვევა დაბრუნდება OmniRoute ში HTTP ზე, შექმენით სათაურები `buildSelfLoopHeaders(caller)` ით `src/lib/a2a/selfLoopAuth.ts` დან ისე, რომ ზარი განხორციელდეს A2A აბონენტის კლავიშით და არა `OMNIROUTE_API_KEY` და გადასვით `redirect: "error"` `fetch` ზე, ასე რომ გადამისამართება არასოდეს მიიღებს კლავიშს. დამხმარე მხოლოდ სათაურებს აშენებს; თითოეული უნარი თავად ადგენს გადამისამართების პოლიტიკას. ის აგდებს `UnsafeSelfLoopTargetError`, ვიდრე აერთებს კლავიშს, როდესაც გადაჭრილი ბაზის URL არის ჩვეულებრივი http კერძო ქსელის გარეთ (loopback, კონტეინერის ან სერვისის სახელი და პირადი მისამართები კარგია) ან ფლობს რწმუნებათა სიგელებს, ასე რომ, უნარმა, რომელიც გადაყლაპავს უარყოფილ ზარებს, უნდა თავიდან აიცილოს ეს შეცდომა.

2. **რეგისტრაციის დამმუშავებელი:** `src/lib/a2a/taskExecution.ts` ში დაამატეთ ჩანაწერი `A2A_SKILL_HANDLERS` ში:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **აგენტის ბარათში გამოვლენა:** `src/lib/a2a/agentCardMetadata.ts` ში (გაზიარებული `/.well-known/agent.json` და `/.well-known/agent-card.json`), დაამატეთ `skills` მასივს:

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **დაწერეთ ტესტები:** `tests/unit/a2a-<your-skill>.test.ts`. დაფარეთ ბედნიერი გზა + შეცდომის გზა.

5. **დოკუმენტი** ახალი უნარი ამ ფაილის `Available Skills` ცხრილში.

---

## დავალების TTL

დავალებებს ვადა ეწურებათ `ttlMinutes`-ის შემდეგ (ნაგულისხმევად 5 წუთი) — ეს კონფიგურირდება `A2ATaskManager`-ის კონსტრუქტორში, მისამართზე `src/lib/a2a/taskManager.ts:82`. შესაცვლელად შექმენით `A2ATaskManager`-ის ინიციალიზაციის განშტოება და გადასცით განსხვავებული მნიშვნელობა (მაგ., `new A2ATaskManager(15)` 15-წუთიანი TTL-ისთვის). ფონური ინტერვალი ვადაგასულ დავალებებს ყოველ 60 წამში ასუფთავებს.

---

## დავალების სასიცოცხლო ციკლი

```
submitted → working → completed
                    → failed
                    → cancelled
```

- დავალებებს ნაგულისხმევად 5 წუთის შემდეგ ეწურებათ ვადა (იხილეთ [დავალების TTL](#task-ttl))
- საბოლოო მდგომარეობებია: `completed`, `failed`, `cancelled`
- მოვლენების ჟურნალი მდგომარეობის თითოეულ ცვლილებას აღრიცხავს

---

## შეცდომის კოდები

| კოდი   | მნიშვნელობა                                     |
| :----- | :---------------------------------------------- |
| -32700 | გარჩევის შეცდომა (არასწორი JSON)                |
| -32600 | არასწორი მოთხოვნა / ავტორიზაცია არ არის გავლილი |
| -32601 | მეთოდი ან უნარი ვერ მოიძებნა                    |
| -32602 | არასწორი პარამეტრები                            |
| -32603 | შიდა შეცდომა                                    |
| -32000 | A2A საბოლოო წერტილი გამორთულია                  |

---

## ინტეგრაციის მაგალითები

### პითონი (მოთხოვნები)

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

### TypeScript (მოტანა)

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
