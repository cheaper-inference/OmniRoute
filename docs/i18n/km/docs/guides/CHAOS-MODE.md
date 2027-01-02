# Chaos Mode (ខ្មែរ)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **ផ្ទាំងគ្រប់គ្រង៖**** របៀបវឹកវរ** (របារចំហៀង) → `/dashboard/chaos`**API៖** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (សម័យផ្ទាំងគ្រប់គ្រង) · `POST /api/skills/collect/chaos` (API key)** ប្រភព៖** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Chaos Mode ផ្ញើ** ភារកិច្ចមួយទៅកាន់អ្នកផ្តល់សេវាជាច្រើនក្នុងពេលតែមួយ** — រាល់អ្នកផ្តល់សេវាដែលចូលរួមរួមចំណែកផ្តល់ឧទាហរណ៍គំរូមួយ ហើយអ្នកទទួលបានចម្លើយទាំងអស់ដោយចំហៀង (ឬជាប់ច្រវាក់)។ វាគឺជាផ្ទៃប្រតិបត្តិពហុគំរូ មិនមែនជាយុទ្ធសាស្ត្រកំណត់ផ្លូវទេ៖ ចរាចរណ៍ `/v1/chat/completions` ធម្មតារបស់អ្នកមិនត្រូវបានប៉ះពាល់ដោយវាទេ។

**ភាពមិនច្បាស់លាស់ — រឿងបីផ្សេងគ្នាដឹកជញ្ជូនជាមួយ "ភាពវឹកវរ" នៅក្នុងឈ្មោះ:**

| រឿង                         | តើវាជាអ្វី                                                                                                                                              | កន្លែងដែលបានចងក្រងជាឯកសារ                      |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **របៀបវឹកវរ**                | ទំព័រផ្ទាំងគ្រប់គ្រង + API បានពិពណ៌នានៅទីនេះ៖ អ្នកគាំទ្រភារកិច្ចមួយចេញទៅកាន់អ្នកផ្តល់សេវាជាច្រើន (ស្របគ្នា ឬសហការគ្នា)។                                                       | ការណែនាំនេះ។                                  |
| `auto/chaos`                | លេខសម្គាល់គំរូបន្សំស្វ័យប្រវត្តិ៖ ការចេញកង្ហារប៉ារ៉ាឡែល ម៉ូដែលមួយក្នុងមួយអ្នកផ្តល់សេវា ការហៅទូរស័ព្ទឡើងលើនីមួយៗ។ ការចាក់ថ្នាំមិនមានកំហុស ( [ព័ត៌មានលម្អិត](#autochaos-parallel-fan-out) ) ។ | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| ការកំណត់រចនាសម្ព័ន្ធ Chaos Combo | បន្សំជាប់លាប់ជាមួយអ្នកគាំទ្រ `config.chaos.enabled` តាមរបៀបដូចគ្នា (API-តែប៉ុណ្ណោះ); `judgeModel` ជ្រើសរើសតែចម្លើយចុងក្រោយ គ្មានការហៅសំយោគទេ។                            | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: ប៉ារ៉ាឡែល fan-out

`auto/chaos` គឺ** ទេ។** ម្ជុលចាក់ថ្នាំខុស ឬតេស្តភាពធន់។ ការស្នើសុំ `model: "auto/chaos"` នៅលើ `/v1/chat/completions`:

1. បង្កើតបន្ទះនៃ** ម៉ូដែលមួយសម្រាប់អ្នកផ្តល់សេវា** ៖ បេក្ខជនទីមួយនៃអ្នកផ្តល់សេវាដែលបានភ្ជាប់នីមួយៗ តាមលំដាប់បេក្ខជន-ក្រុម សមាជិករហូតដល់ 5 នាក់ (`OMNIROUTE_CHAOS_MAX_PANEL`, កំណត់ត្រឹម 10) (`open-sse/services/autoCombo/virtualFactory.ts`) ។ កញ្ចប់ទម្ងន់ `chaos-mode` កំណត់តែ `weight` របស់សមាជិកនីមួយៗប៉ុណ្ណោះ។ អ្នកគាំទ្រមិនអានវាទេ។
2. ផ្ញើសំណើដូចគ្នាទៅសមាជិកក្រុមនីមួយៗ** ស្របគ្នា។** ដូច្នេះសំណើមួយត្រូវចំណាយលើការហៅតាមចរន្តមួយក្នុងមួយសមាជិកបន្ទះ (`open-sse/services/autoCombo/chaosEngine.ts` បញ្ជូនពី `open-sse/services/combo.ts`)។
3. ស្ទ្រីមបន្ទាត់ស្ថានភាពមួយសម្រាប់សមាជិកបន្ទះនៅពេលវាចុះមក៖ មតិយោបល់ SSE (`: chaos <index> ok|fail <model>`) តាមលំនាំដើម បូកនឹងព្រឹត្តិការណ៍ `omni-chaos-part` (`model`, `index`, `ok`, `error`) នៅពេលសំណើកំណត់ `stream_options.include_chaos_parts: true`។ ទាំងនេះមិនមានអត្ថបទចម្លើយទេ។
4. ផ្ញើ** មួយ។** ចម្លើយរបស់បន្ទះជាកំណាត់រចនាប័ទ្ម OpenAI ចុងក្រោយ៖ សមាជិកបន្ទះទីមួយ (`auto/chaos` កំណត់វាជា `judgeModel`) នៅពេលដែលវាជោគជ័យ បើមិនដូច្នោះទេ សមាជិកចុងក្រោយដែលទទួលបានជោគជ័យចុងក្រោយ។ ចម្លើយរបស់បន្ទះផ្សេងទៀតមិនត្រូវបានបញ្ជូនមកវិញទេ ដូច្នេះអ្នកចំណាយសម្រាប់ការហៅទូរសព្ទ N និងទទួលបានការបំពេញមួយ។

## រៀបចំ

1. បើក** Dashboard → របៀប Chaos** (`/dashboard/chaos`) ។
2. បង្វិលវា។** នៅលើ** — Chaos Mode នាវា** បានបិទតាមលំនាំដើម** (`enabled: false` ក្នុង `src/lib/chaos/chaosConfig.ts`) ។ ខណៈពេលដែលបិទ `POST /api/chaos/run` ឆ្លើយ `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`។
3. ជ្រើសរើសអ្នកចូលរួម និងលំនាំដើម (បន្តក្នុងមួយឧទាហរណ៍តាមរយៈហាងការកំណត់)៖

   | វាល                 | អត្ថន័យ                                                              | លំនាំដើម / ដែនកំណត់                    |
   | ------------------- | ------------------------------------------------------------------ | ---------------------------------- |
   | `enabled`           | ការផ្លាស់ប្តូរមេ                                                       | `false`                            |
   | `defaultMode`       | `parallel` ឬ `collaborative` (សូមមើលខាងក្រោម)                        | `parallel`                         |
   | `providerOverrides` | ការចូលរួមរបស់អ្នកផ្តល់សេវា (`providerId`, `modelId` ស្រេចចិត្ត , `enabled`) | ទទេ = រាល់អ្នកផ្តល់សេវាសកម្ម អតិបរមា 200 |
   | `systemPrompt`      | បដិសេធសម្រាប់ប្រអប់បញ្ចូលប្រព័ន្ធ Chaos ដែលភ្ជាប់មកជាមួយ                        | ជាជម្រើស អតិបរមា 10 000 តួអក្សរ        |
   | `timeoutMs`         | ពេលវេលាអតិបរមាសម្រាប់ការហៅទូរសព្ទតាមម៉ូដែល                                | `120000` (5 000–600 000)           |
   | `maxTokens`         | `max_tokens` សម្រាប់ការហៅទូរស័ព្ទម៉ូដែល                                   | `4096` (256–128 000)               |

4. ផ្តល់ឱ្យអ្នកផ្តល់សេវាដែលចូលរួមនីមួយៗ a** គំរូ** . គំរូរបស់អ្នកផ្តល់សេវាគឺជា `modelId` នៃការបដិសេធដែលបានបើករបស់វានៅលើទំព័រ Chaos Mode (វាឈ្នះ) បើមិនដូច្នេះទេ** គំរូលំនាំដើម** នៃការតភ្ជាប់របស់វា។ លេខសម្គាល់អ្នកផ្តល់សេវាមិនត្រូវបានប្រើជាឈ្មោះគំរូទេ។ អ្នកផ្តល់សេវាដែលមិនមាន** មិនបានហៅ** : វាបង្ហាញនៅក្នុងលទ្ធផលជា `status: "error"` ជាមួយនឹងសារ _"គ្មានគំរូកំណត់សម្រាប់អ្នកផ្តល់សេវានេះទេ។ កំណត់គំរូសម្រាប់វានៅលើទំព័រ Chaos Mode ឬគំរូលំនាំដើមនៅលើការតភ្ជាប់។"_ និង `modelId` ទទេ ខណៈពេលដែលអ្នកផ្តល់សេវាផ្សេងទៀតដំណើរការធម្មតា។ ប្រសិនបើគ្មានអ្នកផ្តល់សេវាដែលបានជ្រើសរើសមានគំរូទេ ការរត់បានបរាជ័យមុនពេលការស្នើសុំចរន្តណាមួយជាមួយ _"គ្មានអ្នកផ្តល់សេវាមានសំណុំគំរូ។ …"_ (HTTP 500 លើចំណុចបញ្ចប់ទាំងពីរ)។
5. រត់ ក** សាកល្បងពីទំព័រខ្លួនឯង** — បន្ទះលទ្ធផលបង្ហាញចម្លើយ ស្ថានភាព និងរយៈពេលរបស់អ្នកផ្តល់សេវានីមួយៗ។

## របៀបប្រតិបត្តិការ

- **`parallel`** — ម៉ូដែលទាំងអស់ទទួលបានកិច្ចការដូចគ្នាក្នុងពេលតែមួយ ហើយអ្នកទទួលបានចម្លើយទាំងអស់
  ដោយឯករាជ្យពីគ្នា។
- **`collaborative`** — ម៉ូដែលដំណើរការ **ជាខ្សែសង្វាក់**៖ ម៉ូដែលនីមួយៗមើលឃើញលទ្ធផលរបស់ម៉ូដែលមុន
  ហើយត្រូវបានស្នើឱ្យកែលម្អ ពង្រីក រិះគន់ ឬផ្តល់ជម្រើសផ្សេង។ វាល `summary` របស់ការឆ្លើយតប
  ភ្ជាប់លទ្ធផលជោគជ័យតាមលំដាប់ខ្សែសង្វាក់ (ការដំណើរការស្របគ្នាមិនមាន `summary` ទេ)។

## API

### សម័យប្រជុំផ្ទាំងគ្រប់គ្រង `POST /api/chaos/run` —

Cookie-Authenticated (វគ្គគ្រប់គ្រង — សូមមើល [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); ប្រើដោយទំព័រផ្ទាំងគ្រប់គ្រង។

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

### គ្រាប់ចុច `POST /api/skills/collect/chaos` — API

វ៉ារ្យ៉ង់ Bearer-token សម្រាប់អ្នកហៅខាងក្រៅ។ គន្លឹះត្រូវតែមាន** ការអនុញ្ញាតមុខងារ Chaos Mode** (`chaosModeEnabled`) ដែលជា** បិទតាមលំនាំដើម** — បើកវាក្នុងមួយគ្រាប់ចុចចូល** ផ្ទាំងគ្រប់គ្រង → API កម្មវិធីគ្រប់គ្រង → កែសម្រួលការអនុញ្ញាត → គន្លឹះ → របៀបវឹកវរ** . រាងកាយដូចខាងលើ។

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

ចំណុចចុងទាំងពីរត្រឡប់រូបរាងដូចគ្នា៖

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

## ការដោះស្រាយបញ្ហា

- **`400 Chaos Mode is not enabled`** — ជំហានទី 2 ខាងលើ៖ កុងតាក់សកលត្រូវបានបិទ។
- **API key ត្រូវបានបដិសេធនៅលើ `/api/skills/collect/chaos`** — កូនសោខ្វះការអនុញ្ញាត `chaosModeEnabled` ក្នុងមួយកូនសោ (បិទតាមលំនាំដើម នេះជាការកំណត់ មិនមែនជាកំហុសទេ)។
- **អ្នកផ្តល់សេវាបង្ហាញ `No model set for this provider`** — កំណត់គំរូរបស់វានៅលើទំព័រ Chaos Mode ឬគំរូលំនាំដើមនៅលើការតភ្ជាប់របស់វា (សូមមើលការដំឡើងជំហានទី 4) ។
- **អ្នកផ្តល់សេវាដែលអ្នករំពឹងទុកគឺបាត់ពីលទ្ធផល** — ពិនិត្យ `providerOverrides` នៅលើទំព័រ Chaos Mode (ការបដិសេធមិនដំណើរការមិនរាប់បញ្ចូលវា) និងថាតើការតភ្ជាប់អ្នកផ្តល់សេវាគឺសកម្មឬអត់។
