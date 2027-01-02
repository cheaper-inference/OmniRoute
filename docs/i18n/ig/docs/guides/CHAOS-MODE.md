# Chaos Mode (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **Dashboard:**** Ọnọdụ ọgba aghara** (sidebar) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (nnọkọ dashboard) · `POST /api/skills/collect/chaos` ( igodo API )** Isi mmalite:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Ụdị ọgba aghara na-eziga** otu ọrụ nye ọtụtụ ndị na-eweta otu oge** — onye ọ bụla na-eweta ọrụ na-enye otu ihe atụ, ma ị na-enweta azịza niile n'akụkụ (ma ọ bụ agbụ). Ọ bụ elu ogbugbu ọtụtụ ụdị, ọ bụghị atụmatụ ịkwọgharị: ọ dịghị emetụta okporo ụzọ `/v1/chat/completions` gị nkịtị.

**Desambiguation — ihe atọ dị iche iche nwere "ọgbaghara" n'aha:**

| Ihe                   | Kedu ihe ọ bụ                                                                                                                                                             | Ebe edere ya                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Ọnọdụ ọgba aghara** | Ibe dashboard + API kọwara ebe a: na-akwado otu ọrụ nye ọtụtụ ndị na-enye ọrụ (ntụgharị ma ọ bụ imekọ ihe ọnụ).                                                           | Ntuziaka a                                   |
| `auto/chaos`          | Id ụdị combo akpaaka: fan-out yiri, otu ihe nlereanya maka onye na-eweta ya, otu oku dị elu nke ọ bụla. Ọ bụghị mmejọ injection ( [nkọwa](#autochaos-parallel-fan-out) ). | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| Chaos combo nhazi     | Ngwakọta na-adịgide adịgide yana ndị na-akwado `config.chaos.enabled` pụta otu ụzọ ahụ (API-naanị); `judgeModel` na-ahọrọ azịza ikpeazụ, enweghị oku njikọ.               | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: yiri fan-out

`auto/chaos` bu** ọ bụghị** mkpịsị ugodi mmejọ ma ọ bụ mkpịsị nyocha-nlekwa anya. Na-arịọ `model: "auto/chaos"` na `/v1/chat/completions`:

1. Na-ewu panel nke** otu ihe nlereanya kwa onye na-eweta ya** : onye ndoro-ndoro nke mbụ nke onye ọ bụla na-enye njikọ, na nhazi-ọdọ mmiri, ruo ndị òtù 5 (`OMNIROUTE_CHAOS_MAX_PANEL`, capped na 10) (`open-sse/services/autoCombo/virtualFactory.ts`). Mkpọ arọ `chaos-mode` na-edobere `weight` onye ọ bụla; onye fan-out anaghị agụ ya.
2. Na-ezigara ndị otu panel ọ bụla otu arịrịọ ahụ** n'otu n'otu** , yabụ otu arịrịọ na-efu otu oku na-aga elu maka onye otu panel (`open-sse/services/autoCombo/chaosEngine.ts`, ezitere na `open-sse/services/combo.ts`).
3. Na-ebunye otu ahịrị ọkwa nke onye otu panel ka ọ na-agbada: nkọwa SSE (`: chaos <index> ok|fail <model>`) na ndabara, gbakwunyere mmemme `omni-chaos-part` (`model`, `index`, `ok`, `error`) mgbe arịrịọ ahụ setịpụrụ `stream_options.include_chaos_parts: true`. Ndị a enweghị ederede azịza.
4. Na-eziga** otu** azịza panel dị ka nke ikpeazụ OpenAI-style chunk: onye otu panel nke mbụ (`auto/chaos` setịpụrụ ya dị ka `judgeModel`) mgbe ọ ga-aga nke ọma, ma ọ bụghị nke ikpeazụ onye otu na-aga nke ọma. Azịza panel nke ọzọ adịghị alaghachite, yabụ ị kwụọ ụgwọ maka oku N wee nweta otu mmecha.

## Melite

1. Mepee** Dashboard → Chaos Mode** (`/dashboard/chaos`).
2. Tụgharịa ya** na** — Chaos Mode ụgbọ mmiri** nwere nkwarụ na ndabara** (`enabled: false` na `src/lib/chaos/chaosConfig.ts`). Mgbe enwere nkwarụ, `POST /api/chaos/run` na-aza `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`.
3. Họrọ ndị sonyere na ndabara (na-aga n'ihu kwa ọmụmaatụ site na ụlọ ahịa ntọala):

   | Ubi                 | Pụtara                                                              | Ihe ndabara / oke                       |
   | ------------------- | ------------------------------------------------------------------- | --------------------------------------- |
   | `enabled`           | Master mgba ọkụ                                                     | `false`                                 |
   | `defaultMode`       | `parallel` ma ọ bụ `collaborative` (lee n'okpuru)                   | `parallel`                              |
   | `providerOverrides` | Ntinye aka onye na-eweta (`providerId`, `modelId` nhọrọ, `enabled`) | efu = onye ọ bụla na-eweta ọrụ, max 200 |
   | `systemPrompt`      | Wepụ maka ngwa ngwa sistemụ Chaos arụnyere n'ime ya                 | nhọrọ, max 10 000 chars                 |
   | `timeoutMs`         | Oge kacha n'otu oku nlereanya                                       | `120000` (5 000–600 000)                |
   | `maxTokens`         | `max_tokens` kwa nlereanya oku                                      | `4096` (256–128 000)                    |

4. Nye onye ọ bụla na-eweta ọrụ a** ihe nlereanya** . Nlereanya onye na-eweta bụ `modelId` nke enyere ya aka ịkagbu na ibe Chaos Mode (ọ na-emeri), ma ọ bụghị ya,** ụdị ndabara** nke njikọ ya. A naghị eji id onye na-eweta ọrụ dịka aha nlereanya. Onye na-eweta enweghị nke ọ bụla** akpọghị ya** : ọ na-egosi na nsonaazụ ya dị ka `status: "error"` na ozi _"Ọ dịghị ihe nlereanya setịpụrụ maka onye na-eweta ihe a. Debe ihe nlereanya maka ya na ibe Chaos Mode ma ọ bụ ihe ndabere na njikọ ahụ." _ na `modelId` efu , ebe ndị ọzọ na-enye ọrụ na-agba ọsọ. Ọ bụrụ na ọnweghị onye na-eweta ahọpụtara nwere ihe nlereanya, ọsọ ahụ ga-ada tupu arịrịọ ọ bụla dị elu na _"Ọnweghị onye na-eweta nwere setịpụrụ ihe nlereanya…"_ (HTTP 500 na njedebe abụọ ahụ).
5. Gbaa a** nwalee site na ibe n'onwe ya** — panel rịzọlt na-egosi azịza onye ọ bụla na-eweta, ọkwa na ogologo oge.

## Ụdị arụmọrụ

- **`parallel`** — ihe nlereanya ọ bụla na-enweta otu ọrụ ahụ n'otu oge; ị na-enweta azịza niile
  n'adabereghị na ibe ha.
- **`collaborative`** — ihe nlereanya na-arụ ọrụ **n'usoro njikọ**: nke ọ bụla na-ahụ nsonaazụ ihe nlereanya gara aga ma
  a gwa ya ka ọ melite, gbasaa, tụlee nkatọ, ma ọ bụ nye ụzọ ọzọ. Oghere `summary` nke nzaghachi ahụ
  na-ejikọta nsonaazụ ndị gara nke ọma n'usoro njikọ ahụ (arụmọrụ parallel enweghị `summary`).

## API

### `POST /api/chaos/run` — dashboard nnọkọ

Kuki-kwetara (nnọkọ njikwa — lee [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); nke ibe dashboard na-eji.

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

### `POST /api/skills/collect/chaos` — API

Ihe dị iche iche nke bearer maka ndị na-akpọ oku si mpụga. Igodo ahụ ga-eburịrị** Ikike ọnọdụ ọgba aghara** (`chaosModeEnabled`), nke bu** gbanyụọ na ndabara** — mee ya kwa igodo n'ime** Dashboard → API Manager → dezie igodo → ikike → Chaos Mode** . Otu ahụ dị ka n'elu.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

Ebe njedebe abụọ a na-eweghachi otu udi:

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

## Nchọpụta nsogbu

- **`400 Chaos Mode is not enabled`** — nzọụkwụ 2 n'elu: agbanyụrụ mgba ọkụ zuru ụwa ọnụ.
- **a na-ajụ igodo API na `/api/skills/collect/chaos`** — igodo enweghị ikike `chaosModeEnabled` kwa-key (gbanyụọ na ndabara; nke a bụ ntọala, ọ bụghị njehie).
- **Onye na-eweta na-egosi `No model set for this provider`** — setịpụrụ ihe nlereanya ya na ibe Chaos Mode ma ọ bụ ihe atụ nke ndabara na njikọ ya (lee Ntọala, nzọụkwụ 4).
- **Onye na-eweta ihe ị tụrụ anya na-efu na nsonaazụ ya** — lelee `providerOverrides` na ibe Chaos Mode (nkwụsị enweghị nkwarụ na-ewepu ya) yana ma njikọ ndị na-eweta ọ na-arụ ọrụ.
