# Chaos Mode (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **Dashboard:**** Yanayin Hargitsi** (sidebar) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (zaman dashboard) · `POST /api/skills/collect/chaos` ( maɓalli API )** Source:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Yanayin Hargitsi yana aikawa** ɗawainiya ɗaya ga masu samarwa da yawa lokaci guda** — kowane mai ba da gudummawa yana ba da gudummawar misali guda ɗaya, kuma kuna samun duk amsoshin gefe da gefe (ko daure). Filayen aiwatar da ƙira ne da yawa, ba dabarun tuƙi ba: zirga-zirgar `/v1/chat/completions` ɗin ku na yau da kullun ba ta taɓa shafar shi ba.

**Rashin fahimta — abubuwa uku daban-daban suna jigilar kaya tare da "hargitsi" a cikin sunan:**

| Abu                  | Menene shi                                                                                                                                                                          | Inda aka rubuta                              |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Yanayin Hargitsi** | Shafin dashboard + API da aka kwatanta anan: fan ɗawainiya ɗaya ga masu samarwa da yawa (daidaitacce ko haɗin gwiwa).                                                               | Wannan jagorar                               |
| `auto/chaos`         | Samfurin Haɗin-Auto-Combo id: fan-out a layi daya, ƙira ɗaya kowane mai bayarwa, kira ɗaya na sama kowane. Ba laifin allura ba ( [cikakkun bayanai](#autochaos-parallel-fan-out) ). | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| Haɗin haɗaɗɗen saiti | Haɗin da aka dage tare da magoya bayan `config.chaos.enabled` daga hanya ɗaya (API-kawai); `judgeModel` kawai yana ɗaukar amsa ta ƙarshe, babu kiran kira.                          | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: parallel fan-out

`auto/chaos` da** ba** ƙwanƙwalwar allura ko juriyar juriya. Neman `model: "auto/chaos"` akan `/v1/chat/completions`:

1. Gina panel na** samfuri ɗaya ga kowane mai bayarwa** : ɗan takara na farko na kowane mai ba da haɗin gwiwa, a cikin tsari na ɗan takara-pool, har zuwa mambobi 5 (`OMNIROUTE_CHAOS_MAX_PANEL`, capped a 10) (`open-sse/services/autoCombo/virtualFactory.ts`). Kundin nauyin `chaos-mode` kawai yana saita `weight` kowane memba; fan-out ba ya karantawa.
2. Aika buƙatun iri ɗaya ga kowane memba na kwamiti** a layi daya** , don haka buƙatu ɗaya tana biyan kira ɗaya na sama kowane memba (`open-sse/services/autoCombo/chaosEngine.ts`, aika daga `open-sse/services/combo.ts`).
3. Yana watsa layin matsayi ɗaya kowane memba yayin da yake sauka: sharhin SSE (`: chaos <index> ok|fail <model>`) ta tsohuwa, da taron `omni-chaos-part` (`model`, `index`, `ok`, `error`) lokacin da buƙatar ta saita `stream_options.include_chaos_parts: true`. Waɗannan ba su ɗauke da rubutun amsa ba.
4. Aika** daya** amsar kwamitin azaman guntun salo na OpenAI na ƙarshe: memba na farko (`auto/chaos` ya saita shi azaman `judgeModel`) lokacin da yayi nasara, in ba haka ba memba mai nasara na ƙarshe. Ba a dawo da sauran amsoshi na panel ba, don haka kuna biyan kiran N kuma ku sami kammalawa ɗaya.

## Saita

1. Bude** Dashboard → Yanayin Hargitsi** (`/dashboard/chaos`).
2. Juya shi** kan** — Chaos Mode jiragen ruwa** kashe ta tsohuwa** (`enabled: false` in `src/lib/chaos/chaosConfig.ts`). Yayin da aka kashe, `POST /api/chaos/run` yana amsa `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`.
3. Zaɓi mahalarta da abubuwan da ba daidai ba (an ci gaba ta kowace misali ta wurin shagon saiti):

   | Filin               | Ma'ana                                                            | Default / iyaka                       |
   | ------------------- | ----------------------------------------------------------------- | ------------------------------------- |
   | `enabled`           | Jagoran canji                                                     | `false`                               |
   | `defaultMode`       | `parallel` ko `collaborative` (duba ƙasa)                         | `parallel`                            |
   | `providerOverrides` | Halartar mai bayarwa (`providerId`, `modelId` na zaɓi, `enabled`) | komai = kowane mai bada aiki, max 200 |
   | `systemPrompt`      | Haɓaka ga ginanniyar tsarin Chaos mai faɗakarwa                   | na zaɓi, max 10 000 chars             |
   | `timeoutMs`         | Matsakaicin lokacin kowane kiran samfurin                         | `120000` (5 000–600 000)              |
   | `maxTokens`         | `max_tokens` kowane kira model                                    | `4096` (256–128 000)                  |

4. Ba kowane mai bayarwa a** abin koyi** . Samfurin mai bada shi ne `modelId` na kunnawa ta sokewa akan shafin Yanayin Hargitsi (yana ci), in ba haka ba** tsoho samfurin** na alakarsa. Ba a taɓa amfani da id na mai bayarwa azaman sunan samfuri ba. Mai bada wanda ba shi da** ba a kira ba** : yana nunawa a cikin sakamakon kamar yadda `status: "error"` tare da saƙon _"Babu samfurin da aka saita don wannan mai ba da sabis. Sanya `modelId` don shi akan shafin Chaos Mode ko tsoho samfurin akan haɗin." Idan babu wani zaɓaɓɓen mai ba da sabis da ke da ƙira, gudu ya ƙare kafin kowane buƙatu na sama tare da _"Babu mai bayarwa da ke da saitin ƙira...."_ (HTTP 500 akan duka ƙarshen ƙarshen).
5. Run a** gwada daga shafin kanta** — kwamitin sakamako yana nuna amsar kowane mai bada, matsayi da tsawon lokaci.

## Hanyoyin aiwatarwa

- **`parallel`** — kowane ƙira yana samun aiki iri ɗaya a lokaci guda; za ka karɓi duk amsoshin
  dabam-dabam.
- **`collaborative`** — ana gudanar da ƙirarrakin **a cikin sarƙa**: kowannensu yana ganin sakamakon ƙirar da ta gabata kuma
  ana umartarsa ya inganta, faɗaɗa, yi suka ko bayar da madadin. Filin `summary` na amsar
  yana haɗa sakamakon da aka yi nasara a jere na sarƙar (gudanarwar layi ɗaya ba ta da `summary`).

## API

### zaman dashboard `POST /api/chaos/run` —

Kuki-gatacce (zaman gudanarwa — duba [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); amfani da shafin dashboard.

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

### `POST /api/skills/collect/chaos` — API key

Bambancin alamar alamar bearer don masu kira na waje. Dole ne maɓalli ya ɗauki** Izinin Yanayin Hargitsi** (`chaosModeEnabled`), wato** kashe ta tsohuwa** — kunna shi kowane maɓalli a ciki** Dashboard → API Manager → gyara maɓalli → izini → Yanayin Hargitsi** . Jiki ɗaya kamar na sama.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

Duk wuraren ƙarshen suna dawo da siffa ɗaya:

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

## Shirya matsala

- **`400 Chaos Mode is not enabled`** — mataki na 2 a sama: an kashe canjin duniya.
- **API key samun ƙi akan `/api/skills/collect/chaos`** — maɓalli ba shi da izinin kowane-key `chaosModeEnabled` (kashe ta tsohuwa; wannan saitin ne, ba kuskure ba).
- **Mai bayarwa yana nuna `No model set for this provider`** — ya saita ƙirar sa akan shafin Yanayin Chaos ko tsoho samfurin akan haɗin sa (duba Saita, mataki na 4).
- **Mai bada da kuke tsammanin ya ɓace daga sakamakon** — duba `providerOverrides` a shafi na Yanayin Hargitsi (rasasshen sokewar ya ware shi) kuma ko haɗin mai bada yana aiki.
