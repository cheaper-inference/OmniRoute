# OmniRoute A2A Server Documentation (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-to-Agent Protocol v0.3 — Akıllı bir yönlendirme aracısı olarak OmniRoute

A2A yüzeyi iki arayüze sahiptir:

- `POST /a2a` adresinde **JSON-RPC 2.0** (standart giriş noktası, `src/app/a2a/route.ts` içinde tanımlanmıştır).
- Panolar ve araçlar için `/api/a2a/*` altında **REST** (durum, görev listesi, iptal).

Görevler `A2ATaskManager` tarafından izlenir (`src/lib/a2a/taskManager.ts`, varsayılan TTL 5 dakikadır). Yetenekler, `src/lib/a2a/taskExecution.ts` içindeki `A2A_SKILL_HANDLERS` aracılığıyla yönlendirilir.

## Aracı Keşfi

```bash
curl http://localhost:20128/.well-known/agent.json
```

OmniRoute'un kabiliyetlerini, yeteneklerini ve kimlik doğrulama gereksinimlerini açıklayan Aracı Kartı'nı döndürür.

Aracı Kartı'nın `version` alanı `process.env.npm_package_version` kaynağından alınır (bkz. `src/app/.well-known/agent.json/route.ts:13`); böylece her sürümde `package.json` ile otomatik olarak senkronize kalır.

---

## Kimlik Doğrulama

Tüm `/a2a` istekleri, `Authorization` üstbilgisi aracılığıyla bir API anahtarı gerektirir:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Sunucuda herhangi bir API anahtarı yapılandırılmamışsa kimlik doğrulama atlanır.

## Etkinleştirme

A2A, **Endpoints → A2A** anahtarıyla kontrol edilir ve varsayılan olarak devre dışıdır. Devre dışı olduğunda,
`GET /api/a2a/status`, `status: "disabled"` ve `online: false` bildirir; `POST /a2a` adresine yapılan JSON-RPC çağrıları,
`-32000` JSON-RPC hata koduyla HTTP 503 döndürür.

---

## JSON-RPC 2.0 Yöntemleri

### `message/send` — Senkron Yürütme

Yeteneğe bir mesaj gönderir ve tam yanıtı bekler.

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

`smart-routing` için `metadata.combo`, ağ geçidi isteği için `metadata.model` açık bir şekilde geçersiz kılınmasıdır; göz ardı edilen `x-combo` JSON alanı olarak değil, gerçek `model` olarak gönderilir. Ağ geçidinin normal API anahtarı ve hedef başına yetkilendirme hâlâ geçerlidir. Geçersiz veya boş bir kombinasyon reddedilir.

Sonuç `requested_combo` (arayanın amacı), `dispatched_model` (gerçek ağ geçidi isteği), `response_model` (ağ geçidi yanıtı) ve `confirmed_combo` ortaya çıkarır. Ağ geçidi açıkça bir komboyu tanımlamadığı sürece son alan `null`. A2A karar günlükleri, yürütmeyi yalnızca onaylanmış bir kombinasyona bağlar ve onaylanmamış bir isteği `requestedCombo` olarak tutar.

**Cevap:**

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

#### Engellemesiz mod — `configuration.returnImmediately`

`message/send` varsayılan olarak beceriyi bekler. `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; `return_immediately` proto adı da kabul edilir) ile, görev oluşturulur oluşturulmaz beceri çalışmaya devam ederken yanıt geri gelir. Durumu `completed` (yapılar görevin üzerindedir), `failed` (başarısız olan bir beceri, mesajı taşıyan bir `error` yapıtı bırakır; TTL aşan bir görevin boş bir `artifacts` dizisi vardır ve son `events` girişi, `Task expired` veya `TTL expired` mesajını taşır) veya `cancelled` olana kadar `tasks/get` ile görevi izleyin. Becerinin sonucu `metadata` ( `smart-routing` için: yönlendirme açıklaması, maliyet zarfı, politika kararı) görevde saklanmaz: `tasks/get` yapıtları döndürür ve yalnızca engelleme yanıtı veya akış bu meta verileri taşır.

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

**Cevap:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

`SendMessage` olarak adlandırılan aynı istek `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }` cevap verir. Bir A2A 1.0 istemcisi daha sonra görevi `GetTask` ile takip eder ve `CancelTask` ile durdurur.

Bir görev 5 dakika sürer: TTL süresi dolduğunda hala çalışmakta olan görev `failed` olarak işaretlenir. `smart-routing` becerisi ayrıca yukarı akış çağrısını varsayılan olarak 30 saniyeyle sınırlar; Daha uzun istekler için `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` ayarlayın.

### `message/stream` — SSE Akışı

`message/send` ile aynıdır ancak gerçek zamanlı akış için Sunucudan Gönderilen Olayları döndürür.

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

**SSE Etkinlikleri:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Sorgu Görev Durumu

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0'ın adı `GetTask` ve görev `params.id`. Bunun sonucu, `task` sarmalayıcısı olmadan görevin kendisidir: durum `status.state` (`"TASK_STATE_COMPLETED"`) içindedir, tamamlanmış bir görevin metni `artifacts` ve `status.message` içindedir ve başarısız bir görev nedenini `status.message` içinde belirtir.

### `tasks/cancel` — Bir Görevi İptal Etme

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0'ın adı `CancelTask`. Görevi `GetTask` yaptığı gibi `"TASK_STATE_CANCELED"` durumuyla döndürür.

---

## Mevcut Beceriler

OmniRoute `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS` ile bağlantılı 6 A2A becerisini ortaya koyuyor. Her beceri modülü `src/lib/a2a/skills/` bulunur.

| Yetenek             | ID                   | Tanım                                                                                                                                                      | Etiketler                 | Örnekler                                        |
| :------------------ | :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------ | :---------------------------------------------- |
| Akıllı Yönlendirme  | `smart-routing`      | OmniRoute kombo motoru + puanlamasını kullanarak bir istemi en uygun provider/combo yönlendirir                                                            | yönlendirme, sağlayıcılar | "Bu istemi en iyi model aracılığıyla yönlendir" |
| Kota Yönetimi       | `quota-management`   | Sağlayıcı başına kota durumu raporu, arayanların ne zaman throttle/switch yapacaklarına karar vermelerine yardımcı olur                                    | kota, sağlayıcılar        | "Antropik kotayı kontrol edin"                  |
| Sağlayıcı Keşfi     | `provider-discovery` | Yetenekleri, ücretsiz katman işaretlerini ve OAuth durumunu içeren yüklü sağlayıcıları listeler                                                            | sağlayıcılar, keşif       | "Hangi sağlayıcılar mevcut?"                    |
| Maliyet Analizi     | `cost-analysis`      | Katalog + son kullanımına göre bir request/conversation maliyetini tahmin eder                                                                             | maliyet, kullanım         | "Bu görüşmenin maliyetini tahmin edin"          |
| Sağlık Raporu       | `health-report`      | Sağlayıcı başına devre kesiciyi, bekleme süresini ve kilitleme durumunu toplar                                                                             | sağlık, dayanıklılık      | "Tüm sağlayıcıların sağlık durumunu göster"     |
| Yetenekleri Listele | `list-capabilities`  | 45 girişli tam Ajan Becerileri kataloğunu (23 API + 21 CLI + 1 config), bağlam ekleme için ham SKILL.md URLs içeren bir işaretleme tablosu olarak döndürür | katalog, keşif, beceriler | "Tüm OmniRoute yeteneklerini listele"           |

> Temsilci Kartı, canlı 590 sağlayıcı kataloğuyla uyumlu tutulmalıdır; sağlayıcı sayıları ve free/no-auth meta verileri çalışma zamanı kayıt defterinden alınır.

### `list-capabilities` Beceri Detayı

`list-capabilities` becerisi, API çağrılarını göndermeden önce OmniRoute neyi açığa çıkardığını keşfetmesi gereken harici aracılar için özellikle kullanışlıdır. Yapılandırılmış bir işaretleme tablosu yapıtı döndürür:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Her satır `rawUrl` sütununu içerir, böylece aracılar SKILL.md tamamını anında alabilir. `metadata.totalSkills` alanı katalog boyutunu yansıtır (bugün 45). Uygulama: `src/lib/a2a/skills/listCapabilities.ts`. Ayrıca bkz. [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (yardımcı)

JSON-RPC uç noktası `/a2a` kurallı A2A giriş noktasıdır. Aşağıdaki REST uç noktaları, kontrol panelleri ve harici araçlar için yardımcı erişim sağlar:

| Uç nokta                     | Yöntem | Tanım                                                     | Yetki                                                                                              |
| :--------------------------- | :----- | :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET    | Sunucu durumu, kayıtlı beceriler                          | (halk)                                                                                             |
| `/api/a2a/tasks`             | GET    | Görevleri filtrelerle listeleme                           | yönetim veya API anahtarı (aşağıya bakın)                                                          |
| `/api/a2a/tasks/[id]`        | GET    | ID tarafından görev alın                                  | yönetim veya API anahtarı (aşağıya bakın)                                                          |
| `/api/a2a/tasks/[id]/cancel` | POST   | Çalışan görevi iptal et                                   | yönetim veya API anahtarı (aşağıya bakın)                                                          |
| `/.well-known/agent.json`    | GET    | Temsilci Kartı (A2A keşfi)                                | (genel, önbelleğe alınmış 3600'ler)                                                                |
| `/api/a2a/tasks`             | POST   | OmniConductor filosuna gelen delegasyon (İletken PRD RF5) | `GET` ile aynı, ayrıca `REQUIRE_API_KEY` kapalıyken ayarlanırsa `OMNIROUTE_API_KEY` ; `a2aEnabled` |

`/api/a2a/tasks*` rotalarına kimin ulaşacağı, oturum açma ve API anahtarı ayarlarına bağlıdır:

- `requireLogin=true` (varsayılan): ara yazılım yalnızca yönetim kimlik bilgilerini (kontrol paneli oturumu, `manage` -scope API anahtarı, `oma_` erişim belirteci) ve `OMNIROUTE_API_KEY` kabul eder. Düz bir çıkarım anahtarı `403` değerini alır. `Authorization` başlığında ara katman yazılımı yalnızca `OMNIROUTE_API_KEY` `Bearer <key>` olarak alır; `Bearer` `401` aldıktan sonra çıplak bir anahtar veya sekme.
- `requireLogin=false` veya katılımdan önceki geridöngü penceresi: `REQUIRE_API_KEY=true` ile herhangi bir geçerli OmniRoute API anahtarı veya yönetim kimlik bilgisi kabul edilir ve anonim arayanlar `401` alır; `REQUIRE_API_KEY` kapalıyken rotalar açıktır.
- `POST /api/a2a/tasks` additionally requires `OMNIROUTE_API_KEY` in the `Authorization` header when that variable is set and `REQUIRE_API_KEY` is off. Other headers, such as `x-api-key`, do not count there. With login off or before onboarding the key passes with or without a `Bearer` prefix; with login on, only `Bearer <key>` gets past the middleware.

Kimlik bilgisinin gerekli olduğu durumlarda `read` -scope `oma_` belirteci yalnızca `GET` için çalışır.

**Gelen İletken heyeti (`POST /api/a2a/tasks`):** harici A2A aracıları kodlama işini OmniRoute aracılığıyla OmniConductor filosuna devreder. Gövde: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — yalnızca İletken filosu becerileri (Acente Kartında açıklananlar) devredilebilir; `metadata.conductor.repo.url` gereklidir (filo git repoları üzerinde çalışır). Rota, sunucu tarafı `CONDUCTOR_ORCHESTRATOR_TOKEN` (geri dönüş `CONDUCTOR_HUB_TOKEN`) kullanarak hub'ın `POST /v1/tasks` çevirir ve `201 { conductor_task_id, state: "submitted" }` değerini döndürür; görev durumları SSE→A2A aynası (RF1) üzerinden geriye doğru akar ve `GET /api/a2a/tasks?skill=conductor` aracılığıyla görülebilir.

---

## Yeni Bir Beceri Ekleme

1. **Beceri dosyası oluştur:** `src/lib/a2a/skills/<your-skill>.ts`

   Bir eşzamansız işlevi `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>` dışa aktarın. `smartRouting.ts` gibi mevcut becerilerin şeklini takip edin. Beceri HTTP üzerinden OmniRoute geri çağrı yaparsa, başlıkları `src/lib/a2a/selfLoopAuth.ts` `buildSelfLoopHeaders(caller)` ile oluşturun, böylece çağrı `OMNIROUTE_API_KEY` değil A2A arayanın anahtarıyla çalışır ve `redirect: "error"` `fetch` iletin, böylece yönlendirme asla anahtarı alamaz. Yardımcı yalnızca üstbilgileri oluşturur; her beceri yönlendirme politikasını kendisi belirler. Çözümlenen temel URL özel ağın dışında düz http olduğunda (geri döngü, bir kapsayıcı veya hizmet adı ve özel adresler uygundur) veya kimlik bilgilerini tuttuğunda, bir anahtar eklemek yerine `UnsafeSelfLoopTargetError` atar; bu nedenle, reddedilen çağrıları yutan bir becerinin bu hatayı yeniden atması gerekir.

2. **Kayıt işleyicisi:** `src/lib/a2a/taskExecution.ts` `A2A_SKILL_HANDLERS` bir giriş ekleyin:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Temsilci Kartında Gösterim:** `src/lib/a2a/agentCardMetadata.ts` ( `/.well-known/agent.json` ve `/.well-known/agent-card.json` tarafından paylaşılır), `skills` dizisine şunu ekleyin:

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Testleri yazın:** `tests/unit/a2a-<your-skill>.test.ts`. Mutlu yolu + hata yolunu örtün.

5. **Belge** bu dosyanın `Available Skills` tablosundaki yeni beceri.

---

## Görev TTL'si

Görevlerin süresi `ttlMinutes` sonrasında (varsayılan 5 dakika) dolar — bu değer `src/lib/a2a/taskManager.ts:82` konumundaki `A2ATaskManager` constructor'ında yapılandırılır. Özelleştirmek için `A2ATaskManager` örneklemesini fork'layın ve farklı bir değer iletin (ör. 15 dakikalık TTL için `new A2ATaskManager(15)`). Bir arka plan aralığı, süresi dolmuş görevleri her 60 saniyede bir temizler.

---

## Görev Yaşam Döngüsü

```
gönderildi → çalışıyor → tamamlandı
                       → başarısız
                       → iptal edildi
```

- Görevlerin süresi varsayılan olarak 5 dakika sonra dolar (bkz. [Görev TTL'si](#task-ttl))
- Sonlandırıcı durumlar: `completed`, `failed`, `cancelled`
- Olay günlüğü her durum geçişini izler

---

## Hata Kodları

| Kod    | Anlamı                            |
| :----- | :-------------------------------- |
| -32700 | Ayrıştırma hatası (geçersiz JSON) |
| -32600 | Geçersiz istek / Yetkisiz         |
| -32601 | Yöntem veya beceri bulunamadı     |
| -32602 | Geçersiz parametreler             |
| -32603 | Dahili hata                       |
| -32000 | A2A uç noktası devre dışı         |

---

## Entegrasyon Örnekleri

### Python (istekler)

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

### TypeScript (getir)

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
