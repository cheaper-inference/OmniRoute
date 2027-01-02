# Chaos Mode (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **ዳሽቦርድ፡**** ትርምስ ሁነታ** (የጎን አሞሌ) → `/dashboard/chaos`**API** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (ዳሽቦርድ ክፍለ ጊዜ) · `POST /api/skills/collect/chaos` (API ቁልፍ)** ምንጭ፡-** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Chaos Mode ይልካል** በአንድ ጊዜ ለብዙ አቅራቢዎች አንድ ተግባር** — እያንዳንዱ ተሳታፊ አቅራቢ አንድ ምሳሌ ያበረክታል፣ እና ሁሉንም መልሶች ጎን ለጎን (ወይም በሰንሰለት ታስሮ) ታገኛላችሁ። ባለብዙ ሞዴል ማስፈጸሚያ ወለል እንጂ የማዘዋወር ስልት አይደለም፡የእርስዎ የተለመደ `/v1/chat/completions` ትራፊክ በጭራሽ አይነካም።

**ማወዛወዝ — ሦስት የተለያዩ ነገሮች በስሙ "ሁከት" ጋር ይላካሉ:**

| ነገር          | ምንድን ነው                                                                                                                                | የተመዘገበበት ቦታ                                  |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **ትርምስ ሁነታ** | እዚህ የተገለጸው ዳሽቦርድ ገጽ + API ፡ አንድ ተግባርን ለብዙ አቅራቢዎች (ትይዩ ወይም የትብብር) ደጋፊ።                                                                  | ይህ መመሪያ                                      |
| `auto/chaos` | ራስ-ኮምቦ ሞዴል መታወቂያ፡ ትይዩ የደጋፊ መውጣት፣ አንድ ሞዴል በአንድ አቅራቢ፣ አንድ የላይ ዥረት ጥሪ እያንዳንዳቸው። የስህተት መርፌ አይደለም ( [ዝርዝሮች](#autochaos-parallel-fan-out) )። | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| ትርምስ ጥምር ውቅር | ከ `config.chaos.enabled` ደጋፊዎች ጋር የቀጠለ ጥምር በተመሳሳይ መንገድ (ኤፒአይ-ብቻ); `judgeModel` የመጨረሻውን መልስ ብቻ ነው የሚመርጠው፣ ምንም የውህደት ጥሪ የለም።             | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: ትይዩ አድናቂ-ውጭ

`auto/chaos` ነው።** አይደለም** የስህተት-መርፌ ወይም የመቋቋም-ሙከራ ቁልፍ። በ `/v1/chat/completions` ላይ `model: "auto/chaos"` በመጠየቅ ላይ፡-

1. የፓነል ይገነባል።** በአንድ አቅራቢ አንድ ሞዴል** የእያንዳንዱ የተገናኘ አገልግሎት አቅራቢ የመጀመሪያ እጩ፣ በእጩ-ፑል ቅደም ተከተል፣ እስከ 5 አባላት (`OMNIROUTE_CHAOS_MAX_PANEL`፣ በ 10 ላይ የተለጠፈ) (`open-sse/services/autoCombo/virtualFactory.ts`)። የ `chaos-mode` ክብደት ጥቅል የእያንዳንዱን አባል `weight` ብቻ ያዘጋጃል; ደጋፊው አያነበውም።
2. ለእያንዳንዱ የፓነል አባል ተመሳሳይ ጥያቄ ይልካል** በትይዩ** ስለዚህ አንድ ጥያቄ በአንድ የፓነል አባል አንድ የላይ ጥሪ ያስከፍላል (`open-sse/services/autoCombo/chaosEngine.ts`፣ ከ `open-sse/services/combo.ts` የተላከ)።
3. በእያንዳንዱ የፓነል አባል በሚያርፍበት ጊዜ አንድ የሁኔታ መስመርን ያሰራጫል SSE አስተያየት (`: chaos <index> ok|fail <model>`) በነባሪነት፣ እና ጥያቄው `stream_options.include_chaos_parts: true` ሲያዘጋጅ `omni-chaos-part` ክስተት (`model`፣ `index`፣ `ok`፣ `error`)። እነዚህ ምንም መልስ ጽሑፍ የላቸውም.
4. ይልካል** አንድ** የፓነል መልስ እንደ የመጨረሻው የOpenAI-style ቸንክ: የመጀመሪያው የፓነል አባል (`auto/chaos` እንደ `judgeModel` ያስቀምጠዋል) ሲሳካ, አለበለዚያ የመጨረሻው ስኬታማ አባል. የሌሎቹ የፓነል መልሶች አልተመለሱም, ስለዚህ ለ N ጥሪዎች ይከፍላሉ እና አንድ ማጠናቀቂያ ይቀበላሉ.

## ማዋቀር

1. ክፈት** ዳሽቦርድ → Chaos Mode** (`/dashboard/chaos`)
2. አዙረው** ላይ** — Chaos Mode መርከቦች** በነባሪነት ተሰናክሏል።** (`enabled: false` በ `src/lib/chaos/chaosConfig.ts`)። ከተሰናከለ `POST /api/chaos/run` `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."` ን ይመልሳል።
3. ተሳታፊዎችን እና ነባሪዎችን ይምረጡ (በአብነት በቅንብሮች መደብር በኩል የቀጠለ)

   | መስክ                 | ትርጉም                                                 | ነባሪ / ገደቦች                   |
   | ------------------- | ---------------------------------------------------- | ---------------------------- |
   | `enabled`           | ዋና መቀየሪያ                                             | `false`                      |
   | `defaultMode`       | `parallel` ወይም `collaborative` (ከዚህ በታች ይመልከቱ)       | `parallel`                   |
   | `providerOverrides` | የአቅራቢ ተሳትፎ (`providerId`፣ አማራጭ `modelId`፣ `enabled`) | ባዶ = እያንዳንዱ ንቁ አቅራቢ፣ ቢበዛ 200 |
   | `systemPrompt`      | አብሮ የተሰራውን የChaos ስርዓት ጥያቄ ይሽሩ                       | አማራጭ፣ ቢበዛ 10 000 ቻርልስ        |
   | `timeoutMs`         | በአንድ ሞዴል ጥሪ ከፍተኛው ጊዜ                                 | `120000` (5 000–600 000)     |
   | `maxTokens`         | `max_tokens` በእያንዳንዱ ሞዴል ጥሪ                          | `4096` (256–128 000)         |

4. ለእያንዳንዱ ተሳታፊ አቅራቢ ሀ** ሞዴል** . የአቅራቢው ሞዴል በ Chaos Mode ገጽ ላይ የነቃ መሻር `modelId` ነው (ያሸንፋል)፣ ካልሆነ ግን** ነባሪ ሞዴል** የእሱ ግንኙነት. የአቅራቢ መታወቂያ በጭራሽ እንደ ሞዴል ስም ጥቅም ላይ አይውልም። አንድም የሌለው አቅራቢ ነው።** አልተጠራም።** : በውጤቶቹ ላይ እንደ `status: "error"` በመልእክቱ ውስጥ ይታያል _"ለዚህ አቅራቢ ምንም ሞዴል አልተዘጋጀም። በ Chaos Mode ገጽ ላይ ሞዴል ያዘጋጁለት ወይም በግንኙነቱ ላይ ነባሪ ሞዴል ያዘጋጁ።"_ እና ባዶ `modelId`፣ ሌሎቹ አቅራቢዎች በመደበኛነት ይሰራሉ። የትኛውም የተመረጠ አቅራቢ ሞዴል ከሌለው _"ምንም አቅራቢ ሞዴል ስብስብ የለውም።..." _ (በሁለቱም የመጨረሻ ነጥቦች ላይ HTTP 500) ካለው ማንኛውም የወራጅ ጥያቄ በፊት ሩጫው አይሳካም።
5. አሂድ ሀ** ከገጹ ራሱ ፈትኑ** — የውጤት ፓነል የእያንዳንዱን አቅራቢ መልስ፣ ሁኔታ እና ቆይታ ያሳያል።

## የማስፈጸሚያ ሁነታዎች

- **`parallel`** — እያንዳንዱ ሞዴል ተመሳሳይ ተግባርን በአንድ ጊዜ ይቀበላል፤ ሁሉንም መልሶች
  ለየብቻ ይቀበላሉ።
- **`collaborative`** — ሞዴሎቹ **በሰንሰለት** ይሰራሉ፦ እያንዳንዱ ሞዴል የቀድሞውን ሞዴል ውጤት ያያል፣
  እና እንዲያሻሽለው፣ እንዲያስፋፋው፣ እንዲተቸው ወይም አማራጭ እንዲያቀርብ ይጠየቃል። የምላሹ `summary` መስክ
  የተሳኩ ውጤቶችን በሰንሰለቱ ቅደም ተከተል ያገናኛል (የትይዩ አፈጻጸሞች `summary` የላቸውም)።

## API

### `POST /api/chaos/run` — ዳሽቦርድ ክፍለ ጊዜ

ኩኪ-የተረጋገጠ (የአስተዳደር ክፍለ ጊዜ — ተመልከት [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); በዳሽቦርዱ ገጽ ጥቅም ላይ የዋለ.

```jsonc
// body
{
  "task": "Compare approaches to X", // required
  "providers": ["glm", "kimi"], // optional filter
  "mode": "parallel", // optional — overrides defaultMode
  "systemPrompt": "…", // optional override
  "maxTokens": 4096, // optional override
}
```

### `POST /api/skills/collect/chaos` — API ቁልፍ

የድብ-ቶከን ተለዋጭ ለውጫዊ ደዋዮች። ቁልፉ መሸከም አለበት** Chaos Mode ፍቃድ** (`chaosModeEnabled`)፣ ማለትም** በነባሪ ጠፍቷል** — በእያንዳንዱ ቁልፍ ያንቁት** ዳሽቦርድ → API አስተዳዳሪ → ቁልፍ → ፍቃዶችን ያርትዑ → Chaos Mode** . ከላይ ካለው አካል ጋር ተመሳሳይ ነው.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

ሁለቱም የመጨረሻ ነጥቦች አንድ አይነት ቅርፅ ይመለሳሉ

```jsonc
{
  "task": "…",
  "mode": "parallel",
  "startedAt": "2026-09-01T00:00:00.000Z",
  "totalProviders": 3,
  "totalResults": 3,
  "models": [
    {
      "providerId": "glm",
      "providerName": "GLM",
      "modelId": "glm-4.7",
      "status": "success",
      "content": "…",
      "durationMs": 3210,
    },
  ],
  "summary": "…", // collaborative mode only
}
```

## መላ መፈለግ

- **`400 Chaos Mode is not enabled`** — ደረጃ 2 ከላይ፡ አለምአቀፍ ማብሪያ / ማጥፊያ ጠፍቷል።
- **API ቁልፍ በ `/api/skills/collect/chaos` ውድቅ ይደረጋል** — ቁልፉ በአንድ-ቁልፍ `chaosModeEnabled` ፍቃድ ይጎድለዋል (በነባሪ ይህ ቅንብር እንጂ ስህተት አይደለም)።
- **አቅራቢ `No model set for this provider` ያሳያል** — ሞዴሉን በ Chaos Mode ገጽ ላይ ወይም በግንኙነቱ ላይ ነባሪ ሞዴል አዘጋጅቷል (ማዋቀር ፣ ደረጃ 4ን ይመልከቱ)።
- **እርስዎ የጠበቁት አቅራቢ ከውጤቶቹ ይጎድላል** — ቼክ `providerOverrides` በ Chaos Mode ገጽ ላይ (የተሰናከለ መሻር አያካትትም) እና የአቅራቢው ግንኙነት ንቁ መሆኑን ያረጋግጡ።
