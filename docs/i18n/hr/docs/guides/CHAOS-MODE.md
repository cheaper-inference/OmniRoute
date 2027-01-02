# Chaos Mode (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **Nadzorna ploča:**** Način kaosa** (bočna traka) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (sesija nadzorne ploče) · `POST /api/skills/collect/chaos` (tipka API )** Izvor:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Chaos Mode šalje** jedan zadatak za nekoliko pružatelja usluga odjednom** — svaki pružatelj koji sudjeluje doprinosi jednom instancom modela, a vi dobivate sve odgovore jedan pored drugog (ili ulančano). To je površina za izvođenje s više modela, a ne strategija usmjeravanja: to nikada ne utječe na vaš normalan `/v1/chat/completions` promet.

**Razjašnjenje — tri različite stvari isporučuju se s "kaos" u nazivu:**

| Stvar                     | što je                                                                                                                                                              | Gdje je dokumentirano                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Način kaosa**           | Stranica nadzorne ploče + API opisana ovdje: proširite jedan zadatak na mnoge pružatelje (paralelne ili suradničke).                                                | Ovaj vodič                                   |
| `auto/chaos`              | Auto-Combo ID modela: paralelno fan-out, jedan model po pružatelju, jedan uzvodni poziv svakom. Ubrizgavanje bez greške ( [detalji](#autochaos-parallel-fan-out) ). | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| Chaos combo konfiguracija | Trajna kombinacija sa `config.chaos.enabled` se širi na isti način (samo API); `judgeModel` odabire samo konačni odgovor, nema poziva sinteze.                      | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: paralelno lepezasto širenje

`auto/chaos` je** ne** gumb za ubrizgavanje greške ili ispitivanje otpornosti. Zahtjev `model: "auto/chaos"` na `/v1/chat/completions`:

1. Gradi ploču od** jedan model po pružatelju usluga** : prvi kandidat svakog povezanog pružatelja, prema redoslijedu skupine kandidata, do 5 članova (`OMNIROUTE_CHAOS_MAX_PANEL`, ograničeno na 10) (`open-sse/services/autoCombo/virtualFactory.ts`). Paket težine `chaos-mode` postavlja samo `weight` svakog člana; fan-out to ne čita.
2. Šalje isti zahtjev svakom članu panela** paralelno** , tako da jedan zahtjev košta jedan uzvodni poziv po članu panela (`open-sse/services/autoCombo/chaosEngine.ts`, poslano od `open-sse/services/combo.ts`).
3. Struji jednu statusnu liniju po članu panela dok se pojavljuje: SSE komentar (`: chaos <index> ok|fail <model>`) prema zadanim postavkama, plus `omni-chaos-part` događaj (`model`, `index`, `ok`, `error`) kada zahtjev postavi `stream_options.include_chaos_parts: true`. Oni ne nose tekst odgovora.
4. šalje** jedan** odgovor panela kao konačni dio u stilu OpenAI-a: prvog člana panela (`auto/chaos` ga postavlja kao `judgeModel`) kada uspije, inače zadnjeg uspješnog člana. Odgovori druge ploče se ne vraćaju, tako da plaćate za N poziva i primate jedan završetak.

## Postavljanje

1. Otvoriti** Kontrolna ploča → Chaos Mode** (`/dashboard/chaos`).
2. Okreni ga** na** — Chaos Mode brodovi** onemogućeno prema zadanim postavkama** (`enabled: false` u `src/lib/chaos/chaosConfig.ts`). Dok je onemogućen, `POST /api/chaos/run` odgovara `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`.
3. Odaberite sudionike i zadane postavke (trajaju po instanci putem trgovine postavki):

   | Polje               | Značenje                                                                | Zadano / ograničenja                      |
   | ------------------- | ----------------------------------------------------------------------- | ----------------------------------------- |
   | `enabled`           | Glavni prekidač                                                         | `false`                                   |
   | `defaultMode`       | `parallel` ili `collaborative` (vidi dolje)                             | `parallel`                                |
   | `providerOverrides` | Sudjelovanje po pružatelju (`providerId`, izborno `modelId`, `enabled`) | prazan = svaki aktivni pružatelj, max 200 |
   | `systemPrompt`      | Nadjačaj za ugrađeni odziv sustava Chaos                                | izborno, maksimalno 10 000 znakova        |
   | `timeoutMs`         | Maksimalno vrijeme po pozivu modela                                     | `120000` (5 000–600 000)                  |
   | `maxTokens`         | `max_tokens` po pozivu modela                                           | `4096` (256–128 000)                      |

4. Dajte svakom davatelju usluga a** model** . Model pružatelja usluga je `modelId` njegovog omogućenog nadjačavanja na stranici Chaos Mode (pobjeđuje), inače** zadani model** njegove veze. ID pružatelja nikada se ne koristi kao naziv modela. Davatelj s niti je** nije pozvan** : prikazuje se u rezultatima kao `status: "error"` s porukom _"Nije postavljen model za ovog pružatelja usluga. Postavite model za njega na stranici Chaos Mode ili zadani model na vezi."_ i praznim `modelId`, dok ostali pružatelji rade normalno. Ako nijedan odabrani pružatelj nema model, izvođenje ne uspijeva prije bilo kakvog uzlaznog zahtjeva s _"Nijedan pružatelj nema postavljen model. …"_ (HTTP 500 na obje krajnje točke).
5. Pokreni a** test sa same stranice** — ploča s rezultatima prikazuje odgovor, status i trajanje svakog pružatelja usluga.

## Načini izvršavanja

- **`parallel`** — svaki model istodobno dobiva isti zadatak; sve odgovore primate
  neovisno.
- **`collaborative`** — modeli se izvršavaju **ulančano**: svaki vidi izlaz prethodnog modela i
  od njega se traži da ga poboljša, proširi, kritizira ili ponudi alternativu. Polje `summary`
  odgovora spaja uspješne izlaze redoslijedom lanca (paralelna izvršavanja nemaju `summary`).

## API

### `POST /api/chaos/run` — sesija nadzorne ploče

Provjera autentičnosti pomoću kolačića (sesija upravljanja — vidi [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); koristi stranica nadzorne ploče.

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

### `POST /api/skills/collect/chaos` — API ključ

Varijanta tokena nositelja za vanjske pozivatelje. Ključ mora nositi** Dopuštenje Chaos Mode** (`chaosModeEnabled`), što je** isključeno prema zadanim postavkama** — omogućite ga po ključu** Nadzorna ploča → API Manager → ključ za uređivanje → dopuštenja → Chaos Mode** . Isto tijelo kao gore.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

Obje krajnje točke vraćaju isti oblik:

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

## Rješavanje problema

- **`400 Chaos Mode is not enabled`** — korak 2 iznad: globalni prekidač je isključen.
- **API ključ biva odbijen na `/api/skills/collect/chaos`** — ključu nedostaje dopuštenje `chaosModeEnabled` po ključu (isključeno prema zadanim postavkama; ovo je postavka, a ne pogreška).
- **Davatelj prikazuje `No model set for this provider`** — postavlja svoj model na stranici Chaos Mode ili zadani model na svojoj vezi (pogledajte Postavljanje, korak 4).
- **Pružatelj kojeg ste očekivali nedostaje u rezultatima** — provjerite `providerOverrides` na stranici Chaos Mode (onemogućeno nadjačavanje ga isključuje) i je li veza pružatelja aktivna.
