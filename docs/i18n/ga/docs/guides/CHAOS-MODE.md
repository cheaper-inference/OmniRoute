# Chaos Mode (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **Painéal na nIonstraimí:**** Mód Chaos** (barra taobh) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (seisiún painéal) · `POST /api/skills/collect/chaos` ( eochair API )** Foinse:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Seolann Mód Chaos** tasc amháin do roinnt soláthraithe ag an am céanna** — cuireann gach soláthraí rannpháirteach sampla amháin, agus gheobhaidh tú na freagraí ar fad taobh le taobh (nó slabhraithe). Is dromchla forghníomhaithe ilshamhail é, ní straitéis ródaithe: ní chuireann sé isteach ar do ghnáththrácht `/v1/chat/completions` riamh.

**Disambiguation — long trí rudaí éagsúla le "chaos" san ainm:**

| Rud                       | Cad é                                                                                                                                                                                                   | I gcás ina doiciméadaithe                    |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Mód Chaos**             | An leathanach deais + API a bhfuil cur síos déanta air anseo: fan tasc amháin amach do go leor soláthraithe (comhthreomhar nó comhoibríoch).                                                            | An treoir seo                                |
| `auto/chaos`              | ID samhail Auto-Combo: lucht leanúna comhthreomhar, múnla amháin in aghaidh an tsoláthraí, glao amháin in aghaidh an tsrutha an ceann. Gan locht instealladh ( [sonraí](#autochaos-parallel-fan-out) ). | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| Cumraíocht teaglama chaos | A teaglama leanúnach le lucht leanúna `config.chaos.enabled` amach ar an mbealach céanna (API-amháin); Ní roghnaíonn `judgeModel` ach an freagra deiridh, gan aon ghlao sintéise.                       | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: lucht leanúna comhthreomhar amach

Tá `auto/chaos`** nach bhfuil** locht-instealladh nó cnapán tástála athléimneachta. `model: "auto/chaos"` á iarraidh ar `/v1/chat/completions`:

1. Tógann sé painéal de** múnla amháin in aghaidh an tsoláthraí** : an chéad iarrthóir ó gach soláthraí bainteach, in ord comhthiomsaithe iarrthóra, suas le 5 bhall (`OMNIROUTE_CHAOS_MAX_PANEL`, caidhpeála ar 10) (`open-sse/services/autoCombo/virtualFactory.ts`). Ní shocraíonn an pacáiste meáchain `chaos-mode` ach `weight` gach ball; ní léann an lucht leanúna é.
2. Seoltar an t-iarratas céanna chuig gach ball den phainéal** i gcomhthreo** , mar sin cosnaíonn iarratas amháin glao réamhtheachtacha amháin in aghaidh an chomhalta painéil (`open-sse/services/autoCombo/chaosEngine.ts`, seolta ó `open-sse/services/combo.ts`).
3. Sruthann sé líne stádais amháin in aghaidh gach ball den phainéal de réir mar a thuirlingíonn sé: nóta SSE (`: chaos <index> ok|fail <model>`) de réir réamhshocraithe, móide imeacht `omni-chaos-part` (`model`, `index`, `ok`, `error`) nuair a shocraíonn an t-iarratas `stream_options.include_chaos_parts: true`. Níl aon téacs freagra orthu seo.
4. Seolann** aon** freagra an phainéil mar an smután deiridh de stíl OpenAI: an chéad bhall painéil ( socraíonn `auto/chaos` é mar `judgeModel`) nuair a éiríonn leis, murach é an ball deireanach ar éirigh leis. Ní sheoltar na freagraí painéil eile ar ais, mar sin íocann tú as glaonna N agus faigheann tú comhlánú amháin.

## Socrú

1. Oscail** Painéal na nIonstraimí → Mód Chaos** (`/dashboard/chaos`).
2. Cas air** ar** — Mód Chaos** díchumasaithe de réir réamhshocraithe** (`enabled: false` in `src/lib/chaos/chaosConfig.ts`). Cé go bhfuil sé díchumasaithe, freagraíonn `POST /api/chaos/run` `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`.
3. Roghnaigh na rannpháirtithe agus na réamhshocruithe (leanúint ar aghaidh tríd an siopa socruithe):

   | Réimse              | Brí                                                                                     | Réamhshocrú / teorainneacha                     |
   | ------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------- |
   | `enabled`           | Máistir lasc                                                                            | `false`                                         |
   | `defaultMode`       | `parallel` nó `collaborative` (féach thíos)                                             | `parallel`                                      |
   | `providerOverrides` | Rannpháirtíocht in aghaidh an tsoláthraí (`providerId`, `modelId` roghnach , `enabled`) | folamh = gach soláthraí gníomhach, uasmhéid 200 |
   | `systemPrompt`      | Sárú ar an gcóras Chaos ionsuite go pras                                                | roghnach, 10 000 chars ar a mhéad               |
   | `timeoutMs`         | Uasmhéid ama in aghaidh an ghlao samhail                                                | `120000` (5 000–600 000)                        |
   | `maxTokens`         | `max_tokens` le haghaidh glao samhail                                                   | `4096` (256–128 000)                            |

4. Tabhair do gach soláthraí rannpháirteach a** samhail** . Is éard atá i múnla soláthraí ná `modelId` dá shárú cumasaithe ar an leathanach Mód Chaos (buann sé), nó beidh an** samhail réamhshocraithe** dá nasc. Ní úsáidtear aitheantas soláthraí riamh mar shamhail-ainm. Is soláthraí nach bhfuil ceachtar acu** nach dtugtar** : taispeánann sé sna torthaí mar `status: "error"` leis an teachtaireacht _"Níl aon mhúnla socraithe don soláthraí seo. Socraigh múnla dó ar an leathanach Mód Chaos nó múnla réamhshocraithe ar an nasc."_ agus `modelId` folamh , agus ritheann na soláthraithe eile de ghnáth. Mura bhfuil múnla ag aon soláthraí roghnaithe, teipeann ar an rith roimh aon iarratas in aghaidh an tsrutha le _"Níl tacar múnla ag aon soláthraí. …"_ (HTTP 500 ar an dá chríochphointe).
5. Rith a** tástáil ón leathanach féin** — taispeánann painéal na dtorthaí freagra, stádas agus fad gach soláthraí.

## Móid rite

- **`parallel`** — faigheann gach samhail an tasc céanna go comhuaineach; faigheann tú gach freagra
  go neamhspleách.
- **`collaborative`** — ritear na samhlacha **i slabhra**: feiceann gach ceann acu aschur na samhla roimhe sin agus
  iarrtar uirthi é a bheachtú, a leathnú, a cháineadh nó rogha eile a thairiscint. Comhcheanglaíonn réimse `summary`
  an fhreagra na haschuir rathúla in ord an tslabhra (ní bhíonn `summary` ag rití comhthreomhara).

## API

### seisiún deais `POST /api/chaos/run` —

Fianán-fhíordheimhnithe (an seisiún bainistíochta — féach [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); in úsáid ag leathanach an deais.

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

### `POST /api/skills/collect/chaos` — API eochair

Athrú comhartha iompair do ghlaoiteoirí seachtracha. Caithfidh an eochair an** Cead Mód Chaos** (`chaosModeEnabled`), atá** as de réir réamhshocraithe** — é a chumasú in aghaidh na heochrach** Painéal na nIonstraimí → API Bainisteoir → in eagar eochair ceadanna → Mód Chaos →** . Corp céanna mar atá thuas.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

Tugann an dá chríochphointe an cruth céanna ar ais:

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

## Fabhtcheartú

- **`400 Chaos Mode is not enabled`** — céim 2 thuas: tá an lasc domhanda múchta.
- **Diúltaítear eochair API ar `/api/skills/collect/chaos`** — níl an cead per-eochair `chaosModeEnabled` an eochair (mídhleathach de réir réamhshocraithe; socrú é seo, ní earráid).
- **Taispeánann soláthraí `No model set for this provider`** — a shamhail a shocrú ar an leathanach Mód Chaos nó samhail réamhshocraithe ar a nasc (féach Socrú, céim 4).
- **Tá soláthraí a raibh súil agat leis ar iarraidh ó na torthaí** — seiceáil `providerOverrides` ar an leathanach Mód Chaos (ní áirítear é má sháraítear faoi mhíchumas) agus an bhfuil nasc an tsoláthraí gníomhach.
