# Skills Framework (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Gerçeğin kaynağı:** `src/lib/skills/` ve `src/app/api/skills/`

OmniRoute dil modellerinin (ve operatörlerin) dosya sistemi okumalarından ve HTTP isteklerinden korumalı alanda kod yürütmeye ve seçilmiş pazar becerilerine kadar yeniden kullanılabilir — yetenekleri oluşturmasına olanak tanıyan genişletilebilir bir Beceri çerçevesi sunar.

Beceri, sürümlendirilmiş, şema tanımlı bir iş birimidir. OmniRoute giden isteklere araç tanımları gibi becerileri enjekte edebilir, modelden geri gelen araç çağrılarını engelleyebilir, eşleşen işleyiciyi çalıştırabilir ve sunucuya ait araç döngüsü açıkken akış dışı isteklerde, görüşmenin devam edebilmesi için sonucu modele geri besleyebilir (bkz. [Akış ve Sunucuya Ait Araç Döngüsü](#streaming-and-the-server-owned-tool-loop) ). Model hiçbir zaman — uygulamasını yalnızca araç arayüzünü görmez.

---

## Temsilci Becerileri ve Omni Becerileri

OmniRoute iki farklı fakat tamamlayıcı beceri sistemi vardır:

| Boyut               | **Çok Yönlü Beceriler** (bu belge)                                 | **Temsilci Becerileri**                                                               |
| :------------------ | :----------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| Amaç                | LLM araç enjeksiyonu + korumalı alanda yürütme                     | Harici temsilcilerin keşfetmesi ve kullanması için SKILL.md kataloğu                  |
| Gerçeğin kaynağı    | `src/lib/skills/` + pazar yeri                                     | `src/lib/agentSkills/` + `skills/` dizini                                             |
| Çalışma zamanı modu | Giden isteklere enjekte edilir, araç çağrısı olaylarında yürütülür | Statik işaretleme kataloğu + REST/MCP/A2A keşif uç noktaları                          |
| Kim kullanıyor      | OmniRoute kendisi (birleşik yönlendirme, gelen LLM çağrıları)      | Harici aracılar, MCP istemcileri, A2A orkestratörleri                                 |
| Saymak              | Değişken (pazaryeri odaklı)                                        | 45 katalog girişi (23 API + 21 CLI + 1 config)                                        |
| Biçim               | araç şeması + işleyicisi ile `SkillDefinition`                     | `SKILL.md` ön madde + işaretleme gövdesi                                              |
| Keşif               | `/api/skills/*` REST + `omniroute_skills_*` MCP                    | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Çok Yönlü Beceriler** — yürütme motorudur, bir LLM bir aracı çağırdığında OmniRoute ne yapabileceğini tanımlarlar.

**Temsilci Becerileri** OmniRouteREST API ve CLI, doğrudan aracı istemlerine beslenebilecek yapılandırılmış SKILL.md dosyalarıyla birlikte, harici aracılara _nasıl kullanılacağını_ açıkladıkları — dokümantasyon kataloğudur.

Aracı Becerileri kataloğu, oluşturucu, MCP araçları ve A2A becerisi için bkz [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Kavramlar

### Beceri Kaynakları

Aynı kayıtta üç beceri kaynağı bir arada bulunur:

1. **Yerleşik beceriler** (`src/lib/skills/builtins.ts`) — OmniRoute ile birlikte gönderilir. Yaygın vakaları ele alın:
   - `file_read`, `file_write` — `<DATA_DIR>/skills/workspaces/<hashed-key>/` altındaki API anahtarı başına sanal alan çalışma alanı
   - `http_request` — HTTP ile `guard: "public-only"` `safeOutboundFetch` giden
   - `web_search` — önbelleğe alma özelliğine sahip takılabilir arama sağlayıcısı (`executeWebSearch`)
   - `eval_code` — Docker korumalı alanda `node` veya `python` yürütme
   - `execute_command` — Docker korumalı alanlı kabuk komutu
2. **SkillsMP** ( OmniRoute Pazaryeri) — `https://skillsmp.com/api/v1/skills/search` getirildi. Ayarlar'da `skillsmpApiKey` gerektirir.
3. **SkillsSH** (`skills.sh` topluluk kataloğu) — `https://skills.sh/api/search` getirildi. Yetkilendirmeye gerek yok; GitHub raw'dan alınan SKILL.md içeriği.

Tek bir "aktif sağlayıcı", kontrol panelinin hangi katalogdan yüklendiğini kontrol eder (`src/lib/skills/providerSettings.ts`). Altına geç** Ayarlar → Bellek ve Beceriler** . Varsayılan: `skillsmp`.

### Beceri Kimliği

Beceriler, bellek içi kayıt defterinde (`src/lib/skills/registry.ts`) `name@version` tarafından anahtarlanır. Sürüm semver (`^\d+\.\d+\.\d+$`) olmalıdır. `resolveVersion()`, `^`, `~`, `>`, `>=`, `<`, `<=`, `==` ve tam eşleşme kısıtlamalarını anlar.

### Beceri Modu

Her becerinin ne zaman enjekte edileceğini kontrol eden bir çalışma zamanı modu vardır:

| Mod    | Davranış                                                                                          |
| ------ | ------------------------------------------------------------------------------------------------- |
| `on`   | Her zaman takım tanımı olarak enjekte edildi                                                      |
| `off`  | Asla enjekte edilmez, asla çalıştırılamaz                                                         |
| `auto` | Gelen talebe karşılık puan; yalnızca ≥ `AUTO_MIN_SCORE` puanı varsa enjekte edilir (varsayılan 3) |

`auto` Marketplace'te yüklenen beceriler için varsayılandır. `enabled=true` ve `mode="off"` birlikte "kayıtlı ancak etkin değil" anlamına gelir — `enabled` eski sütun aracılığıyla değiştirmesi aynı zamanda `mode` de etkiler, böylece eski kod yolları tutarlı kalır (`src/app/api/skills/[id]/route.ts`).

Beceriler yalnızca OmniRoute akış dışı çalıştırdığı isteklere enjekte edilir, dolayısıyla mod ne olursa olsun `"stream": true` ile yapılan bir istek normalde hiçbir şey almaz. Bkz. [Akış ve Sunucuya Ait Araç Döngüsü](#streaming-and-the-server-owned-tool-loop).

### Durum (infazlar)

Beceri uygulamaları `skill_executions` tablosunda aşağıdaki durumlarla (`src/lib/skills/types.ts`) izlenir:

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Kayıt Defteri Önbelleği

`SkillRegistry` 60 saniyelik TTL önbelleğe (`registry.ts:14`) sahip bir singleton'dur. `loadFromDatabase()` bağımsızdır ve `pendingLoad` aracılığıyla eşzamanlı çağrıları tekilleştirir. Herhangi bir yazma (`register`/`unregister`/`unregisterById`) önbelleği geçersiz kılar. Sürümleri `getSkillVersions(name)` ve `resolveVersion(name, constraint)` aracılığıyla arayın.

### Sağlayıcı Farkında Enjeksiyon

`src/lib/skills/injection.ts` `injectSkills()` kayıtlı becerileri sağlayıcıya özel araç tanımlarına dönüştüren giriş noktasıdır:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Araç adı `name@version` olarak kodlanmıştır, böylece model onu geri çağırdığında işleyici doğru sürümü seçebilir.

### AUTO Puanlaması

`mode="auto"` olduğunda, her aday beceri istek bağlamına göre puanlanır ( `injection.ts` `scoreAutoSkill()` ):

| Sinyal                                                     | Puanlar          |
| ---------------------------------------------------------- | ---------------- |
| Beceri adı bağlamda birebir görünüyor                      | +6               |
| Her ad belirteci bir bağlam belirteciyle eşleşir           | +2               |
| Her etiket alt dizesi bağlamla eşleşir                     | +3               |
| Her açıklama jetonu bağlamla eşleşir                       | +1               |
| Arka plan nedeni bir ad belirteciyle eşleşiyor             | Jeton başına + 2 |
| Arka plan nedeni bir etiketle eşleşiyor                    | Jeton başına + 2 |
| Etiketlerdeki sağlayıcı ipucu istek sağlayıcıyla eşleşiyor | +2 / −2          |

`score >= AUTO_MIN_SCORE = 3` ile en iyi `AUTO_MAX_SKILLS = 5` becerileri enjekte edilir. Bağlar `installCount` (desc) ve ardından alfabetik ad (`injection.ts:225-235`) ile bozulur.

### Araç Çağrısını Durdurma

`src/lib/skills/interception.ts` `handleToolCallExecution()` yukarı akış bir araç çağırma yanıtı döndürdükten sonra sohbet işleyicisi tarafından çağrılır:

1. `extractToolCalls()` sağlayıcıya özel şekilleri okur (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Yerleşik araç takma adları (örneğin `omniroute_web_search` → `web_search`) öncelikle çözümlenir. Yerleşik işleyiciler satır içi çalışır.
3. Diğer her şey `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` üzerinden geçer.
4. Sonuçlar yanıta tekrar eklenir: Sohbet Tamamlamalarında bir `tool_results` dizisi, Yanıtlar API `function_call_output` öğeleri ve Anthropic Mesajlarında düz yardımcı metin blokları, çünkü Anthropic yalnızca kullanıcı mesajlarında `tool_result` bloklarını kabul eder. Bunun istisnası, `server_tool_use` + `web_search_tool_result` çifti haline gelen `omniroute_web_search`.

yürütme bağlamındaki `customSkillExecutionEnabled` yalnızca yerleşik müdahaleye izin verecek şekilde `false` olarak ayarlanabilir (kullanıcı tanımlı işleyicileri açıkça devre dışı bırakan istek yolları tarafından kullanılır).

### Akış ve Sunucuya Ait Araç Döngüsü

Beceriler ve yerleşik bellek araçları yalnızca OmniRoute akış dışı (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) çalıştırdığı isteklere eklenir. OmniRoute araç çağrılarını yalnızca akış dışı yolda durdurur ve akış istemcisi araçlarını kendisi çalıştırır; dolayısıyla `"stream": true` ile yapılan bir istek, hiçbir enjekte edilmiş araç almaz ve hiçbir zaman bildirmediği bir aracı teslim etmez. Bunun istisnası, OmniRoute kendi geri dönüşüyle değiştirdiği bir `web_search` aracını bildiren akışlı Yanıtlar API istemcisi veya Cursor yönlendirilen bir Claude istemcisidir: OmniRoute akış dışı isteği çalıştırır ve son yanıtı SSE (`open-sse/handlers/chatCore.ts`) olarak yeniden oynatır, bu nedenle aşağıdaki akış dışı kuralları izler. Beceri veya belleğe ihtiyaç duyan bir akış aracısı, `omniroute_skills_*` araçlarını (bkz. [MCP Araçları](#mcp-tools) ) ve `omniroute_memory_*` araçlarını kullanarak MCP üzerinden çağırabilir.

Akış dışı bir istekte, model enjekte edilen bir beceriyi çağırdıktan sonra ne olacağı, varsayılan olarak kapalı olan `SERVER_OWNED_TOOL_LOOP_ENABLED` özellik bayrağına ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) bağlıdır:

- **Bayrak kapalı (varsayılan).** OmniRoute [Araç Çağrısını Durdurma](#tool-call-interception) bölümünde açıklandığı gibi beceriyi çalıştırır ve sonucu yanıta ekler, ancak modeli tekrar çağırmaz, dolayısıyla model sonucu asla görmez. Sohbet Tamamlamalarında yanıt hala modelin araç çağrısıyla (`finish_reason: "tool_calls"`) bitiyor ve çıktıyı `tool_results` cinsinden taşıyor. Devam etmek için müşterinin sonucu geri göndermesi gerekir.
- **Bayrak açık.** Sohbet Tamamlamaları (`/v1/chat/completions`) ve Anthropic Mesajları (`/v1/messages`) için OmniRoute, beceri sonuçlarını modele geri gönderir ve modelin bir sonraki cevabını (`src/lib/skills/serverOwnedToolLoop.ts`) döndürür. 120 saniyelik bir bütçe (`LOOP_BUDGET_MS`) dahilinde en fazla 3 takip araması (`MAX_FOLLOW_UPS`) yapar. Döngü erken durur ve model aynı zamanda müşterinin bildirdiği bir aracı çağırdığında, araç çıktısı boyut sınırına ulaştığında veya takip sayısı veya zaman bütçesi bittiğinde yanıt o ana kadar toplanan beceri sonuçlarını taşır.

Döngü yalnızca bu iki APIs için çalışır. Bayrak ne derse desin (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`), hiçbir zaman akış istekleri için veya Yanıtlar API (`/v1/responses`) için çalışmaz. Akış isteklerinde çalıştırılması [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) izlenir.

---

## Docker Korumalı Alanı

Yerleşik olmayan kod yolları (`eval_code`, `execute_command`), `SandboxRunner` (`src/lib/skills/sandbox.ts`) aracılığıyla Docker içinde çalışır. Her konteyner şu seçeneklerle başlatılır:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (readOnly=true olduğunda)
```

Varsayılanlar (`SandboxRunner.DEFAULT_CONFIG`):

| Alan             | Varsayılan      | Notlar                                                  |
| ---------------- | --------------- | ------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | `--cpus` seçeneğine aktarılmadan önce 1000'e bölünür    |
| `memoryLimit`    | 256 MB          | Kesin sınır                                             |
| `timeout`        | 30000 ms        | `SIGTERM` + `docker kill` ile kontrollü sonlandırma     |
| `networkEnabled` | `false`         | `--network none` olur                                   |
| `readOnly`       | `true`          | Kök FS salt okunurdur; `/tmp` ve `/workspace` tmpfs'tir |

Kapatma işlemleri için `SandboxRunner.kill(id)` ve `killAll()` kullanıma sunulur; çalışan konteynerler `runningContainers: Map<string, ChildProcess>` içinde izlenir.

### Korumalı Alan Ortam Değişkenleri

`src/lib/skills/builtins.ts` içindeki `process.env` aracılığıyla yapılandırılır:

| Ortam Değişkeni                   | Varsayılan       | Amaç                                                                                          |
| --------------------------------- | ---------------- | --------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | `file_read` ve `file_write` için sınır                                                        |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request` yanıt gövdesi için sınır                                                       |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Çağırana döndürülen stdout/stderr için sınır                                                  |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Korumalı alandaki komutlar için varsayılan zaman aşımı; en fazla 60 s                         |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Dış erişim için ana geçit. Çağrı bazında etkinleştirmek için `1` veya `true` olarak ayarlayın |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (aşağıya bakın)  | Docker imajlarının virgülle ayrılmış izin listesi                                             |

Varsayılan izin verilen imajlar: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. `SKILLS_ALLOWED_SANDBOX_IMAGES` aracılığıyla yapılan eklemeler varsayılanlarla birleştirilir; bilinmeyen imajlar `normalizeImage()` tarafından reddedilir.

> Not: Ayrı bir `SKILLS_EXECUTION_TIMEOUT_MS` ortam değişkeni yoktur. Korumalı alan dışındaki işleyicinin zaman aşımı, `SkillExecutor` içinde (`executor.ts:13`) 30 s olarak sabit kodlanmıştır; ancak çalışma zamanında `skillExecutor.setTimeout(ms)` aracılığıyla geçersiz kılınabilir.

### Çalışma Alanı Yalıtımı

`file_read` ve `file_write`, her yolu `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` konumundaki API anahtarı başına ayrılmış çalışma alanına göre çözümler. Yol geçişi (`..`) ve yasaklı bölümler (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`), herhangi bir disk G/Ç işleminden önce reddedilir.

### HTTP Güçlendirmesi

`http_request` (`builtins.ts:257`):

- Yöntem izin listesi: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Engellenen giden başlıklar: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Yönlendirmeler devre dışıdır (`allowRedirect: false`)
- `guard: "public-only"` ile `safeOutboundFetch` üzerinden yönlendirilir (özel/geri döngü aralıkları engellenir)
- Yanıt `SKILLS_MAX_HTTP_RESPONSE_BYTES` değerinde kesilir; istemci `truncated: true` görür

---

## Depolama

Şema iki migration içinde bulunur:

- `src/lib/db/migrations/016_create_skills.sql` — temel `skills` ve `skill_executions` tabloları; `(api_key_id, name)` ve `(skill_id, status, created_at)` üzerinde indeksler içerir.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — `skills` tablosuna `mode`, `source_provider`, `tags` (JSON), `install_count` alanlarını ekler.

`skill_executions.status`, veritabanı düzeyinde şu şekilde kısıtlanmıştır: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Tüm uç noktalar `src/app/api/skills/` altında yaşar. Yönetim uç noktaları (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) gerektirir** yönetim yetkilendirmesi** `requireManagementAuth()` aracılığıyla. marketplace/install akışları daha hafif `isAuthenticated()` (oturum veya API anahtarı) kullanır.

| Uç nokta | Yöntem | Amaç |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Kayıtlı becerileri listeleyin. `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, sayfalandırmayı destekler |
| `/api/skills/[id]` | PUT | `enabled` veya `mode` güncelleyin |
| `/api/skills/[id]` | DELETE | Kimliğe göre kaydı iptal et |
| `/api/skills/install` | POST | Özel bir beceri yükleyin (işleyici kodu + şeması) |
| `/api/skills/marketplace` | GET | SkillsMP kataloğunda arama yapın ( `q` boş olduğunda popüler varsayılanları döndürür) |
| `/api/skills/marketplace/install` | POST | Bir SkillsMP becerisi yükleyin (aktif sağlayıcı = `skillsmp` gerektirir) |
| `/api/skills/skillssh` | GET | skills.sh kataloğunda arama yapın (`?q=&limit=`, 100 ile sınırlı) |
| `/api/skills/skillssh/install` | POST | Bir skills.sh becerisi yükleyin (aktif sağlayıcı = `skillssh` gerektirir) |
| `/api/skills/executions` | GET | Sayfalandırılmış yürütme geçmişi (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Kayıtlı bir beceriyi geçici olarak yürütme |

`POST /api/skills/executions` uç noktası, `settings.skillsEnabled === false` (`executor.ts:42-45`) olduğunda `{ error: "Skills execution is disabled..." }` ile HTTP `503` döndürür. Operatörler ana anahtarı çevirebilir** Ayarlar → AI** .

### Örnek: özel bir beceri yükleyin

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

`handlerCode` dizesi bir** işleyici adı araması** — çalıştırılabilir kod değil. Yürütücü bunu `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) aracılığıyla eşler. Marketplace kurulumları bunun yerine `SKILL.md` metnini bu alanda saklar: model böyle bir aracı çağırdığında, OmniRoute bu metni araç sonucu olarak 32.000 karaktere kadar ve kesildiğinde bir bildirimle birlikte döndürür. Rastgele kullanıcı tarafından sağlanan kaynak değerlendirilmez ve bir pazaryerinden gelen hiçbir kod yürütülmez.

---

## MCP Araçları

Dört MCP aracı, beceri yüzeyini sarmalar (`open-sse/mcp-server/tools/skillTools.ts`). MCP sunucusu başlatıldığında otomatik olarak kaydedilirler.

| Araç                          | Açıklama                                                                   |
| ----------------------------- | -------------------------------------------------------------------------- |
| `omniroute_skills_list`       | Becerileri listeler; isteğe bağlı filtreler: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Bir beceriyi `skillId` ile etkinleştirir/devre dışı bırakır                |
| `omniroute_skills_execute`    | Bir beceriyi girdi yüküyle çalıştırır                                      |
| `omniroute_skills_executions` | Son çalıştırma geçmişi (varsayılan 50, en fazla 100)                       |

Aktarım kurulumu ve kapsam atamaları için [MCP-SERVER.md](./MCP-SERVER.md) belgesine bakın.

---

## Yeni Bir Yerleşik Beceri Ekleme

1. **İşleyiciyi tanımlayın** `src/lib/skills/builtins.ts`. İmza: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Korumalı alan kod yolu?** `sandboxRunner.run(image, command, env, sandboxConfig({...}))` arayın. İzin verilenler listesine karşı `normalizeImage()` kullanın.
3. **Dosya sistemi yolu?** Diske dokunmadan önce daima `resolveWorkspacePath(input, context)` geçin.
4. **Ağ araması mı?** `safeOutboundFetch` `guard: "public-only"` ile kullanın; başlıkları `sanitizeHeaders()` aracılığıyla sterilize edin.
5. **Kayıt olmak** `builtinSkills` girişi ekleyerek.
6. **Wire yerleşik araç takma adları** (isteğe bağlı) `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), yukarı akış modeli farklı bir ad verirse.
7. **Testler** `src/lib/skills/__tests__/` (Vitest).

---

## Özel (Yerleşik Olmayan) Bir Beceri Ekleme

1. İşleyiciyi süreç başlangıcında kaydedin:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Beceriyi `POST /api/skills/install` aracılığıyla ekleyin (`handlerCode` alanı, kayıtlı işleyici adıyla eşleşmelidir).
3. `PUT /api/skills/[id]` aracılığıyla `mode` değerini `on` veya `auto` olarak değiştirin.

---

## Operasyonel İpuçları

- **Ana anahtar:** `settings.skillsEnabled = false`, tüm çalıştırmaları engeller ve `/api/skills/executions` üzerinde HTTP `503` döndürür. Kayıt defteri yüklenmeye devam eder.
- **Dışa giden trafiği kısıtlayın:** Tamamen ağdan yalıtılmış korumalı alan kullanımı için `SKILLS_SANDBOX_NETWORK_ENABLED` değişkenini ayarlamadan bırakın (varsayılan). Çağrı başına `networkEnabled: true` ayarı yine de ana geçidin etkin olmasını gerektirir.
- **Belirli imajlara izin verin:** İzin verilenler listesini genişletmek için `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` ayarını yapın.
- **Çalıştırmaları denetleyin:** Hem `/dashboard/skills/executions` hem de `omniroute_skills_executions`, `skill_executions` tablosunu sorgular. Başarılı çalıştırmalar `durationMs`, başarısız olanlar ise `errorMessage` içerir.
- **Önbellek geçersiz kılma:** Manuel DB düzenlemelerinden sonra `skillRegistry.invalidateCache()` çağrısını yapın; aksi takdirde 60 s bekleyin.
- **Anonim çalışma alanı:** `apiKeyId` boş olduğunda tüm çağrılar aynı `"anonymous"` çalışma alanına özetlenir — paylaşımı dikkate alan kod her zaman gerçek bir anahtar iletmelidir.

---

## Yürütme Yaşam Döngüsü (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) bir** tekil** Bu, her beceri çağrısını yönetir. Yaşam döngüsünü anlamak, zaman aşımlarının, yeniden denemelerin ve yürütme durumunun hatalarını ayıklamak için kritik öneme sahiptir.

### 5 Aşamalı Yaşam Döngüsü

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### Varsayılan Yapılandırma

| Ayar      | Varsayılan    | Şununla yapılandırılabilir:    |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Önemli** : Yürütücü, `setTimeout()` çağıran tekil bir — ve sonraki tüm çağrıları genel olarak etkiler. Beceri başına zaman aşımları şu anda desteklenmemektedir; Beceri başına farklı zaman aşımlarına ihtiyacınız varsa ayrı işlemler gönderin veya uygulayıcıyı çatallayın.

### Durum Değerleri

`src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Not** : `TIMEOUT` durumu numaralandırmada tanımlanmıştır ancak** aslında DB yazılmamış** mevcut uygulayıcı uygulaması tarafından — zaman aşımları `"Skill execution timed out"` mesajıyla birlikte `ERROR` olarak ortaya çıkar. Durum numaralandırması gelecekte kullanılmak üzere ayrılmıştır.

### İcraların Denetlenmesi

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### Davranışı Yeniden Dene

Yürütücü yeniden denemez. `execute()` yöntemi tek bir deneme yapar. `maxRetries` hala beceri yapılandırmasının bir alanıdır (`SkillConfigSchema`, `src/lib/skills/schemas.ts`, varsayılan `3`), ancak uygulayıcı onu okumaz.

Şimdilik yeniden denemelerin beceri işleyicinin kendi içinde uygulanması gerekiyor. Yerleşik beceriler, uygulayıcıya göre kaydedilir (örn. `registerBuiltinSkills(executor)`); Hangi işleyiciyi kaydederseniz kaydedin, kendi yeniden deneme döngüsünü sarabilir:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## SkillMode Ayrıntıları

`SkillMode` enum'u (`src/lib/skills/types.ts`), becerilerin **ne zaman ve nasıl** çağrılacağını denetler:

```ts
enum SkillMode {
  AUTO = "auto", // Beceriye ne zaman çağrı yapılacağına LLM karar verir
  MANUAL = "manual", // Yalnızca açık bir kullanıcı isteğiyle çağrılır
  HYBRID = "hybrid", // AUTO puanlaması + manuel geçersiz kılma
}
```

> **Not**: Kod tabanı `SkillMode`'u (AUTO/MANUAL/HYBRID) tanımlarken `Skill.mode` alanı farklı bir yapı (`"on" | "off" | "auto"`) kullanır. Bunlar birbiriyle ilişkilidir ancak aynı değildir — `SkillMode` yürütücü politikası, `Skill.mode` ise beceri bazında etkinleştirme içindir.

### Her Mod Ne Zaman Kullanılmalı?

| Mod      | LLM davranışı                                                                   | Kullanım alanı                                       |
| -------- | ------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `AUTO`   | LLM gerekli gördüğünde beceriyi çağırabilir                                     | Genel amaçlı beceriler (dosya okuma, HTTP istekleri) |
| `MANUAL` | LLM beceriyi çağıramaz; yalnızca açık bir `executeSkill` API çağrısı çalıştırır | Hassas işlemler (veritabanına yazma, ödemeler)       |
| `HYBRID` | LLM beceriyi önerebilir; kullanıcının onaylaması gerekir                        | Yan etkileri olan ancak tehlikeli olmayan beceriler  |

### AUTO Puanlaması

`AUTO` modu etkinken her aday beceri, `src/lib/skills/injection.ts` içindeki
`scoreAutoSkill()` tarafından istek bağlamına göre puanlanır — toplamalı,
tam sayı tabanlı bir puan sistemi kullanılır (beceri adı eşleşmesi, ad/etiket/açıklama
belirteci örtüşmesi, arka plan nedeni ipuçları, sağlayıcı ipucu bonusu/cezası).
`score >= AUTO_MIN_SCORE = 3` olan en yüksek puanlı
`AUTO_MAX_SKILLS = 5` beceri çağrılabilir araçlar olarak eklenir; eşitlikler önce
`installCount`, ardından ad kullanılarak bozulur. Puanların tam tablosu için bu
belgenin önceki bölümündeki [**Araç Şeması Oluşturma → AUTO Puanlaması**](#auto-scoring)
kısmına bakın; kayan noktalı `0.6` tarzı bir eşik ve `registry.ts` puanlaması yoktur.

---

## Yerleşik Beceriler Kataloğu

OmniRoute seçilmiş bir dizi yerleşik beceriyle (`src/lib/skills/builtins.ts`) birlikte gelir. En yaygın olanları:

### Diğer Yerleşik Kategoriler

| Kategori    | Yetenekler                                             | Mod    |
| ----------- | ------------------------------------------------------ | ------ |
| Dosya I/O   | `file_read`, `file_write`                              | AUTO   |
| HTTP        | `http_request`                                         | AUTO   |
| Aramak      | `web_search`                                           | AUTO   |
| Kod Yürütme | `eval_code` (korumalı alana alınmış JavaScript/Python) | HYBRID |
| Sistem      | `execute_command` (korumalı alanda CLI yürütme)        | MANUAL |

### Özel Beceri Ekleme

Eklenti sistemi aracılığıyla özel bir becerinin nasıl ekleneceğini öğrenmek için [Eklenti SDK ve Beceri Entegrasyonu'na](./PLUGIN_SDK.md) bakın.

---

## Ayrıca Bakınız

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP araç kaydı ve aktarımlar
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A görev yaşam döngüsü ve beceri yönlendirme
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — kullanıcıya yönelik giriş
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — istek işlem hattı ve bileşen haritası
- Kaynak: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testler: `src/lib/skills/__tests__/integration.test.ts`
