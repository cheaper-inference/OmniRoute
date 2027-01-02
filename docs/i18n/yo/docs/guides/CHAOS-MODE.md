# Chaos Mode (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **Dasibodu:**** Ipo Idarudapọ** (apagbe) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (akoko dasibodu) · `POST /api/skills/collect/chaos` (bọtini API )** Orisun:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Idarudapọ Ipo rán** iṣẹ kan si awọn olupese pupọ ni ẹẹkan** — gbogbo olupese ti o kopa ṣe alabapin apẹẹrẹ apẹẹrẹ kan, ati pe o gba gbogbo awọn idahun ni ẹgbẹ lẹgbẹẹ (tabi dè). O jẹ oju ipaniyan ọpọlọpọ-awoṣe, kii ṣe ilana ipa-ọna: ijabọ `/v1/chat/completions` deede rẹ ko ni fowo nipasẹ rẹ rara.

**Disambiguation — meta o yatọ si ohun ọkọ pẹlu "Idarudapọ" ni awọn orukọ:**

| Nkan                    | Kini o jẹ                                                                                                                                                  | Nibo ni akọsilẹ                              |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Ipo Idarudapọ**       | Oju-iwe dasibodu + API ti a ṣapejuwe nibi: ṣe afẹfẹ iṣẹ-ṣiṣe kan si ọpọlọpọ awọn olupese (ni afiwe tabi ifowosowopo).                                      | Itọsọna yii                                  |
| `auto/chaos`            | Awoṣe Konbo Aifọwọyi id: olufẹ-jade ni afiwe, awoṣe kan fun olupese, ipe oke kan ọkọọkan. Ko ṣe abẹrẹ aṣiṣe ( [awọn alaye](#autochaos-parallel-fan-out) ). | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| Idarudapọ konbo konfigi | Konbo ti o duro pẹlu awọn onijakidijagan `config.chaos.enabled` jade ni ọna kanna (API-nikan); `judgeModel` nikan mu idahun ikẹhin, ko si ipe kolaginni.   | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: parallel àìpẹ-jade

`auto/chaos` ni** kii ṣe** abẹrẹ-aṣiṣe tabi koko-idanwo resilience. Beere `model: "auto/chaos"` lori `/v1/chat/completions`:

1. Kọ a nronu ti** ọkan awoṣe fun olupese** : akọkọ oludije ti kọọkan ti a ti sopọ olupese, ni oludije-pool ibere, soke si 5 omo egbe (`OMNIROUTE_CHAOS_MAX_PANEL`, capped ni 10) (`open-sse/services/autoCombo/virtualFactory.ts`). Awọn idii iwuwo `chaos-mode` nikan ṣeto `weight` ọmọ ẹgbẹ kọọkan; fan-jade ko ka o.
2. Firanṣẹ ibeere kanna si gbogbo ọmọ ẹgbẹ igbimọ** ni afiwe** , nitorinaa ibeere kan ni idiyele ipe kan ni oke fun ọmọ ẹgbẹ nronu (`open-sse/services/autoCombo/chaosEngine.ts`, ti a firanṣẹ lati `open-sse/services/combo.ts`).
3. Ṣe ṣiṣan laini ipo kan fun ọmọ ẹgbẹ kan bi o ti de: asọye SSE (`: chaos <index> ok|fail <model>`) nipasẹ aiyipada, pẹlu iṣẹlẹ `omni-chaos-part` kan (`model`, `index`, `ok`, `error`) nigbati ibeere ba ṣeto `stream_options.include_chaos_parts: true`. Iwọnyi ko ni ọrọ idahun.
4. Firanṣẹ** ọkan** idahun nronu bi ik OpenAI-ara chunk: akọkọ nronu egbe (`auto/chaos` kn o bi `judgeModel`) nigba ti o aseyori, bibẹkọ ti awọn ti o kẹhin aseyori omo egbe. Awọn idahun nronu miiran ko pada, nitorinaa o sanwo fun awọn ipe N ati gba ipari kan.

## Ṣeto

1. Ṣii** Dasibodu → Ipo Idarudapọ** (`/dashboard/chaos`).
2. Yipada** lori** — Chaos Mode ọkọ** alaabo nipasẹ aiyipada** (`enabled: false` ninu `src/lib/chaos/chaosConfig.ts`). Lakoko alaabo, `POST /api/chaos/run` dahun `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`.
3. Mu awọn olukopa ati awọn aṣiṣe (ti o duro fun apẹẹrẹ nipasẹ ile itaja eto):

   | Aaye                | Itumo                                                       | Aiyipada / ifilelẹ lọ                       |
   | ------------------- | ----------------------------------------------------------- | ------------------------------------------- |
   | `enabled`           | Titunto si yipada                                           | `false`                                     |
   | `defaultMode`       | `parallel` tabi `collaborative` (wo isalẹ)                  | `parallel`                                  |
   | `providerOverrides` | Ikopa fun Olupese (`providerId`, `modelId` iyan, `enabled`) | = ofo gbogbo olupese ti nṣiṣe lọwọ, max 200 |
   | `systemPrompt`      | Yipadanu fun itọsi eto Idarudapọ ti a ṣe sinu rẹ            | iyan, max 10 000 chars                      |
   | `timeoutMs`         | Akoko to pọju fun ipe awoṣe                                 | `120000` (5 000–600 000)                    |
   | `maxTokens`         | `max_tokens` fun ipe awoṣe                                  | `4096` (256–128 000)                        |

4. Fun gbogbo olupese ti o kopa a** awoṣe** . Awoṣe olupese ni `modelId` ti o ti mu ṣiṣẹ danu lori oju-iwe Ipo Idarudapọ (o bori), bibẹẹkọ** aiyipada awoṣe** ti asopọ rẹ. A ko lo id olupese kan rara bi orukọ awoṣe. A olupese pẹlu bẹni ni** ko pe** : o fihan ni awọn abajade bi `status: "error"` pẹlu ifiranṣẹ _"Ko si awoṣe ti a ṣeto fun olupese yii. Ṣeto awoṣe fun u lori oju-iwe Ipo Chaos tabi awoṣe aiyipada lori asopọ. "_ ati `modelId` ṣofo, lakoko ti awọn olupese miiran nṣiṣẹ ni deede. Ti ko ba si olupese ti a yan ti o ni awoṣe kan, ṣiṣe naa kuna ṣaaju eyikeyi ibeere oke pẹlu _"Ko si olupese ti o ni eto awoṣe kan…”_ (HTTP 500 lori awọn aaye ipari mejeeji).
5. Ṣiṣe a** idanwo lati oju-iwe funrararẹ** — nronu abajade fihan idahun olupese kọọkan, ipo ati iye akoko.

## Àwọn ipo ìṣiṣẹ́

- **`parallel`** — model kọ̀ọ̀kan máa gba iṣẹ́ kan náà ní àkókò kan náà; o máa gba gbogbo àwọn ìdáhùn
  lọ́tọ̀ọ̀tọ̀.
- **`collaborative`** — àwọn model máa ṣiṣẹ́ **ní ẹ̀wọ̀n**: ọ̀kọ̀ọ̀kan máa rí àbájáde model tó ṣáájú,
  a sì máa ní kó ṣàtúnṣe, mú un gbòòrò sí i, ṣàríwísí rẹ̀ tàbí pèsè ọ̀nà mìíràn. Ààyè `summary`
  nínú ìdáhùn máa ń so àwọn àbájáde tó ṣàṣeyọrí pọ̀ ní ìtòlẹ́sẹẹsẹ ẹ̀wọ̀n (àwọn ìṣiṣẹ́ parallel kò ní `summary`).

## API

### `POST /api/chaos/run` — Dasibodu igba

Kukisi-ifọwọsi (igba iṣakoso — wo [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); lo nipasẹ awọn Dasibodu iwe.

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

### bọtini `POST /api/skills/collect/chaos` — API

Iyatọ-àmi agbateru fun awọn olupe ita. Awọn bọtini gbọdọ gbe awọn** Igbanilaaye Ipo Idarudapọ** (`chaosModeEnabled`), ti o jẹ** pipa nipa aiyipada** — jeki o fun bọtini ni** Dashboard → API Manager → satunkọ bọtini → awọn igbanilaaye → Ipo Idarudapọ** . Ara kanna bi loke.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

Awọn aaye ipari mejeeji pada apẹrẹ kanna:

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

## Laasigbotitusita

- **`400 Chaos Mode is not enabled`** — igbese 2 loke: agbaye yipada ni pipa.
- **bọtini API olubwon kọ on `/api/skills/collect/chaos`** — bọtini ko ni igbanilaaye `chaosModeEnabled` -kọọkan (pa nipasẹ aiyipada; eyi jẹ eto, kii ṣe aṣiṣe).
- **Olupese kan fihan `No model set for this provider`** — ṣeto awoṣe rẹ lori oju-iwe Ipo Idarudapọ tabi awoṣe aiyipada lori asopọ rẹ (wo Eto, igbesẹ 4).
- **Olupese ti o nireti sonu lati awọn abajade** — ṣayẹwo `providerOverrides` lori oju-iwe Ipo Idarudapọ (aṣiṣe alaabo kan yọkuro rẹ) ati boya asopọ olupese n ṣiṣẹ.
